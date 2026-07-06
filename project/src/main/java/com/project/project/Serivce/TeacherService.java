package com.project.project.Serivce;

import com.project.project.Dto.CourseDto.CourseMapper;
import com.project.project.Dto.CourseDto.CourseReq;
import com.project.project.Dto.LessonDto.LessonMapper;
import com.project.project.Dto.TeacherDto.*;
import com.project.project.Dto.CourseDto.CourseRes;
import com.project.project.Dto.LessonDto.LessonRes;
import com.project.project.Dto.EnrollmentDto.EnrollmentRes;

import com.project.project.Entity.*;
import com.project.project.Repo.*;
import com.project.project.Cloud.CloudinaryService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class TeacherService {

    private final UserRepo userRepo;
    private final TeacherRepo teacherRepo;
    private final CourseRepo courseRepo;
    private final LessonRepo lessonRepo;
    private final EnrollmentRepo enrollmentRepo;
    private final CloudinaryService cloudinaryService;

    private final TeacherMapper teacherMapper;
    private final CourseMapper courseMapper;
    private final LessonMapper lessonMapper;

    @Transactional
    public TeacherRes addTeacher(String email,
                                 TeacherReq req,
                                 MultipartFile profilepic) {

        System.out.println("➡️ addTeacher called");

        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> {
                    System.out.println("❌ User not found: " + email);
                    return new RuntimeException("User not found");
                });

        System.out.println("👤 User found: " + user.getId());

        if (Boolean.TRUE.equals(user.getProfileCompleted())) {
            throw new RuntimeException("Profile already created");
        }

        System.out.println("☁️ Uploading profile image...");

        String imageUrl = cloudinaryService.uploadVideo(profilepic);

        System.out.println("✅ Uploaded URL: " + imageUrl);

        Teacher teacher = teacherMapper.toEntity(req);

        teacher.setUser(user);
        teacher.setProfilepic(imageUrl);

        Teacher saved = teacherRepo.save(teacher);

        System.out.println("💾 Teacher saved");

        // IMPORTANT
        user.setProfileCompleted(true);
        userRepo.save(user);

        System.out.println("✅ User profileCompleted updated");

        TeacherRes response = teacherMapper.toRes(saved);

        System.out.println("📤 Response mapped");

        return response;
    }

    public TeacherRes get(String email) {

        Teacher teacher = teacherRepo.findByUserEmail(email)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        return teacherMapper.toRes(teacher);
    }

    public TeacherRes updateTeacher(String email, TeacherReq req) {

        Teacher teacher = teacherRepo.findByUserEmail(email)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        teacher.setName(req.getName());
        teacher.setDescription(req.getDescription());
        teacher.setExperience(req.getExperience());
        teacher.setEducation(req.getEducation());

        return teacherMapper.toRes(teacherRepo.save(teacher));
    }

    // ---------------- COURSE ----------------

    public CourseRes addCourse(String email, CourseReq req, MultipartFile thumbnail) {

        System.out.println("➡️ addCourse called");

        Teacher teacher = teacherRepo.findByUserEmail(email)
                .orElseThrow(() -> {
                    System.out.println("❌ Teacher not found for email: " + email);
                    return new RuntimeException("Teacher not found");
                });

        teacher.setTotalCourses(teacher.getTotalCourses()+1);

        teacherRepo.save(teacher);
        System.out.println("👨‍🏫 Teacher found: " + teacher.getId());

        System.out.println("☁️ Uploading file to Cloudinary...");
        String imageUrl = cloudinaryService.uploadVideo(thumbnail);
        System.out.println("✅ Cloudinary URL: " + imageUrl);

        Course course = courseMapper.toEntity(req);
        System.out.println("🧩 Course mapped from DTO");

        course.setTeacher(teacher);
        course.setThumbnail(imageUrl);

        Course saved = courseRepo.save(course);
        System.out.println("💾 Course saved with ID: " + saved.getId());

        CourseRes response = courseMapper.toResponseDto(saved);
        System.out.println("📤 Response mapped");

        return response;
    }
    public List<CourseRes> getCourses(String email) {

        Teacher teacher = teacherRepo.findByUserEmail(email)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        return courseRepo.findAllByTeacher(teacher)
                .stream()
                .map(courseMapper::toResponseDto)
                .toList();
    }

    public void deleteCourse(Long courseId, String email) {

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (!course.getTeacher().getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }

        courseRepo.delete(course);
    }

    // ---------------- LESSON ----------------
    public LessonRes addLesson(Long courseId, Lesson lesson, MultipartFile video, String email) {

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (!course.getTeacher().getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }

        if (video != null && !video.isEmpty()) {
            lesson.setVideoUrl(cloudinaryService.uploadVideo(video));
        }

        lesson.setCourse(course);

        return lessonMapper.toResponseDto(lessonRepo.save(lesson));
    }

    public List<LessonRes> getLessons(Long courseId, String email) {

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (!course.getTeacher().getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }

        return lessonRepo.findAllByCourse(course)
                .stream()
                .map(lessonMapper::toResponseDto)
                .toList();
    }

    // ---------------- ENROLLMENTS ----------------
    public List<EnrollmentRes> getEnrollments(Long courseId, String email) {

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (!course.getTeacher().getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }

        return enrollmentRepo.findAllByCourse(course)
                .stream()
                .map(e -> {
                    EnrollmentRes r = new EnrollmentRes();
                    r.setId(e.getId());
                    r.setStudentId(e.getStudent().getId());
                    r.setStudentName(e.getStudent().getName());
                    r.setCourseId(course.getId());
                    r.setCourseTitle(course.getTitle());
                    r.setEnrolledAt(e.getEnrolledAt());
                    r.setProgress(e.getProgress());
                    r.setStatus(e.getStatus());
                    return r;
                })
                .toList();
    }
}
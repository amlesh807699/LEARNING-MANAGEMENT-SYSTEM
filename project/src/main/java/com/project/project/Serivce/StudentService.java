package com.project.project.Serivce;

import com.project.project.Cloud.CloudinaryService;
import com.project.project.Dto.CourseDto.CourseMapper;
import com.project.project.Dto.CourseDto.CourseRes;
import com.project.project.Dto.EnrollmentDto.EnrollmentMapper;
import com.project.project.Dto.EnrollmentDto.EnrollmentRes;
import com.project.project.Dto.LessonDto.LessonMapper;
import com.project.project.Dto.LessonDto.LessonRes;
import com.project.project.Dto.StudentDto.StudentReq;
import com.project.project.Dto.StudentDto.StudentRes;
import com.project.project.Dto.StudentDto.StudentMapper;
import com.project.project.Entity.*;
import com.project.project.Repo.*;

import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class StudentService {

    private final UserRepo userRepo;
    private final StudentRepo studentRepo;
    private final CourseRepo courseRepo;
    private final LessonRepo lessonRepo;
    private final EnrollmentRepo enrollmentRepo;

    private final EnrollmentMapper enrollmentMapper;
    private final StudentMapper studentMapper;
    private final CourseMapper courseMapper;
    private final LessonMapper lessonMapper;
    private final CloudinaryService cloudinaryService;
    private final TeacherRepo teacherRepo;

    // ---------------- PROFILE EXISTS ----------------
    public boolean profileExists(String email) {

        log.info("Checking if student profile exists | email={}", email);

        boolean exists = studentRepo.findByUserEmail(email).isPresent();

        log.info("Profile exists result | email={} | exists={}", email, exists);

        return exists;
    }

    // ---------------- CREATE PROFILE ----------------
    public StudentRes add(StudentReq request, String email, MultipartFile pic) {

        log.info("CREATE PROFILE START | email={}", email);

        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> {
                    log.error("User not found | email={}", email);
                    return new RuntimeException("User not found");
                });

        log.info("User found | userId={} | email={}", user.getId(), email);

        if (user.getRole() != Role.STUDENT) {
            log.warn("Unauthorized role attempt | email={} | role={}", email, user.getRole());
            throw new RuntimeException("Only STUDENT allowed");
        }

        if (studentRepo.findByUserEmail(email).isPresent()) {
            log.warn("Student already exists | email={}", email);
            throw new RuntimeException("Student already exists");
        }

        log.info("Uploading profile picture | email={}", email);

        String img = cloudinaryService.uploadVideo(pic);

        log.info("Image uploaded successfully | email={} | url={}", email, img);

        Student student = studentMapper.toEntity(request);
        student.setUser(user);
        student.setPic(img);
        user.setProfileCompleted(true);

        Student saved = studentRepo.save(student);

        log.info("Student profile created successfully | studentId={} | email={}",
                saved.getId(), email);

        return studentMapper.toRes(saved);
    }

    // ---------------- GET PROFILE ----------------
    public StudentRes get(String email) {

        log.info("GET PROFILE START | email={}", email);

        Student student = studentRepo.findByUserEmail(email)
                .orElseThrow(() -> {
                    log.error("Student not found | email={}", email);
                    return new RuntimeException("Student not found");
                });

        log.info("Student found | studentId={}", student.getId());

        long total = enrollmentRepo.countByStudent(student);
        long completed = enrollmentRepo.countByStudentAndStatus(student, EnrollmentStatus.COMPLETED);

        log.info("Stats calculated | totalEnrolled={} | completed={}", total, completed);

        student.setTotalEnrolledCourses((int) total);
        student.setCompletedCourses((int) completed);

        return studentMapper.toRes(student);
    }

    // ---------------- ALL COURSES ----------------
    public List<CourseRes> allCourses() {

        log.info("FETCH ALL COURSES START");

        List<CourseRes> courses = courseRepo.findAll()
                .stream()
                .map(courseMapper::toResponseDto)
                .toList();

        log.info("FETCH ALL COURSES SUCCESS | count={}", courses.size());

        return courses;
    }

    // ---------------- SEARCH ----------------
    public List<CourseRes> searchCourses(String query) {

        log.info("SEARCH COURSES START | query={}", query);

        List<CourseRes> result;

        if (query == null || query.isBlank()) {
            log.info("Empty query → returning all courses");
            result = allCourses();
        } else {
            result = courseRepo.searchCourses(query)
                    .stream()
                    .map(courseMapper::toResponseDto)
                    .toList();
        }

        log.info("SEARCH COURSES SUCCESS | results={}", result.size());

        return result;
    }

    // ---------------- COURSE BY ID ----------------
    public CourseRes getCourseById(Long id) {

        log.info("GET COURSE BY ID | courseId={}", id);

        Course course = courseRepo.findById(id)
                .orElseThrow(() -> {
                    log.error("Course not found | courseId={}", id);
                    return new RuntimeException("Course not found");
                });

        log.info("Course found | courseId={}", id);

        return courseMapper.toResponseDto(course);
    }

    // ---------------- ENROLL ----------------
    @Transactional
    public EnrollmentRes doEnroll(Long courseId, String email) {

        log.info("ENROLL START | courseId={} | email={}", courseId, email);

        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> {
                    log.error("User not found | email={}", email);
                    return new EntityNotFoundException("User not found");
                });

        log.info("User found | userId={}", user.getId());

        Student student = studentRepo.findByUser(user)
                .orElseThrow(() -> {
                    log.error("Student profile not found | userId={}", user.getId());
                    return new EntityNotFoundException("Student profile not found");
                });

        log.info("Student found | studentId={}", student.getId());

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> {
                    log.error("Course not found | courseId={}", courseId);
                    return new EntityNotFoundException("Course not found");
                });

        log.info("Course found | courseId={}", courseId);

        boolean exists = enrollmentRepo.existsByStudentAndCourse(student, course);

        log.info("Enrollment check | alreadyEnrolled={}", exists);

        if (exists) {
            log.warn("Duplicate enrollment attempt | studentId={} | courseId={}",
                    student.getId(), courseId);
            throw new RuntimeException("Student already enrolled in this course");
        }

        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(student);
        enrollment.setCourse(course);
        enrollment.setEnrolledAt(LocalDateTime.now());
        enrollment.setProgress(0);
        enrollment.setStatus(EnrollmentStatus.ACTIVE);

        Enrollment saved = enrollmentRepo.save(enrollment);

        log.info("the enorment is increaing ");

        log.info("Enrollment saved | enrollmentId={}", saved.getId());

        student.setTotalEnrolledCourses(student.getTotalEnrolledCourses() + 1);
        studentRepo.save(student);

        log.info("Student stats updated | studentId={}", student.getId());

        log.info("ENROLL SUCCESS | email={} | courseId={}", email, courseId);

        return enrollmentMapper.toResponse(saved);
    }

    // ---------------- MY COURSES ----------------
    public List<CourseRes> getMyCourses(String email) {

        log.info("GET MY COURSES START | email={}", email);

        Student student = studentRepo.findByUserEmail(email)
                .orElseThrow(() -> {
                    log.error("Student not found | email={}", email);
                    return new RuntimeException("Student not found");
                });

        List<CourseRes> courses = enrollmentRepo.findByStudent(student)
                .stream()
                .map(e -> courseMapper.toResponseDto(e.getCourse()))
                .toList();

        log.info("MY COURSES SUCCESS | email={} | count={}", email, courses.size());

        return courses;
    }

    // ---------------- LESSONS ----------------
    public List<LessonRes> getCourseLessons(Long courseId, String email) {

        log.info("GET LESSONS START | courseId={} | email={}", courseId, email);

        Student student = studentRepo.findByUserEmail(email)
                .orElseThrow(() -> {
                    log.error("Student not found | email={}", email);
                    return new RuntimeException("Student not found");
                });

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> {
                    log.error("Course not found | courseId={}", courseId);
                    return new RuntimeException("Course not found");
                });

        if (!enrollmentRepo.existsByStudentAndCourse(student, course)) {
            log.warn("Unauthorized lesson access | studentId={} | courseId={}",
                    student.getId(), courseId);
            throw new RuntimeException("Not enrolled");
        }

        List<LessonRes> lessons = lessonRepo.findByCourseId(courseId)
                .stream()
                .map(lessonMapper::toResponseDto)
                .toList();

        log.info("LESSONS FETCH SUCCESS | courseId={} | count={}",
                courseId, lessons.size());

        return lessons;
    }

    // ---------------- SINGLE LESSON ----------------
    public LessonRes getLesson(Long lessonId, String email) {

        log.info("GET LESSON START | lessonId={} | email={}", lessonId, email);

        Student student = studentRepo.findByUserEmail(email)
                .orElseThrow(() -> {
                    log.error("Student not found | email={}", email);
                    return new RuntimeException("Student not found");
                });

        Lesson lesson = lessonRepo.findById(lessonId)
                .orElseThrow(() -> {
                    log.error("Lesson not found | lessonId={}", lessonId);
                    return new RuntimeException("Lesson not found");
                });

        if (!enrollmentRepo.existsByStudentAndCourse(student, lesson.getCourse())) {
            log.warn("Unauthorized lesson access | studentId={} | lessonId={}",
                    student.getId(), lessonId);
            throw new RuntimeException("Not enrolled");
        }

        log.info("LESSON FETCH SUCCESS | lessonId={}", lessonId);

        return lessonMapper.toResponseDto(lesson);
    }
}
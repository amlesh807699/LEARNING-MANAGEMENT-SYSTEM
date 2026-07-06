package com.project.project.Controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.project.project.Dto.CourseDto.CourseReq;
import com.project.project.Dto.TeacherDto.*;
import com.project.project.Dto.CourseDto.CourseRes;
import com.project.project.Dto.LessonDto.LessonRes;
import com.project.project.Dto.EnrollmentDto.EnrollmentRes;

import com.project.project.Entity.Course;
import com.project.project.Entity.Lesson;

import com.project.project.Serivce.TeacherService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.MediaType;

import java.util.List;

@RestController
@RequestMapping("/teacher")
@RequiredArgsConstructor
@Slf4j
public class TeacherController {

    private final TeacherService teacherService;
    private final ObjectMapper objectMapper;

    // ---------------- helper ----------------
    private String getEmail(HttpServletRequest request) {
        return (String) request.getAttribute("email");
    }

    // ---------------- PROFILE ----------------
    @PostMapping(value = "/profile", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<TeacherRes> addTeacher(
            @RequestPart("teacher") TeacherReq req,
            @RequestPart("profilepic") MultipartFile profilepic,
            HttpServletRequest request) {

        String email = getEmail(request);

        if (email == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        TeacherRes res = teacherService.addTeacher(email, req, profilepic);

        return ResponseEntity.status(HttpStatus.CREATED).body(res);
    }
    @GetMapping("/profile")
    public ResponseEntity<TeacherRes> getProfile(HttpServletRequest request) {

        String email = getEmail(request);

        if (email == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(teacherService.get(email));
    }

    @PutMapping("/profile")
    public ResponseEntity<TeacherRes> update(
            @Valid @RequestBody TeacherReq req,
            HttpServletRequest request
    ) {
        String email = getEmail(request);

        if (email == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(
                teacherService.updateTeacher(email, req)
        );
    }

    // ---------------- COURSE ----------------
    @PostMapping(
            value = "/course",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<CourseRes> addCourse(
            @RequestPart("course") String courseJson,
            @RequestPart("thumbnail") MultipartFile thumbnail,
            HttpServletRequest request
    ) throws Exception {

        System.out.println("📥 Received course JSON: " + courseJson);
        System.out.println("📁 File name: " + thumbnail.getOriginalFilename());
        System.out.println("📁 File size: " + thumbnail.getSize());

        String email = getEmail(request);
        System.out.println("👤 Email from token: " + email);

        CourseReq req = new ObjectMapper()
                .readValue(courseJson, CourseReq.class);

        System.out.println("🧾 Parsed CourseReq: " + req);

        CourseRes res = teacherService.addCourse(email, req, thumbnail);

        System.out.println("✅ Response generated successfully");

        return ResponseEntity.status(HttpStatus.CREATED).body(res);
    }

    @GetMapping("/courses")
    public ResponseEntity<List<CourseRes>> getCourses(HttpServletRequest request) {

        String email = getEmail(request);

        if (email == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(
                teacherService.getCourses(email)
        );
    }

    @DeleteMapping("/course/{courseId}")
    public ResponseEntity<String> delete(
            @PathVariable Long courseId,
            HttpServletRequest request
    ) {
        String email = getEmail(request);

        if (email == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        teacherService.deleteCourse(courseId, email);

        return ResponseEntity.ok("Course deleted successfully");
    }

    // ---------------- LESSON ----------------
    @PostMapping(value = "/course/{courseId}/lesson",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<LessonRes> addLesson(
            @PathVariable Long courseId,
            @RequestPart("lesson") String lessonJson,
            @RequestPart(value = "video", required = false) MultipartFile video,
            HttpServletRequest request
    ) throws Exception {

        String email = getEmail(request);

        if (email == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        Lesson lesson = objectMapper.readValue(lessonJson, Lesson.class);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(teacherService.addLesson(courseId, lesson, video, email));
    }

    @GetMapping("/course/{courseId}/lessons")
    public ResponseEntity<List<LessonRes>> getLessons(
            @PathVariable Long courseId,
            HttpServletRequest request
    ) {
        String email = getEmail(request);

        if (email == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(
                teacherService.getLessons(courseId, email)
        );
    }

    // ---------------- ENROLLMENTS ----------------
    @GetMapping("/course/{courseId}/enrollments")
    public ResponseEntity<List<EnrollmentRes>> getEnrollments(
            @PathVariable Long courseId,
            HttpServletRequest request
    ) {
        String email = getEmail(request);

        if (email == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(
                teacherService.getEnrollments(courseId, email)
        );
    }
}
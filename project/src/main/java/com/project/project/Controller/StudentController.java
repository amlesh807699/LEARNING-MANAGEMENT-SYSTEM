package com.project.project.Controller;

import com.project.project.Dto.CourseDto.CourseRes;
import com.project.project.Dto.EnrollmentDto.EnrollmentRes;
import com.project.project.Dto.LessonDto.LessonRes;
import com.project.project.Dto.StudentDto.StudentReq;
import com.project.project.Dto.StudentDto.StudentRes;
import com.project.project.Serivce.StudentService;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/student")
@RequiredArgsConstructor
@Slf4j
public class StudentController {

    private final StudentService studentService;

    // ---------------- helper ----------------
    private String getEmail(HttpServletRequest request) {
        return (String) request.getAttribute("email");
    }

    // ---------------- CREATE PROFILE ----------------
    @PostMapping("/profile")
    public ResponseEntity<StudentRes> addStudentProfile(
            @RequestPart("student") StudentReq request,
            @RequestPart(value = "pic", required = false) MultipartFile pic,
            HttpServletRequest httpRequest
    ) {
        String email = getEmail(httpRequest);

        log.info("POST /student/profile | email={}", email);

        if (email == null) {
            log.warn("CREATE PROFILE FAILED - unauthorized user");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        try {
            StudentRes response = studentService.add(request, email, pic);

            log.info("PROFILE CREATED SUCCESS | email={}", email);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);

        } catch (Exception e) {
            log.error("ERROR creating profile | email={} | error={}", email, e.getMessage(), e);
            throw e;
        }
    }

    // ---------------- GET PROFILE ----------------
    @GetMapping("/profile")
    public ResponseEntity<StudentRes> getProfile(HttpServletRequest request) {

        String email = getEmail(request);

        log.info("GET /student/profile | email={}", email);

        if (email == null) {
            log.warn("GET PROFILE FAILED - unauthorized");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        StudentRes res = studentService.get(email);

        log.info("GET PROFILE SUCCESS | email={}", email);
        return ResponseEntity.ok(res);
    }

    // ---------------- PROFILE EXISTS ----------------
    @GetMapping("/profile-exists")
    public ResponseEntity<Boolean> exists(HttpServletRequest request) {

        String email = getEmail(request);

        log.info("GET /student/profile-exists | email={}", email);

        if (email == null) {
            log.warn("PROFILE EXISTS CHECK FAILED - unauthorized");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        Boolean exists = studentService.profileExists(email);

        log.info("PROFILE EXISTS RESULT | email={} | exists={}", email, exists);
        return ResponseEntity.ok(exists);
    }

    // ---------------- COURSES ----------------
    @GetMapping("/courses")
    public ResponseEntity<List<CourseRes>> allCourses() {

        log.info("GET /student/courses");

        List<CourseRes> courses = studentService.allCourses();

        log.info("FETCHED ALL COURSES | count={}", courses.size());
        return ResponseEntity.ok(courses);
    }

    @GetMapping("/courses/{id}")
    public ResponseEntity<CourseRes> getCourse(@PathVariable Long id) {

        log.info("GET /student/courses/{} ", id);

        CourseRes course = studentService.getCourseById(id);

        log.info("COURSE FETCH SUCCESS | id={}", id);
        return ResponseEntity.ok(course);
    }

    // ---------------- SEARCH ----------------
    @GetMapping("/search")
    public ResponseEntity<List<CourseRes>> search(
            @RequestParam String query,
            HttpServletRequest request
    ) {
        String email = getEmail(request);

        log.info("SEARCH COURSES | email={} | query={}", email, query);

        if (email == null) {
            log.warn("SEARCH FAILED - unauthorized");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        List<CourseRes> result = studentService.searchCourses(query);

        log.info("SEARCH SUCCESS | email={} | results={}", email, result.size());
        return ResponseEntity.ok(result);
    }

    // ---------------- ENROLL ----------------
    @PostMapping("/courses/{courseId}/enroll")
    public ResponseEntity<?> enroll(
            @PathVariable Long courseId,
            HttpServletRequest request
    ) {
        String email = getEmail(request);

        log.info("ENROLL REQUEST | courseId={} | email={}", courseId, email);

        if (email == null || email.isBlank()) {
            log.warn("ENROLL FAILED - unauthorized user");
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("User not authenticated");
        }

        try {
            EnrollmentRes response = studentService.doEnroll(courseId, email);

            log.info("ENROLL SUCCESS | courseId={} | email={}", courseId, email);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);

        } catch (RuntimeException ex) {
            log.warn("ENROLL FAILED (business error) | courseId={} | email={} | error={}",
                    courseId, email, ex.getMessage());

            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ex.getMessage());

        } catch (Exception ex) {
            log.error("ENROLL FAILED (system error) | courseId={} | email={} | error={}",
                    courseId, email, ex.getMessage(), ex);

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Internal server error");
        }
    }

    // ---------------- MY COURSES ----------------
    @GetMapping("/my-courses")
    public ResponseEntity<List<CourseRes>> myCourses(HttpServletRequest request) {

        String email = getEmail(request);

        log.info("GET /student/my-courses | email={}", email);

        if (email == null) {
            log.warn("MY COURSES FAILED - unauthorized");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        List<CourseRes> courses = studentService.getMyCourses(email);

        log.info("MY COURSES SUCCESS | email={} | count={}", email, courses.size());
        return ResponseEntity.ok(courses);
    }

    // ---------------- LESSONS ----------------
    @GetMapping("/courses/{courseId}/lessons")
    public ResponseEntity<List<LessonRes>> lessons(
            @PathVariable Long courseId,
            HttpServletRequest request
    ) {
        String email = getEmail(request);

        log.info("GET LESSONS | courseId={} | email={}", courseId, email);

        if (email == null) {
            log.warn("LESSONS FETCH FAILED - unauthorized");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        List<LessonRes> lessons =
                studentService.getCourseLessons(courseId, email);

        log.info("LESSONS FETCH SUCCESS | courseId={} | count={}",
                courseId, lessons.size());

        return ResponseEntity.ok(lessons);
    }

    // ---------------- SINGLE LESSON ----------------
    @GetMapping("/lesson/{lessonId}")
    public ResponseEntity<LessonRes> lesson(
            @PathVariable Long lessonId,
            HttpServletRequest request
    ) {
        String email = getEmail(request);

        log.info("GET LESSON | lessonId={} | email={}", lessonId, email);

        if (email == null) {
            log.warn("LESSON FETCH FAILED - unauthorized");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        LessonRes lesson = studentService.getLesson(lessonId, email);

        log.info("LESSON FETCH SUCCESS | lessonId={}", lessonId);
        return ResponseEntity.ok(lesson);
    }
}
package com.project.project.Controller;

import com.project.project.Dto.CourseDto.CourseRes;
import com.project.project.Dto.StudentDto.StudentRes;
import com.project.project.Dto.TeacherDto.TeacherRes;
import com.project.project.Dto.UserDto.UserRes;
import com.project.project.Serivce.AdminService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
@Slf4j
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/users")
    public ResponseEntity<List<UserRes>> getUsers() {
        return ResponseEntity.ok(adminService.allUsers());
    }

    @GetMapping("/teachers")
    public ResponseEntity<List<TeacherRes>> getTeachers() {
        return ResponseEntity.ok(adminService.allTeachers());
    }

    @GetMapping("/students")
    public ResponseEntity<List<StudentRes>> getStudents() {
        return ResponseEntity.ok(adminService.allStudents());
    }

    @GetMapping("/courses")
    public ResponseEntity<List<CourseRes>> getCourses() {
        return ResponseEntity.ok(adminService.allCourses());
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
        adminService.deleteUser(id);
        return ResponseEntity.ok("User deleted successfully");
    }
}
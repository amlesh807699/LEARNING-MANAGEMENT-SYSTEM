package com.project.project.Serivce;

import com.project.project.Dto.CourseDto.CourseMapper;
import com.project.project.Dto.CourseDto.CourseRes;
import com.project.project.Dto.StudentDto.StudentMapper;
import com.project.project.Dto.StudentDto.StudentRes;
import com.project.project.Dto.TeacherDto.TeacherMapper;
import com.project.project.Dto.TeacherDto.TeacherRes;
import com.project.project.Dto.UserDto.UserRes;
import com.project.project.Dto.UserDto.Usermapper;
import com.project.project.Entity.Role;
import com.project.project.Entity.User;
import com.project.project.Repo.CourseRepo;
import com.project.project.Repo.StudentRepo;
import com.project.project.Repo.TeacherRepo;
import com.project.project.Repo.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepo userRepo;
    private final StudentRepo studentRepo;
    private final TeacherRepo teacherRepo;
    private final CourseRepo courseRepo;

    private final Usermapper userMapper;
    private final StudentMapper studentMapper;
    private final TeacherMapper teacherMapper;
    private final CourseMapper courseMapper;

    // ---------------- USERS ----------------
    public List<UserRes> allUsers() {
        return userRepo.findAll()
                .stream()
                .map(userMapper::toResponseDto)
                .toList();
    }

    // ---------------- TEACHERS ----------------
    public List<TeacherRes> allTeachers() {
        return teacherRepo.findAll()
                .stream()
                .map(teacherMapper::toRes)
                .toList();
    }

    // ---------------- STUDENTS ----------------
    public List<StudentRes> allStudents() {
        return studentRepo.findAll()
                .stream()
                .map(studentMapper::toRes)
                .toList();
    }

    // ---------------- COURSES ----------------
    public List<CourseRes> allCourses() {
        return courseRepo.findAll()
                .stream()
                .map(courseMapper::toResponseDto)
                .toList();
    }

    // ---------------- DELETE USER ----------------
    public void deleteUser(Long id) {

        User user = userRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getRole() == Role.ADMIN) {
            throw new RuntimeException("Admin cannot be deleted");
        }

        userRepo.delete(user);
    }
}
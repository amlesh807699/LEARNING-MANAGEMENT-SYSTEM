package com.project.project.Repo;

import com.project.project.Entity.Course;
import com.project.project.Entity.Enrollment;
import com.project.project.Entity.EnrollmentStatus;
import com.project.project.Entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EnrollmentRepo extends JpaRepository<Enrollment, Long> {


    List<Enrollment> findAllByCourse(Course course);
    List<Enrollment> findByStudent(Student student);

    long countByStudentAndStatus(Student student, EnrollmentStatus status);




    boolean existsByStudentAndCourse(Student student, Course course);

    long countByStudent(Student student);
}

package com.project.project.Repo;

import com.project.project.Entity.Student;
import com.project.project.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentRepo extends JpaRepository<Student, Long> {
    Optional<Student> findByUserEmail(String email);
    Optional<Student> findByUser(User user);
    boolean existsByUserId(Integer userId);
}
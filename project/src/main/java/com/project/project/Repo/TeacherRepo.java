package com.project.project.Repo;

import com.project.project.Entity.Teacher;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TeacherRepo extends JpaRepository<Teacher, Long> {
    Optional<Teacher> findByUserEmail(String email);
    boolean existsByUserId(Integer userId);

}


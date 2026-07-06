package com.project.project.Repo;

import com.project.project.Entity.Course;
import com.project.project.Entity.Teacher;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface CourseRepo extends JpaRepository<Course, Long> {


    List<Course> findAllByTeacher(Teacher teacher);
    @Query("""
        SELECT c FROM Course c
        JOIN c.teacher t
        WHERE 
        LOWER(c.title) LIKE LOWER(CONCAT('%', :query, '%'))
        OR
        LOWER(t.name) LIKE LOWER(CONCAT('%', :query, '%'))
    """)
    List<Course> searchCourses(@Param("query") String query);



}
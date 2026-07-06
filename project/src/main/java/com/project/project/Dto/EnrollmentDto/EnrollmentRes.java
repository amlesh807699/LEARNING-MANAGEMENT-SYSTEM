package com.project.project.Dto.EnrollmentDto;

import com.project.project.Entity.EnrollmentStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class EnrollmentRes {

    private Long id;

    private Long studentId;
    private String studentName;

    private Long courseId;
    private String courseTitle;

    private LocalDateTime enrolledAt;

    private Integer progress;

    private EnrollmentStatus status;
}
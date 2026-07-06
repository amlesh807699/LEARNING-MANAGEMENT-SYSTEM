package com.project.project.Dto.EnrollmentDto;

import com.project.project.Entity.EnrollmentStatus;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class EnrollmentReq {

    @NotNull(message = "Student Id is required")
    private Long studentId;

    @NotNull(message = "Course Id is required")
    private Long courseId;


}

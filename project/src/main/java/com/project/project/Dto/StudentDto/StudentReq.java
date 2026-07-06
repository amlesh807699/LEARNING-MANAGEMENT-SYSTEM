package com.project.project.Dto.StudentDto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class StudentReq {

    @NotNull(message = "User Id is required")
    private Long userId;



    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 50)
    private String name;

    @NotBlank(message = "Education is required")
    private String education;

    @NotBlank(message = "Course interest is required")
    private String interests;
}
package com.project.project.Dto.TeacherDto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class TeacherReq {



    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 50)
    private String name;
    private String profilepic;

    @NotBlank(message = "Description is required")
    @Size(min = 20, max = 1000)
    private String description;

    @NotNull(message = "Experience is required")
    @Min(value = 0)
    @Max(value = 50)
    private Integer experience;

    @NotBlank(message = "Education is required")
    private String education;
}

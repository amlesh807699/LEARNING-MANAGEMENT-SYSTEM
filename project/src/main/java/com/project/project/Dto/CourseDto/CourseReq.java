package com.project.project.Dto.CourseDto;


import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class CourseReq {

    private String thumbnail;

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @NotBlank(message = "Category is required")
    private String category;

    @NotNull(message = "Price is required")
    @PositiveOrZero(message = "Price cannot be negative")
    private Double price;

    @NotNull(message = "Teacher Id is required")
    private Long teacherId;
}

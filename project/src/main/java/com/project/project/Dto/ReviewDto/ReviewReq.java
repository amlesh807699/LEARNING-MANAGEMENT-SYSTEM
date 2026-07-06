package com.project.project.Dto.ReviewDto;



import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ReviewReq {

    @NotNull(message = "Student Id is required")
    private Long studentId;

    @NotNull(message = "Course Id is required")
    private Long courseId;

    @Min(value = 1, message = "Rating must be at least 1")
    @Max(value = 5, message = "Rating cannot be more than 5")
    private int rating;

    @NotBlank(message = "Comment is required")
    @Size(
            min = 10,
            max = 1000,
            message = "Comment must be between 10 and 1000 characters"
    )
    private String comment;
}
package com.project.project.Dto.LessonDto;


import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class LessonReq {

    @NotBlank(message = "Title is required")
    @Size(min = 3, max = 100)
    private String title;

    @Size(min = 20, max = 5000)
    private String content;

    @Pattern(
            regexp = "^(https?:\\/\\/).*$",
            message = "Invalid video URL"
    )
    private String videoUrl;

    @NotNull(message = "Course Id is required")
    private Long courseId;
}
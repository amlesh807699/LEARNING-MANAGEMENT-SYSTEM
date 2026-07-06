package com.project.project.Dto.ReviewDto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ReviewRes {

    private Long id;

    private Long studentId;
    private String studentName;

    private Long courseId;
    private String courseTitle;

    private Integer rating;

    private String comment;

    private LocalDateTime reviewedAt;
}

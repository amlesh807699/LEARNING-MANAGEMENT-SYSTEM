package com.project.project.Dto.LessonDto;
import lombok.Data;

@Data
public class LessonRes {

    private Long id;

    private String title;

    private String content;

    private String videoUrl;

    private Long courseId;

    private String courseTitle;
}

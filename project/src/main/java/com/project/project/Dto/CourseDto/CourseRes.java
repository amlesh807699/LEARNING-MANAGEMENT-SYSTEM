package com.project.project.Dto.CourseDto;


import lombok.Data;

@Data
public class CourseRes {

    private Long id;

    private String thumbnail;
    private String title;

    private String description;

    private String category;

    private Double price;

    private Long teacherId;

    private String teacherName;

}
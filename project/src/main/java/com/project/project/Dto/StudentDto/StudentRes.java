package com.project.project.Dto.StudentDto;



import lombok.Data;

@Data
public class StudentRes {

    private Long id;

    private Long userId;

    private String username;

    private String email;

    private String pic;
    private String name;


    private String education;

    private String interests;

    private Integer totalEnrolledCourses;

    private Integer completedCourses;
}
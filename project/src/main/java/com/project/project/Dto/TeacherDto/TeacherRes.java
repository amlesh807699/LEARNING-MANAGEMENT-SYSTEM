package com.project.project.Dto.TeacherDto;

import lombok.Data;

@Data
public class TeacherRes {

    private Long id;

    private Long userId;

    private String username;
    private String profilepic;

    private String email;

    private String name;

    private String description;

    private Integer experience;

    private String education;

    private Integer totalCourses;

    private Integer completedstudent;
}

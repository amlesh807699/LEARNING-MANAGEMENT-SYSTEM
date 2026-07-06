package com.project.project.Dto.ReviewDto;


import com.project.project.Entity.Review;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ReviewMapper {


    @Mapping(target = "student", ignore = true)
    @Mapping(target = "course", ignore = true)
    @Mapping(target = "reviewedAt", ignore = true)
    Review toEntity(ReviewReq dto);

    @Mapping(source = "student.id", target = "studentId")
    @Mapping(source = "student.name", target = "studentName")

    @Mapping(source = "course.id", target = "courseId")
    @Mapping(source = "course.title", target = "courseTitle")
    ReviewRes toResponseDto(Review review);
}
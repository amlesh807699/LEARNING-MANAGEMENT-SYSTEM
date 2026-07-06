package com.project.project.Dto.StudentDto;

import com.project.project.Entity.Student;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface StudentMapper {

    // ---------------- ENTITY MAPPING ----------------
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "user", ignore = true)
    @Mapping(target = "totalEnrolledCourses", ignore = true)
    @Mapping(target = "completedCourses", ignore = true)
    Student toEntity(StudentReq dto);

    // ---------------- RESPONSE MAPPING ----------------
    @Mapping(source = "user.id", target = "userId")
    @Mapping(source = "user.name", target = "username")
    @Mapping(source = "user.email", target = "email")
    StudentRes toRes(Student student);
}
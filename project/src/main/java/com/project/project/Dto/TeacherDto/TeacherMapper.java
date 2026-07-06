package com.project.project.Dto.TeacherDto;

import com.project.project.Entity.Teacher;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface TeacherMapper {

    // -------- DTO → ENTITY --------
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "user", ignore = true)
    @Mapping(target = "totalCourses", ignore = true)
    @Mapping(target = "completedstudent", ignore = true)
    Teacher toEntity(TeacherReq dto);

    // -------- ENTITY → RESPONSE DTO --------
    @Mapping(source = "user.id", target = "userId")
    @Mapping(source = "user.name", target = "username")
    @Mapping(source = "user.email", target = "email")
    TeacherRes toRes(Teacher teacher);
}
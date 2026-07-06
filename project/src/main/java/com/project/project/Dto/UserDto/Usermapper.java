package com.project.project.Dto.UserDto;

import com.project.project.Dto.Authdto.RegisterRequestDto;
import com.project.project.Entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface Usermapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "otp", ignore = true)
    @Mapping(target = "verified", ignore = true)
    @Mapping(target = "verificationToken", ignore = true)
    @Mapping(target = "verificationTokenExpiry", ignore = true)
    User toEntity(UserReq dto);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "otp", ignore = true)
    @Mapping(target = "verified", ignore = true)
    @Mapping(target = "verificationToken", ignore = true)
    @Mapping(target = "verificationTokenExpiry", ignore = true)
    User toEntity(RegisterRequestDto dto);

    UserRes toResponseDto(User user);
}
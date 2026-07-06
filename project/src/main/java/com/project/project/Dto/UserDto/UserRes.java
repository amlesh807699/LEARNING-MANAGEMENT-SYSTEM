package com.project.project.Dto.UserDto;


import com.project.project.Entity.Role;
import lombok.Data;

@Data
public class UserRes {

    private Integer id;

    private String name;

    private String email;

    private Role role;

    private Boolean verified;

    private Boolean profileCompleted = false;
}

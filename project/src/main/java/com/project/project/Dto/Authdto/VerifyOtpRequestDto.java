package com.project.project.Dto.Authdto;


import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class VerifyOtpRequestDto {

    @Email
    @NotBlank
    private String email;

    @NotNull
    @Digits(integer = 6, fraction = 0)
    private Integer otp;
}

package com.bookmystay.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor

public class PasswordChangeDTO {

    @NotBlank(message = "Email required")
    private String email;

    @NotBlank(message = "Old password required")
    private String oldPassword;

    @NotBlank(message = "New password required")
    private String newPassword;
}
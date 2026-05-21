package com.mitzone.controller;

import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.dto.UserDTO;
import com.mitzone.entity.User;
import com.mitzone.exception.BadRequestException;
import com.mitzone.exception.ResourceNotFoundException;
import com.mitzone.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
@Tag(name = "Users", description = "User management endpoints (Admin only)")
@SecurityRequirement(name = "bearer")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "List all users", description = "Retrieve all users with pagination (Admin only)")
    public ResponseEntity<ApiResponseDTO<Page<UserDTO>>> getAllUsers(Pageable pageable) {
        Page<User> users = userRepository.findAll(pageable);
        Page<UserDTO> dtos = new PageImpl<>(
                users.getContent().stream().map(this::toDTO).collect(Collectors.toList()),
                pageable,
                users.getTotalElements()
        );
        return ResponseEntity.ok(ApiResponseDTO.success(dtos, "Users retrieved successfully"));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get user by ID", description = "Retrieve a specific user (Admin only)")
    public ResponseEntity<ApiResponseDTO<UserDTO>> getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
                .map(u -> ResponseEntity.ok(ApiResponseDTO.success(toDTO(u), "User retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Create user", description = "Create a new user account (Admin only)")
    public ResponseEntity<ApiResponseDTO<UserDTO>> createUser(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String password = body.get("password");
        String fullName = body.get("fullName");
        String roleStr = body.getOrDefault("role", "CUSTOMER");

        if (email == null || email.isBlank()) throw new BadRequestException("Email is required");
        if (password == null || password.length() < 6) throw new BadRequestException("Password must be at least 6 characters");
        if (userRepository.existsByEmail(email)) throw new BadRequestException("Email already registered");

        User user = new User();
        user.setEmail(email.trim());
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setFullName(fullName != null ? fullName.trim() : email.split("@")[0]);
        user.setRole(User.Role.valueOf(roleStr.toUpperCase()));

        User saved = userRepository.save(user);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponseDTO.success(toDTO(saved), "User created successfully"));
    }

    @PutMapping("/{id}/role")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Change user role", description = "Promote or demote a user (Admin only)")
    public ResponseEntity<ApiResponseDTO<UserDTO>> changeRole(
            @PathVariable Long id, @RequestBody Map<String, String> body) {
        String roleStr = body.get("role");
        if (roleStr == null) throw new BadRequestException("role is required");

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        try {
            user.setRole(User.Role.valueOf(roleStr.toUpperCase()));
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid role: " + roleStr);
        }
        return ResponseEntity.ok(ApiResponseDTO.success(toDTO(userRepository.save(user)), "Role updated successfully"));
    }

    @PutMapping("/{id}/password")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Reset user password", description = "Set a new password for any user (Admin only)")
    public ResponseEntity<ApiResponseDTO<Void>> resetPassword(
            @PathVariable Long id, @RequestBody Map<String, String> body) {
        String newPassword = body.get("newPassword");
        if (newPassword == null || newPassword.length() < 6)
            throw new BadRequestException("Password must be at least 6 characters");

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        return ResponseEntity.ok(ApiResponseDTO.success(null, "Password updated successfully"));
    }

    private UserDTO toDTO(User u) {
        return UserDTO.builder()
                .id(u.getId())
                .email(u.getEmail())
                .fullName(u.getFullName())
                .phoneNumber(u.getPhoneNumber())
                .role(u.getRole().name())
                .provider(u.getProvider())
                .createdAt(u.getCreatedAt())
                .build();
    }
}

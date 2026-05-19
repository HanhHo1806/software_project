package com.mitzone.controller;

import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.dto.UserDTO;
import com.mitzone.entity.User;
import com.mitzone.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
@Tag(name = "Users", description = "User management endpoints (Admin only)")
@SecurityRequirement(name = "bearer")
public class UserController {

    @Autowired
    private UserRepository userRepository;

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

    private UserDTO toDTO(User u) {
        return UserDTO.builder()
                .id(u.getId())
                .email(u.getEmail())
                .fullName(u.getFullName())
                .phoneNumber(u.getPhoneNumber())
                .role(u.getRole().name())
                .createdAt(u.getCreatedAt())
                .build();
    }
}

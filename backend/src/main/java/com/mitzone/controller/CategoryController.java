package com.mitzone.controller;

import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.entity.Category;
import com.mitzone.service.CategoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/categories")
@Tag(name = "Categories", description = "Product category endpoints")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @GetMapping
    @Operation(summary = "Get all categories", description = "Retrieve all product categories")
    public ResponseEntity<ApiResponseDTO<List<Category>>> getAllCategories() {
        List<Category> categories = categoryService.getAllCategories();
        return ResponseEntity.ok(ApiResponseDTO.success(categories, "Categories retrieved successfully"));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get category by ID", description = "Retrieve a specific category")
    public ResponseEntity<ApiResponseDTO<Category>> getCategoryById(@PathVariable Long id) {
        Category category = categoryService.getCategoryById(id);
        return ResponseEntity.ok(ApiResponseDTO.success(category, "Category retrieved successfully"));
    }

    @GetMapping("/root")
    @Operation(summary = "Get root categories", description = "Retrieve top-level categories")
    public ResponseEntity<ApiResponseDTO<List<Category>>> getRootCategories() {
        List<Category> categories = categoryService.getRootCategories();
        return ResponseEntity.ok(ApiResponseDTO.success(categories, "Root categories retrieved successfully"));
    }

    @GetMapping("/{parentId}/subcategories")
    @Operation(summary = "Get sub-categories", description = "Retrieve categories under a parent category")
    public ResponseEntity<ApiResponseDTO<List<Category>>> getSubCategories(@PathVariable Long parentId) {
        List<Category> categories = categoryService.getSubCategories(parentId);
        return ResponseEntity.ok(ApiResponseDTO.success(categories, "Sub-categories retrieved successfully"));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Create category", description = "Create a new product category (admin only)")
    public ResponseEntity<ApiResponseDTO<Category>> createCategory(@RequestBody Map<String, Object> body) {
        String name = (String) body.get("name");
        String description = (String) body.get("description");
        Long parentId = body.get("parentCategoryId") != null
                ? Long.valueOf(body.get("parentCategoryId").toString())
                : null;
        Category created = categoryService.createCategory(name, description, parentId);
        return ResponseEntity.ok(ApiResponseDTO.success(created, "Category created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update category", description = "Update a product category (admin only)")
    public ResponseEntity<ApiResponseDTO<Category>> updateCategory(
            @PathVariable Long id, @RequestBody Map<String, Object> body) {
        String name = (String) body.get("name");
        String description = (String) body.get("description");
        Long parentId = body.get("parentCategoryId") != null
                ? Long.valueOf(body.get("parentCategoryId").toString())
                : null;
        Category updated = categoryService.updateCategory(id, name, description, parentId);
        return ResponseEntity.ok(ApiResponseDTO.success(updated, "Category updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete category", description = "Delete a product category (admin only)")
    public ResponseEntity<ApiResponseDTO<Void>> deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.ok(ApiResponseDTO.success(null, "Category deleted successfully"));
    }
}

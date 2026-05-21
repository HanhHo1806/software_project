package com.mitzone.controller;

import com.mitzone.dto.ProductDTO;
import com.mitzone.dto.ProductVariantDTO;
import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@Tag(name = "Products", description = "Product management endpoints")
public class ProductController {

    @Autowired
    private ProductService productService;

    @GetMapping
    @Operation(summary = "Get all products", description = "Retrieve all active products with pagination")
    public ResponseEntity<ApiResponseDTO<Page<ProductDTO>>> getAllProducts(Pageable pageable) {
        Page<ProductDTO> products = productService.getAllProducts(pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(products, "Products retrieved successfully"));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get product by ID", description = "Retrieve a single product with all variants")
    public ResponseEntity<ApiResponseDTO<ProductDTO>> getProductById(@PathVariable Long id) {
        ProductDTO product = productService.getProductById(id);
        return ResponseEntity.ok(ApiResponseDTO.success(product, "Product retrieved successfully"));
    }

    @GetMapping("/search")
    @Operation(summary = "Search products", description = "Search products by keyword")
    public ResponseEntity<ApiResponseDTO<Page<ProductDTO>>> searchProducts(
            @RequestParam String query,
            Pageable pageable) {
        Page<ProductDTO> products = productService.searchProducts(query, pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(products, "Search results retrieved successfully"));
    }

    @GetMapping("/category/{categoryId}")
    @Operation(summary = "Get products by category", description = "Retrieve all products in a specific category")
    public ResponseEntity<ApiResponseDTO<Page<ProductDTO>>> getProductsByCategory(
            @PathVariable Long categoryId,
            Pageable pageable) {
        Page<ProductDTO> products = productService.getProductsByCategory(categoryId, pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(products, "Category products retrieved successfully"));
    }

    @GetMapping("/price-range")
    @Operation(summary = "Filter products by price", description = "Get products within a price range")
    public ResponseEntity<ApiResponseDTO<Page<ProductDTO>>> getProductsByPriceRange(
            @RequestParam BigDecimal minPrice,
            @RequestParam BigDecimal maxPrice,
            Pageable pageable) {
        Page<ProductDTO> products = productService.getProductsByPriceRange(minPrice, maxPrice, pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(products, "Products in price range retrieved successfully"));
    }

    @GetMapping("/rating")
    @Operation(summary = "Filter products by rating", description = "Get products with minimum rating")
    public ResponseEntity<ApiResponseDTO<Page<ProductDTO>>> getProductsByRating(
            @RequestParam Double minRating,
            Pageable pageable) {
        Page<ProductDTO> products = productService.getProductsByRating(minRating, pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(products, "Products with rating retrieved successfully"));
    }

    @GetMapping("/{id}/variants")
    @Operation(summary = "Get product variants", description = "Retrieve all variants for a product")
    public ResponseEntity<ApiResponseDTO<List<ProductVariantDTO>>> getProductVariants(@PathVariable Long id) {
        List<ProductVariantDTO> variants = productService.getProductVariants(id);
        return ResponseEntity.ok(ApiResponseDTO.success(variants, "Product variants retrieved successfully"));
    }

    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all products (admin)", description = "Retrieve all products including inactive ones (Admin only)")
    public ResponseEntity<ApiResponseDTO<Page<ProductDTO>>> getAllProductsAdmin(Pageable pageable) {
        Page<ProductDTO> products = productService.getAllProductsAdmin(pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(products, "Products retrieved successfully"));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Create product", description = "Create a new product (Admin only)")
    public ResponseEntity<ApiResponseDTO<ProductDTO>> createProduct(@RequestBody ProductDTO dto) {
        ProductDTO product = productService.createProduct(dto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponseDTO.success(product, "Product created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update product", description = "Update an existing product (Admin only)")
    public ResponseEntity<ApiResponseDTO<ProductDTO>> updateProduct(
            @PathVariable Long id, @RequestBody ProductDTO dto) {
        ProductDTO product = productService.updateProduct(id, dto);
        return ResponseEntity.ok(ApiResponseDTO.success(product, "Product updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete product", description = "Delete a product (Admin only)")
    public ResponseEntity<ApiResponseDTO<Void>> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok(ApiResponseDTO.success(null, "Product deleted successfully"));
    }
}

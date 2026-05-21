package com.mitzone.controller;

import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.dto.FlashSaleRequest;
import com.mitzone.entity.FlashSale;
import com.mitzone.service.FlashSaleService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/flash-sales")
@Tag(name = "Flash Sales", description = "Flash sale endpoints")
public class FlashSaleController {

    @Autowired
    private FlashSaleService flashSaleService;

    @GetMapping
    @Operation(summary = "Get active flash sales", description = "Retrieve all active flash sales")
    public ResponseEntity<ApiResponseDTO<Page<FlashSale>>> getActiveFlashSales(Pageable pageable) {
        Page<FlashSale> sales = flashSaleService.getActiveFlashSales(pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(sales, "Flash sales retrieved successfully"));
    }

    @GetMapping("/product/{productId}")
    @Operation(summary = "Get flash sale for product", description = "Get flash sale details for a specific product")
    public ResponseEntity<ApiResponseDTO<?>> getFlashSaleByProductId(@PathVariable Long productId) {
        Optional<FlashSale> sale = flashSaleService.getFlashSaleByProductId(productId);

        if (sale.isPresent()) {
            return ResponseEntity.ok(ApiResponseDTO.success(sale.get(), "Flash sale retrieved successfully"));
        } else {
            Map<String, String> response = new HashMap<>();
            response.put("message", "No active flash sale for this product");
            return ResponseEntity.ok(ApiResponseDTO.success(response, "No flash sale available"));
        }
    }

    @GetMapping("/product/{productId}/discount")
    @Operation(summary = "Get discounted price", description = "Get the price after applying flash sale discount")
    public ResponseEntity<ApiResponseDTO<Map<String, Object>>> getDiscountedPrice(@PathVariable Long productId) {
        BigDecimal discountedPrice = flashSaleService.applyFlashSaleDiscount(productId);

        Map<String, Object> response = new HashMap<>();
        response.put("productId", productId);
        response.put("discountedPrice", discountedPrice);
        response.put("available", flashSaleService.checkFlashSaleAvailable(productId));

        return ResponseEntity.ok(ApiResponseDTO.success(response, "Discounted price retrieved successfully"));
    }

    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "bearer")
    @Operation(summary = "Get all flash sales (admin)", description = "Retrieve all flash sales regardless of status")
    public ResponseEntity<ApiResponseDTO<Page<FlashSale>>> getAllFlashSalesAdmin(Pageable pageable) {
        return ResponseEntity.ok(ApiResponseDTO.success(
                flashSaleService.getAllFlashSalesAdmin(pageable), "Flash sales retrieved successfully"));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "bearer")
    @Operation(summary = "Create flash sale (admin)")
    public ResponseEntity<ApiResponseDTO<FlashSale>> createFlashSale(@RequestBody FlashSaleRequest req) {
        FlashSale sale = flashSaleService.createFlashSale(req);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponseDTO.success(sale, "Flash sale created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "bearer")
    @Operation(summary = "Update flash sale (admin)")
    public ResponseEntity<ApiResponseDTO<FlashSale>> updateFlashSale(
            @PathVariable Long id, @RequestBody FlashSaleRequest req) {
        return ResponseEntity.ok(ApiResponseDTO.success(
                flashSaleService.updateFlashSale(id, req), "Flash sale updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "bearer")
    @Operation(summary = "Delete flash sale (admin)")
    public ResponseEntity<ApiResponseDTO<Void>> deleteFlashSale(@PathVariable Long id) {
        flashSaleService.deleteFlashSale(id);
        return ResponseEntity.ok(ApiResponseDTO.success(null, "Flash sale deleted successfully"));
    }
}

package com.mitzone.controller;

import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.entity.FlashSale;
import com.mitzone.service.FlashSaleService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/flash-sales")
@Tag(name = "Flash Sales", description = "Flash sale endpoints")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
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
}

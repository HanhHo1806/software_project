package com.mitzone.controller;

import com.mitzone.dto.OrderDTO;
import com.mitzone.dto.CreateOrderRequestDTO;
import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.service.OrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@Tag(name = "Orders", description = "Order management endpoints")
@SecurityRequirement(name = "bearer")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping
    @Operation(summary = "Create order", description = "Convert shopping cart to order")
    public ResponseEntity<ApiResponseDTO<OrderDTO>> createOrder(
            @RequestAttribute("userId") Long userId,
            @Valid @RequestBody CreateOrderRequestDTO request) {
        OrderDTO order = orderService.createOrder(userId, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponseDTO.success(order, "Order created successfully"));
    }

    @GetMapping
    @Operation(summary = "Get user's orders", description = "Retrieve all orders for the current user")
    public ResponseEntity<ApiResponseDTO<Page<OrderDTO>>> getOrders(
            @RequestAttribute("userId") Long userId,
            Pageable pageable) {
        Page<OrderDTO> orders = orderService.getOrdersByUserId(userId, pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(orders, "Orders retrieved successfully"));
    }

    @GetMapping("/{orderId}")
    @Operation(summary = "Get order by ID", description = "Retrieve a specific order")
    public ResponseEntity<ApiResponseDTO<OrderDTO>> getOrderById(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long orderId) {
        OrderDTO order = orderService.getOrderById(orderId, userId);
        return ResponseEntity.ok(ApiResponseDTO.success(order, "Order retrieved successfully"));
    }

    @GetMapping("/number/{orderNumber}")
    @Operation(summary = "Get order by order number", description = "Retrieve an order using its order number")
    public ResponseEntity<ApiResponseDTO<OrderDTO>> getOrderByNumber(
            @RequestAttribute("userId") Long userId,
            @PathVariable String orderNumber) {
        OrderDTO order = orderService.getOrderByNumber(orderNumber, userId);
        return ResponseEntity.ok(ApiResponseDTO.success(order, "Order retrieved successfully"));
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all orders (admin)", description = "Retrieve all orders across all users (Admin only)")
    public ResponseEntity<ApiResponseDTO<Page<OrderDTO>>> getAllOrdersAdmin(Pageable pageable) {
        Page<OrderDTO> orders = orderService.getAllOrders(pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(orders, "Orders retrieved successfully"));
    }

    @PutMapping("/{orderId}/status")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update order status", description = "Change the status of an order (Admin only)")
    public ResponseEntity<ApiResponseDTO<OrderDTO>> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam String status) {
        OrderDTO order = orderService.updateOrderStatus(orderId, status);
        return ResponseEntity.ok(ApiResponseDTO.success(order, "Order status updated successfully"));
    }

    @PutMapping("/{orderId}/cancel")
    @Operation(summary = "Cancel order", description = "Cancel a pending order")
    public ResponseEntity<ApiResponseDTO<OrderDTO>> cancelOrder(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long orderId) {
        OrderDTO order = orderService.cancelOrder(orderId, userId);
        return ResponseEntity.ok(ApiResponseDTO.success(order, "Order canceled successfully"));
    }
}

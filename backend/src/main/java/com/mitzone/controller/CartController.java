package com.mitzone.controller;

import com.mitzone.dto.CartDTO;
import com.mitzone.dto.AddToCartRequestDTO;
import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.service.CartService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@Tag(name = "Cart", description = "Shopping cart endpoints")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
@SecurityRequirement(name = "bearer")
public class CartController {

    @Autowired
    private CartService cartService;

    @GetMapping
    @Operation(summary = "Get user's cart", description = "Retrieve the current shopping cart")
    public ResponseEntity<ApiResponseDTO<CartDTO>> getCart(@RequestAttribute("userId") Long userId) {
        CartDTO cart = cartService.getCartByUserId(userId);
        return ResponseEntity.ok(ApiResponseDTO.success(cart, "Cart retrieved successfully"));
    }

    @PostMapping("/add")
    @Operation(summary = "Add item to cart", description = "Add a product to the shopping cart")
    public ResponseEntity<ApiResponseDTO<CartDTO>> addToCart(
            @RequestAttribute("userId") Long userId,
            @Valid @RequestBody AddToCartRequestDTO request) {
        CartDTO cart = cartService.addToCart(userId, request);
        return ResponseEntity.ok(ApiResponseDTO.success(cart, "Item added to cart successfully"));
    }

    @PutMapping("/items/{itemId}")
    @Operation(summary = "Update cart item quantity", description = "Change the quantity of an item in cart")
    public ResponseEntity<ApiResponseDTO<CartDTO>> updateCartItem(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long itemId,
            @RequestParam Integer quantity) {
        CartDTO cart = cartService.updateCartItem(userId, itemId, quantity);
        return ResponseEntity.ok(ApiResponseDTO.success(cart, "Cart item updated successfully"));
    }

    @DeleteMapping("/items/{itemId}")
    @Operation(summary = "Remove item from cart", description = "Delete an item from the shopping cart")
    public ResponseEntity<ApiResponseDTO<CartDTO>> removeFromCart(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long itemId) {
        CartDTO cart = cartService.removeFromCart(userId, itemId);
        return ResponseEntity.ok(ApiResponseDTO.success(cart, "Item removed from cart successfully"));
    }

    @DeleteMapping
    @Operation(summary = "Clear cart", description = "Remove all items from shopping cart")
    public ResponseEntity<ApiResponseDTO<CartDTO>> clearCart(@RequestAttribute("userId") Long userId) {
        CartDTO cart = cartService.clearCart(userId);
        return ResponseEntity.ok(ApiResponseDTO.success(cart, "Cart cleared successfully"));
    }
}

package com.mitzone.controller;

import com.mitzone.dto.ReviewDTO;
import com.mitzone.dto.ApiResponseDTO;
import com.mitzone.service.ReviewService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@Tag(name = "Reviews", description = "Product review endpoints")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @GetMapping("/products/{productId}/reviews")
    @Operation(summary = "Get product reviews", description = "Retrieve all reviews for a product")
    public ResponseEntity<ApiResponseDTO<Page<ReviewDTO>>> getProductReviews(
            @PathVariable Long productId,
            Pageable pageable) {
        Page<ReviewDTO> reviews = reviewService.getReviewsByProductId(productId, pageable);
        return ResponseEntity.ok(ApiResponseDTO.success(reviews, "Reviews retrieved successfully"));
    }

    @GetMapping("/products/{productId}/rating")
    @Operation(summary = "Get product rating", description = "Get the average rating for a product")
    public ResponseEntity<ApiResponseDTO<Double>> getProductRating(@PathVariable Long productId) {
        Double rating = reviewService.getProductRating(productId);
        return ResponseEntity.ok(ApiResponseDTO.success(rating, "Rating retrieved successfully"));
    }

    @PostMapping("/reviews")
    @Operation(summary = "Create review", description = "Add a new review for a product")
    @SecurityRequirement(name = "bearer")
    public ResponseEntity<ApiResponseDTO<ReviewDTO>> createReview(
            @RequestAttribute("userId") Long userId,
            @Valid @RequestBody ReviewDTO request) {
        ReviewDTO review = reviewService.createReview(request.getProductId(), userId, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponseDTO.success(review, "Review created successfully"));
    }

    @PutMapping("/reviews/{reviewId}")
    @Operation(summary = "Update review", description = "Edit an existing review")
    @SecurityRequirement(name = "bearer")
    public ResponseEntity<ApiResponseDTO<ReviewDTO>> updateReview(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long reviewId,
            @Valid @RequestBody ReviewDTO request) {
        ReviewDTO review = reviewService.updateReview(reviewId, userId, request);
        return ResponseEntity.ok(ApiResponseDTO.success(review, "Review updated successfully"));
    }

    @DeleteMapping("/reviews/{reviewId}")
    @Operation(summary = "Delete review", description = "Remove a review")
    @SecurityRequirement(name = "bearer")
    public ResponseEntity<ApiResponseDTO<String>> deleteReview(
            @RequestAttribute("userId") Long userId,
            @PathVariable Long reviewId) {
        reviewService.deleteReview(reviewId, userId);
        return ResponseEntity.ok(ApiResponseDTO.success("Review deleted successfully"));
    }
}

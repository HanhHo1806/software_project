package com.mitzone.service;

import com.mitzone.dto.ReviewDTO;
import com.mitzone.entity.Review;
import com.mitzone.entity.User;
import com.mitzone.entity.Product;
import com.mitzone.entity.Order;
import com.mitzone.exception.BadRequestException;
import com.mitzone.exception.ResourceNotFoundException;
import com.mitzone.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReviewService {
    private static final Logger logger = LoggerFactory.getLogger(ReviewService.class);

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Transactional(readOnly = true)
    public Page<ReviewDTO> getReviewsByProductId(Long productId, Pageable pageable) {
        logger.info("Fetching reviews for product ID: {}", productId);

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        return reviewRepository.findByProductId(productId, pageable)
                .map(this::convertToDTO);
    }

    @Transactional(readOnly = true)
    public Double getProductRating(Long productId) {
        logger.info("Fetching rating for product ID: {}", productId);

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        List<Review> reviews = reviewRepository.findByProductId(productId);

        if (reviews.isEmpty()) {
            return 0.0;
        }

        Double averageRating = reviews.stream()
                .mapToInt(Review::getRating)
                .average()
                .orElse(0.0);

        // Update product rating
        product.setRating(averageRating.floatValue());
        productRepository.save(product);

        return averageRating;
    }

    @Transactional
    public ReviewDTO createReview(Long productId, Long userId, ReviewDTO request) {
        logger.info("Creating review for product {} by user {}", productId, userId);

        // Validate rating
        if (request.getRating() < 1 || request.getRating() > 5) {
            throw new BadRequestException("Rating must be between 1 and 5");
        }

        // Verify product exists
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        // Verify user exists
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Check if user has purchased this product
        if (!hasUserPurchasedProduct(userId, productId)) {
            throw new BadRequestException("You can only review products you have purchased");
        }

        // Check if user already reviewed this product
        if (reviewRepository.existsByProductIdAndUserId(productId, userId)) {
            throw new BadRequestException("You have already reviewed this product");
        }

        Review review = new Review();
        review.setProduct(product);
        review.setUser(user);
        review.setRating(request.getRating());
        review.setComment(request.getComment());
        review.setCreatedAt(LocalDateTime.now());

        Review savedReview = reviewRepository.save(review);
        logger.info("Review created successfully with ID: {}", savedReview.getId());

        // Update product rating
        getProductRating(productId);

        return convertToDTO(savedReview);
    }

    @Transactional
    public ReviewDTO updateReview(Long reviewId, Long userId, ReviewDTO request) {
        logger.info("Updating review {} by user {}", reviewId, userId);

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

        // Verify ownership
        if (!review.getUser().getId().equals(userId)) {
            throw new BadRequestException("You can only edit your own reviews");
        }

        // Validate rating
        if (request.getRating() < 1 || request.getRating() > 5) {
            throw new BadRequestException("Rating must be between 1 and 5");
        }

        review.setRating(request.getRating());
        review.setComment(request.getComment());

        Review updatedReview = reviewRepository.save(review);
        logger.info("Review updated successfully");

        // Update product rating
        getProductRating(review.getProduct().getId());

        return convertToDTO(updatedReview);
    }

    @Transactional
    public void deleteReview(Long reviewId, Long userId) {
        logger.info("Deleting review {} by user {}", reviewId, userId);

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

        // Verify ownership
        if (!review.getUser().getId().equals(userId)) {
            throw new BadRequestException("You can only delete your own reviews");
        }

        Long productId = review.getProduct().getId();
        reviewRepository.delete(review);
        logger.info("Review deleted successfully");

        // Update product rating
        getProductRating(productId);
    }

    private boolean hasUserPurchasedProduct(Long userId, Long productId) {
        logger.debug("Checking if user {} has purchased product {}", userId, productId);

        List<Order> userOrders = orderRepository.findByUserId(userId, Pageable.unpaged()).getContent();

        return userOrders.stream()
                .flatMap(order -> order.getOrderItems().stream())
                .anyMatch(item -> item.getProduct().getId().equals(productId));
    }

    private ReviewDTO convertToDTO(Review review) {
        ReviewDTO dto = new ReviewDTO();
        dto.setId(review.getId());
        dto.setProductId(review.getProduct().getId());
        dto.setUserId(review.getUser().getId());
        dto.setUserName(review.getUser().getFullName());
        dto.setRating(review.getRating());
        dto.setComment(review.getComment());
        dto.setCreatedAt(review.getCreatedAt());
        return dto;
    }
}

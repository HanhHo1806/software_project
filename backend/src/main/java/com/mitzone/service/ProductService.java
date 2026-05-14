package com.mitzone.service;

import com.mitzone.dto.ProductDTO;
import com.mitzone.dto.ProductVariantDTO;
import com.mitzone.entity.Product;
import com.mitzone.entity.ProductVariant;
import com.mitzone.exception.ResourceNotFoundException;
import com.mitzone.repository.ProductRepository;
import com.mitzone.repository.ProductVariantRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductService {
    private static final Logger logger = LoggerFactory.getLogger(ProductService.class);

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductVariantRepository productVariantRepository;

    @Transactional(readOnly = true)
    public Page<ProductDTO> getAllProducts(Pageable pageable) {
        logger.info("Fetching all products with pagination: {}", pageable);
        return productRepository.findByStatus(Product.Status.ACTIVE, pageable)
                .map(this::convertToDTO);
    }

    @Transactional(readOnly = true)
    public ProductDTO getProductById(Long productId) {
        logger.info("Fetching product by ID: {}", productId);
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));
        return convertToDTO(product);
    }

    @Transactional(readOnly = true)
    public Page<ProductDTO> searchProducts(String query, Pageable pageable) {
        logger.info("Searching products with query: {}", query);
        return productRepository.search(query, pageable)
                .map(this::convertToDTO);
    }

    @Transactional(readOnly = true)
    public Page<ProductDTO> getProductsByCategory(Long categoryId, Pageable pageable) {
        logger.info("Fetching products by category ID: {}", categoryId);
        return productRepository.findByCategoryId(categoryId, pageable)
                .map(this::convertToDTO);
    }

    @Transactional(readOnly = true)
    public Page<ProductDTO> getProductsByPriceRange(BigDecimal minPrice, BigDecimal maxPrice, Pageable pageable) {
        logger.info("Fetching products by price range: {} - {}", minPrice, maxPrice);

        if (minPrice.compareTo(maxPrice) > 0) {
            throw new IllegalArgumentException("Min price cannot be greater than max price");
        }

        return productRepository.findByPriceRange(minPrice, maxPrice, pageable)
                .map(this::convertToDTO);
    }

    @Transactional(readOnly = true)
    public Page<ProductDTO> getProductsByRating(Double minRating, Pageable pageable) {
        logger.info("Fetching products by rating: >= {}", minRating);

        if (minRating < 0 || minRating > 5) {
            throw new IllegalArgumentException("Rating must be between 0 and 5");
        }

        return productRepository.findByRatingGreaterThanEqual(minRating, pageable)
                .map(this::convertToDTO);
    }

    @Transactional
    public void updateProductStock(Long productId, Integer quantityToReduce) {
        logger.info("Reducing stock for product ID: {} by: {}", productId, quantityToReduce);

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

        if (product.getStockQuantity() < quantityToReduce) {
            throw new IllegalArgumentException("Insufficient stock available");
        }

        product.setStockQuantity(product.getStockQuantity() - quantityToReduce);
        productRepository.save(product);
        logger.info("Stock updated successfully");
    }

    @Transactional(readOnly = true)
    public List<ProductVariantDTO> getProductVariants(Long productId) {
        logger.info("Fetching variants for product ID: {}", productId);

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

        return productVariantRepository.findByProductId(productId)
                .stream()
                .map(this::convertVariantToDTO)
                .collect(Collectors.toList());
    }

    private ProductDTO convertToDTO(Product product) {
        ProductDTO dto = new ProductDTO();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setDescription(product.getDescription());
        dto.setBasePrice(product.getBasePrice());
        dto.setOriginalPrice(product.getOriginalPrice());
        dto.setStockQuantity(product.getStockQuantity());
        dto.setRating(product.getRating());
        dto.setImageUrl(product.getImageUrl());
        dto.setCategoryId(product.getCategory() != null ? product.getCategory().getId() : null);
        dto.setCategoryName(product.getCategory() != null ? product.getCategory().getName() : null);
        dto.setStatus(product.getStatus() != null ? product.getStatus().name() : null);
        dto.setCreatedAt(product.getCreatedAt());
        dto.setUpdatedAt(product.getUpdatedAt());

        // Get variants
        List<ProductVariantDTO> variants = productVariantRepository.findByProductId(product.getId())
                .stream()
                .map(this::convertVariantToDTO)
                .collect(Collectors.toList());
        dto.setVariants(variants);

        return dto;
    }

    private ProductVariantDTO convertVariantToDTO(ProductVariant variant) {
        ProductVariantDTO dto = new ProductVariantDTO();
        dto.setId(variant.getId());
        dto.setVariantName(variant.getVariantName());
        dto.setVariantValue(variant.getVariantValue());
        dto.setPriceAdjustment(variant.getPriceAdjustment());
        dto.setStockQuantity(variant.getStockQuantity());
        dto.setSku(variant.getSku());
        return dto;
    }
}

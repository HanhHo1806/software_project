package com.mitzone.service;

import com.mitzone.dto.ProductDTO;
import com.mitzone.dto.ProductVariantDTO;
import com.mitzone.entity.Category;
import com.mitzone.entity.Product;
import com.mitzone.entity.ProductVariant;
import com.mitzone.exception.ResourceNotFoundException;
import com.mitzone.repository.CategoryRepository;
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

    @Autowired
    private CategoryRepository categoryRepository;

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

    @Transactional(readOnly = true)
    public Page<ProductDTO> getAllProductsAdmin(Pageable pageable) {
        return productRepository.findAll(pageable).map(this::convertToDTO);
    }

    @Transactional
    public ProductDTO createProduct(ProductDTO dto) {
        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        Product product = new Product();
        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setCategory(category);
        product.setBasePrice(dto.getBasePrice());
        product.setOriginalPrice(dto.getOriginalPrice());
        product.setStockQuantity(dto.getStockQuantity() != null ? dto.getStockQuantity() : 0);
        product.setStatus(dto.getStatus() != null ? Product.Status.valueOf(dto.getStatus()) : Product.Status.ACTIVE);
        product.setImageUrl(dto.getImageUrl());

        Product saved = productRepository.save(product);

        if (dto.getVariants() != null) {
            for (ProductVariantDTO vDto : dto.getVariants()) {
                ProductVariant v = new ProductVariant();
                v.setProduct(saved);
                v.setVariantName(vDto.getVariantName());
                v.setVariantValue(vDto.getVariantValue());
                v.setPriceAdjustment(vDto.getPriceAdjustment() != null ? vDto.getPriceAdjustment() : BigDecimal.ZERO);
                v.setStockQuantity(vDto.getStockQuantity() != null ? vDto.getStockQuantity() : 0);
                v.setSku(vDto.getSku());
                productVariantRepository.save(v);
            }
        }

        return convertToDTO(productRepository.findById(saved.getId()).orElse(saved));
    }

    @Transactional
    public ProductDTO updateProduct(Long productId, ProductDTO dto) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

        if (dto.getName() != null) product.setName(dto.getName());
        if (dto.getDescription() != null) product.setDescription(dto.getDescription());
        if (dto.getBasePrice() != null) product.setBasePrice(dto.getBasePrice());
        if (dto.getOriginalPrice() != null) product.setOriginalPrice(dto.getOriginalPrice());
        if (dto.getStockQuantity() != null) product.setStockQuantity(dto.getStockQuantity());
        if (dto.getStatus() != null) product.setStatus(Product.Status.valueOf(dto.getStatus()));
        if (dto.getImageUrl() != null) product.setImageUrl(dto.getImageUrl());
        if (dto.getCategoryId() != null) {
            Category category = categoryRepository.findById(dto.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            product.setCategory(category);
        }

        return convertToDTO(productRepository.save(product));
    }

    @Transactional
    public void deleteProduct(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));
        productRepository.delete(product);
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

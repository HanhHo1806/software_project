package com.mitzone.service;

import com.mitzone.dto.ProductDTO;
import com.mitzone.entity.Category;
import com.mitzone.exception.ResourceNotFoundException;
import com.mitzone.repository.CategoryRepository;
import com.mitzone.repository.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryService {
    private static final Logger logger = LoggerFactory.getLogger(CategoryService.class);

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @Transactional(readOnly = true)
    public List<Category> getAllCategories() {
        logger.info("Fetching all categories");
        return categoryRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Category getCategoryById(Long categoryId) {
        logger.info("Fetching category by ID: {}", categoryId);
        return categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with ID: " + categoryId));
    }

    @Transactional(readOnly = true)
    public List<Category> getCategories() {
        logger.info("Fetching all categories");
        return categoryRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Category> getRootCategories() {
        logger.info("Fetching root categories");
        return categoryRepository.findByParentCategoryIsNull();
    }

    @Transactional(readOnly = true)
    public List<Category> getSubCategories(Long parentCategoryId) {
        logger.info("Fetching sub-categories for parent: {}", parentCategoryId);
        Category parent = getCategoryById(parentCategoryId);
        return categoryRepository.findByParentCategory(parent);
    }
}

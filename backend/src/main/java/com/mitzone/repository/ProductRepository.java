package com.mitzone.repository;

import com.mitzone.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    Page<Product> findByStatus(Product.Status status, Pageable pageable);

    Page<Product> findByCategoryId(Long categoryId, Pageable pageable);

    Page<Product> findByStatusAndCategoryId(Product.Status status, Long categoryId, Pageable pageable);

    @Query("SELECT p FROM Product p WHERE " +
           "LOWER(p.name) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(p.description) LIKE LOWER(CONCAT('%', :query, '%'))")
    Page<Product> search(@Param("query") String query, Pageable pageable);

    @Query("SELECT p FROM Product p WHERE " +
           "p.basePrice BETWEEN :minPrice AND :maxPrice AND " +
           "p.status = :status")
    Page<Product> findByPriceRange(@Param("minPrice") BigDecimal minPrice,
                                    @Param("maxPrice") BigDecimal maxPrice,
                                    @Param("status") Product.Status status,
                                    Pageable pageable);

    @Query("SELECT p FROM Product p WHERE " +
           "p.basePrice BETWEEN :minPrice AND :maxPrice")
    Page<Product> findByPriceRange(@Param("minPrice") BigDecimal minPrice,
                                    @Param("maxPrice") BigDecimal maxPrice,
                                    Pageable pageable);

    Page<Product> findByRatingGreaterThanEqual(Double rating, Pageable pageable);

    @Query("SELECT DISTINCT p FROM Product p WHERE " +
           "LOWER(p.name) LIKE LOWER(CONCAT('%', :query, '%')) AND " +
           "p.status = :status")
    List<Product> autocompleteLimited(@Param("query") String query,
                                      @Param("status") Product.Status status,
                                      Pageable pageable);

    default List<Product> autocomplete(String query, Product.Status status) {
        return autocompleteLimited(query, status, PageRequest.of(0, 10));
    }
}

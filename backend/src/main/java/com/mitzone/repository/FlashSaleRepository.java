package com.mitzone.repository;

import com.mitzone.entity.FlashSale;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface FlashSaleRepository extends JpaRepository<FlashSale, Long> {
    
    @Query("SELECT fs FROM FlashSale fs WHERE " +
           "fs.status = 'ACTIVE' AND " +
           "fs.saleStartTime <= :now AND " +
           "fs.saleEndTime >= :now")
    Page<FlashSale> findActiveFlashSales(LocalDateTime now, Pageable pageable);

    Page<FlashSale> findByStatus(FlashSale.Status status, Pageable pageable);
    
    Optional<FlashSale> findByProductIdAndStatus(Long productId, FlashSale.Status status);
}

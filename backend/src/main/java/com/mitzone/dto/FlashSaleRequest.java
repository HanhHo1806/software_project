package com.mitzone.dto;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FlashSaleRequest {
    private Long productId;
    private Double discountPercent;
    private BigDecimal discountAmount;
    private LocalDateTime saleStartTime;
    private LocalDateTime saleEndTime;
    private Integer stockLimit;
    private String status;
}

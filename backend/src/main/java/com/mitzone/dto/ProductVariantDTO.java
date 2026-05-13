package com.mitzone.dto;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductVariantDTO {
    private Long id;
    private String variantName;
    private String variantValue;
    private BigDecimal priceAdjustment;
    private Integer stockQuantity;
    private String sku;
}

package com.mitzone.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CartDTO {
    private Long id;
    private Long userId;
    private List<CartItemInfo> items;
    private BigDecimal totalAmount;

    @Getter
    @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CartItemInfo {
        private Long id;
        private Long productId;
        private String productName;
        private Integer quantity;
        private BigDecimal priceAtAdd;
        private String productImageUrl;
        private BigDecimal productOriginalPrice;
        private Long productVariantId;
        private String variantLabel;
    }
}

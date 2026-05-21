package com.mitzone.controller;

import com.mitzone.dto.ProductDTO;
import com.mitzone.exception.ResourceNotFoundException;
import com.mitzone.service.ProductService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableHandlerMethodArgumentResolver;
import org.springframework.http.MediaType;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class ProductControllerTest {

    private MockMvc mockMvc;

    private final ProductController productController = new ProductController();

    private final StubProductService stubProductService = new StubProductService();

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(productController, "productService", stubProductService);
        mockMvc = MockMvcBuilders.standaloneSetup(productController)
                .setCustomArgumentResolvers(new PageableHandlerMethodArgumentResolver())
                .build();
    }

    @Test
    void getAllProducts_returnsPagedPayload() throws Exception {
        ProductDTO dto = ProductDTO.builder()
                .id(1L)
                .name("Test Product")
                .description("Desc")
                .categoryId(1L)
                .categoryName("Phones")
                .basePrice(new BigDecimal("100000"))
                .originalPrice(new BigDecimal("120000"))
                .stockQuantity(5)
                .rating(4.5f)
                .build();

        stubProductService.setAllProducts(new PageImpl<>(List.of(dto), PageRequest.of(0, 20), 1));

        mockMvc.perform(get("/api/products").param("page", "0").param("size", "20"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content[0].id").value(1))
                .andExpect(jsonPath("$.data.content[0].name").value("Test Product"));
    }

    @Test
    void getProductById_returnsSingleProduct() throws Exception {
        ProductDTO dto = ProductDTO.builder()
                .id(42L)
                .name("Detail Product")
                .description("Full detail")
                .categoryId(2L)
                .basePrice(new BigDecimal("50000"))
                .originalPrice(new BigDecimal("50000"))
                .stockQuantity(3)
                .rating(4.0f)
                .variants(List.of())
                .build();

        stubProductService.putProduct(42L, dto);

        mockMvc.perform(get("/api/products/42"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.id").value(42))
                .andExpect(jsonPath("$.data.name").value("Detail Product"));
    }

    private static final class StubProductService extends ProductService {
        private Page<ProductDTO> allProductsPage = Page.empty();
        private final Map<Long, ProductDTO> byId = new HashMap<>();

        void setAllProducts(Page<ProductDTO> page) {
            this.allProductsPage = page;
        }

        void putProduct(Long id, ProductDTO dto) {
            byId.put(id, dto);
        }

        @Override
        public Page<ProductDTO> getAllProducts(Pageable pageable) {
            return allProductsPage;
        }

        @Override
        public ProductDTO getProductById(Long productId) {
            ProductDTO p = byId.get(productId);
            if (p == null) {
                throw new ResourceNotFoundException("Product not found with id: " + productId);
            }
            return p;
        }
    }
}

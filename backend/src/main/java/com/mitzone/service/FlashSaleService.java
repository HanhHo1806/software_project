package com.mitzone.service;

import com.mitzone.dto.FlashSaleRequest;
import com.mitzone.entity.FlashSale;
import com.mitzone.entity.Product;
import com.mitzone.exception.ResourceNotFoundException;
import com.mitzone.repository.FlashSaleRepository;
import com.mitzone.repository.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class FlashSaleService {
    private static final Logger logger = LoggerFactory.getLogger(FlashSaleService.class);

    @Autowired
    private FlashSaleRepository flashSaleRepository;

    @Autowired
    private ProductRepository productRepository;

    @Transactional(readOnly = true)
    public Page<FlashSale> getActiveFlashSales(Pageable pageable) {
        logger.info("Fetching active flash sales");
        return flashSaleRepository.findByStatus(FlashSale.Status.ACTIVE, pageable);
    }

    @Transactional(readOnly = true)
    public Optional<FlashSale> getFlashSaleByProductId(Long productId) {
        logger.info("Fetching flash sale for product ID: {}", productId);

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        return flashSaleRepository.findByProductIdAndStatus(productId, FlashSale.Status.ACTIVE);
    }

    @Transactional(readOnly = true)
    public BigDecimal applyFlashSaleDiscount(Long productId) {
        logger.info("Applying flash sale discount for product ID: {}", productId);

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        Optional<FlashSale> flashSale = flashSaleRepository.findByProductIdAndStatus(productId, FlashSale.Status.ACTIVE);

        if (flashSale.isPresent()) {
            FlashSale sale = flashSale.get();
            BigDecimal discount = sale.getDiscountAmount() != null ? sale.getDiscountAmount()
                    : product.getBasePrice().multiply(BigDecimal.valueOf(sale.getDiscountPercent() / 100.0));
            return product.getBasePrice().subtract(discount);
        }

        return product.getBasePrice();
    }

    @Transactional(readOnly = true)
    public boolean checkFlashSaleAvailable(Long productId) {
        logger.info("Checking flash sale availability for product ID: {}", productId);

        Optional<FlashSale> flashSale = getFlashSaleByProductId(productId);

        if (flashSale.isPresent()) {
            FlashSale sale = flashSale.get();
            LocalDateTime now = LocalDateTime.now();

            // Check if sale is within time window
            if (now.isAfter(sale.getSaleStartTime()) && now.isBefore(sale.getSaleEndTime())) {
                // Check if stock available
                return sale.getStockLimit() > 0;
            }
        }

        return false;
    }

    @Transactional
    public void updateFlashSaleStatuses() {
        logger.info("Updating flash sale statuses");

        LocalDateTime now = LocalDateTime.now();
        List<FlashSale> activeSales = flashSaleRepository.findByStatus(FlashSale.Status.ACTIVE, Pageable.unpaged()).getContent();

        for (FlashSale sale : activeSales) {
            if (now.isAfter(sale.getSaleEndTime())) {
                sale.setStatus(FlashSale.Status.ENDED);
                flashSaleRepository.save(sale);
                logger.info("Marked flash sale {} as ENDED", sale.getId());
            }
        }
    }

    @Transactional
    public void reduceFlashSaleStock(Long flashSaleId, Integer quantity) {
        logger.info("Reducing flash sale stock for ID: {} by: {}", flashSaleId, quantity);

        FlashSale sale = flashSaleRepository.findById(flashSaleId)
                .orElseThrow(() -> new ResourceNotFoundException("Flash sale not found"));

        if (sale.getStockLimit() < quantity) {
            throw new IllegalArgumentException("Insufficient flash sale stock");
        }

        sale.setStockLimit(sale.getStockLimit() - quantity);
        flashSaleRepository.save(sale);
    }

    @Transactional(readOnly = true)
    public Page<FlashSale> getAllFlashSalesAdmin(Pageable pageable) {
        return flashSaleRepository.findAll(pageable);
    }

    @Transactional
    public FlashSale createFlashSale(FlashSaleRequest req) {
        Product product = productRepository.findById(req.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        FlashSale sale = new FlashSale();
        sale.setProduct(product);
        sale.setDiscountPercent(req.getDiscountPercent());
        sale.setDiscountAmount(req.getDiscountAmount());
        sale.setSaleStartTime(req.getSaleStartTime());
        sale.setSaleEndTime(req.getSaleEndTime());
        sale.setStockLimit(req.getStockLimit());
        sale.setStatus(req.getStatus() != null
                ? FlashSale.Status.valueOf(req.getStatus())
                : FlashSale.Status.PENDING);
        return flashSaleRepository.save(sale);
    }

    @Transactional
    public FlashSale updateFlashSale(Long id, FlashSaleRequest req) {
        FlashSale sale = flashSaleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Flash sale not found"));

        if (req.getProductId() != null) {
            Product product = productRepository.findById(req.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
            sale.setProduct(product);
        }
        if (req.getDiscountPercent() != null) sale.setDiscountPercent(req.getDiscountPercent());
        if (req.getDiscountAmount() != null) sale.setDiscountAmount(req.getDiscountAmount());
        if (req.getSaleStartTime() != null) sale.setSaleStartTime(req.getSaleStartTime());
        if (req.getSaleEndTime() != null) sale.setSaleEndTime(req.getSaleEndTime());
        if (req.getStockLimit() != null) sale.setStockLimit(req.getStockLimit());
        if (req.getStatus() != null) sale.setStatus(FlashSale.Status.valueOf(req.getStatus()));
        return flashSaleRepository.save(sale);
    }

    @Transactional
    public void deleteFlashSale(Long id) {
        if (!flashSaleRepository.existsById(id)) {
            throw new ResourceNotFoundException("Flash sale not found");
        }
        flashSaleRepository.deleteById(id);
    }
}

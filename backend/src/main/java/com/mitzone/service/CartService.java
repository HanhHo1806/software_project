package com.mitzone.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mitzone.dto.AddToCartRequestDTO;
import com.mitzone.dto.CartDTO;
import com.mitzone.entity.Cart;
import com.mitzone.entity.CartItem;
import com.mitzone.entity.Product;
import com.mitzone.entity.ProductVariant;
import com.mitzone.entity.User;
import com.mitzone.exception.BadRequestException;
import com.mitzone.exception.ResourceNotFoundException;
import com.mitzone.repository.CartItemRepository;
import com.mitzone.repository.CartRepository;
import com.mitzone.repository.ProductRepository;
import com.mitzone.repository.ProductVariantRepository;
import com.mitzone.repository.UserRepository;

@Service
public class CartService {
    private static final Logger logger = LoggerFactory.getLogger(CartService.class);

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductVariantRepository productVariantRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public CartDTO getCartByUserId(Long userId) {
        logger.info("Fetching cart for user ID: {}", userId);

        Cart cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> createNewCart(userId));

        return convertToDTO(cart);
    }

    @Transactional
    public CartDTO addToCart(Long userId, AddToCartRequestDTO request) {
        logger.info("Adding product {} to cart for user {}", request.getProductId(), userId);

        if (request.getQuantity() <= 0) {
            throw new BadRequestException("Quantity must be greater than 0");
        }

        Cart cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> createNewCart(userId));

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        ProductVariant variant = null;
        BigDecimal unitPrice = product.getBasePrice();
        if (request.getProductVariantId() != null) {
            variant = productVariantRepository.findById(request.getProductVariantId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product variant not found"));
            if (!variant.getProduct().getId().equals(product.getId())) {
                throw new BadRequestException("Variant does not belong to this product");
            }
            BigDecimal adj = variant.getPriceAdjustment() != null ? variant.getPriceAdjustment() : BigDecimal.ZERO;
            unitPrice = unitPrice.add(adj);
        }

        Optional<CartItem> existingOpt = variant != null
                ? cartItemRepository.findByCart_IdAndProduct_IdAndProductVariant_Id(cart.getId(), product.getId(), variant.getId())
                : cartItemRepository.findByCart_IdAndProduct_IdAndProductVariantIsNull(cart.getId(), product.getId());

        int newQty = request.getQuantity();
        if (existingOpt.isPresent()) {
            newQty = existingOpt.get().getQuantity() + request.getQuantity();
        }

        assertStockAvailable(product, variant, newQty);

        if (existingOpt.isPresent()) {
            CartItem existingItem = existingOpt.get();
            existingItem.setQuantity(newQty);
            cartItemRepository.save(existingItem);
            logger.info("Updated existing cart item");
        } else {
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setProduct(product);
            newItem.setProductVariant(variant);
            newItem.setQuantity(request.getQuantity());
            newItem.setPriceAtAdd(unitPrice);
            cartItemRepository.save(newItem);
            logger.info("Added new cart item");
        }

        Cart refreshed = cartRepository.findByIdWithItems(cart.getId()).orElse(cart);
        return convertToDTO(refreshed);
    }

    @Transactional
    public CartDTO updateCartItem(Long userId, Long cartItemId, Integer quantity) {
        logger.info("Updating cart item {} quantity to {}", cartItemId, quantity);

        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (!cartItem.getCart().getId().equals(cart.getId())) {
            throw new BadRequestException("Cart item does not belong to this cart");
        }

        if (quantity <= 0) {
            throw new BadRequestException("Quantity must be greater than 0");
        }

        assertStockAvailable(cartItem.getProduct(), cartItem.getProductVariant(), quantity);

        cartItem.setQuantity(quantity);
        cartItemRepository.save(cartItem);

        Cart refreshed = cartRepository.findByIdWithItems(cart.getId()).orElse(cart);
        return convertToDTO(refreshed);
    }

    @Transactional
    public CartDTO removeFromCart(Long userId, Long cartItemId) {
        logger.info("Removing cart item {}", cartItemId);

        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (!cartItem.getCart().getId().equals(cart.getId())) {
            throw new BadRequestException("Cart item does not belong to this cart");
        }

        // Remove from the in-memory collection — orphanRemoval=true on Cart.items
        // schedules the DB DELETE at flush time. Building the DTO from the same
        // cart object avoids the L1-cache stale-read that happened when we called
        // findByIdWithItems after a manual delete: Hibernate returned the cached
        // Cart (still holding the deleted item) instead of re-querying the DB.
        cart.getItems().remove(cartItem);
        return convertToDTO(cart);
    }

    @Transactional
    public CartDTO clearCart(Long userId) {
        logger.info("Clearing cart for user {}", userId);

        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        cartItemRepository.deleteByCartId(cart.getId());
        Cart refreshed = cartRepository.findByIdWithItems(cart.getId()).orElse(cart);
        return convertToDTO(refreshed);
    }

    @Transactional(readOnly = true)
    public BigDecimal calculateCartTotal(Long userId) {
        logger.info("Calculating cart total for user {}", userId);

        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        return cart.getItems().stream()
                .map(item -> item.getPriceAtAdd().multiply(new BigDecimal(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    private void assertStockAvailable(Product product, ProductVariant variant, int quantity) {
        if (variant != null) {
            int vStock = variant.getStockQuantity() != null ? variant.getStockQuantity() : 0;
            if (vStock < quantity) {
                throw new BadRequestException("Insufficient stock for the selected option");
            }
        } else {
            int pStock = product.getStockQuantity() != null ? product.getStockQuantity() : 0;
            if (pStock < quantity) {
                throw new BadRequestException("Insufficient stock available");
            }
        }
    }

    private Cart createNewCart(Long userId) {
        logger.info("Creating new cart for user {}", userId);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Cart cart = new Cart();
        cart.setUser(user);
        cart.setItems(new ArrayList<>());
        return cartRepository.save(cart);
    }

    private CartDTO convertToDTO(Cart cart) {
        CartDTO dto = new CartDTO();
        dto.setId(cart.getId());
        dto.setUserId(cart.getUser().getId());

        List<CartDTO.CartItemInfo> items = cart.getItems().stream()
                .map(this::cartItemToInfo)
                .collect(Collectors.toList());

        dto.setItems(items);
        dto.setTotalAmount(calculateTotalAmount(cart));
        return dto;
    }

    private CartDTO.CartItemInfo cartItemToInfo(CartItem item) {
        Product p = item.getProduct();
        ProductVariant v = item.getProductVariant();
        return CartDTO.CartItemInfo.builder()
                .id(item.getId())
                .productId(p.getId())
                .productName(p.getName())
                .quantity(item.getQuantity())
                .priceAtAdd(item.getPriceAtAdd())
                .productImageUrl(p.getImageUrl())
                .productOriginalPrice(p.getOriginalPrice())
                .productVariantId(v != null ? v.getId() : null)
                .variantLabel(buildVariantLabel(v))
                .build();
    }

    private static String buildVariantLabel(ProductVariant v) {
        if (v == null) {
            return null;
        }
        String n = v.getVariantName() != null ? v.getVariantName() : "";
        String val = v.getVariantValue() != null ? v.getVariantValue() : "";
        if (!n.isEmpty() && !val.isEmpty()) {
            return n + ": " + val;
        }
        return val.isEmpty() ? (n.isEmpty() ? null : n) : val;
    }

    private BigDecimal calculateTotalAmount(Cart cart) {
        return cart.getItems().stream()
                .map(item -> item.getPriceAtAdd().multiply(new BigDecimal(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}

package com.mitzone.service;

import com.mitzone.dto.OrderDTO;
import com.mitzone.dto.CreateOrderRequestDTO;
import com.mitzone.entity.*;
import com.mitzone.exception.BadRequestException;
import com.mitzone.exception.ResourceNotFoundException;
import com.mitzone.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class OrderService {
    private static final Logger logger = LoggerFactory.getLogger(OrderService.class);

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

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
    public OrderDTO createOrder(Long userId, CreateOrderRequestDTO request) {
        logger.info("Creating order for user {}", userId);

        // Validate request
        if (request.getShippingAddress() == null || request.getShippingAddress().isEmpty()) {
            throw new BadRequestException("Shipping address is required");
        }

        if (request.getPhoneNumber() == null || request.getPhoneNumber().isBlank()) {
            throw new BadRequestException("Phone number is required");
        }

        String phoneDigits = normalizePhoneDigits(request.getPhoneNumber());
        if (phoneDigits.length() < 9 || phoneDigits.length() > 15) {
            throw new BadRequestException("Phone number must contain 9 to 15 digits");
        }

        // Get user's cart
        Cart cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        if (cart.getItems().isEmpty()) {
            throw new BadRequestException("Cart is empty");
        }

        // Create order
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Order order = new Order();
        order.setUser(user);
        order.setOrderNumber(generateOrderNumber());
        order.setStatus(Order.Status.PENDING);
        order.setShippingAddress(request.getShippingAddress().trim());
        order.setPhoneNumber(phoneDigits);
        order.setCreatedAt(LocalDateTime.now());

        // Calculate total and create order items
        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        for (CartItem cartItem : cart.getItems()) {
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(cartItem.getProduct());
            orderItem.setProductVariant(cartItem.getProductVariant());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setUnitPrice(cartItem.getPriceAtAdd());
            orderItem.setSubtotal(cartItem.getPriceAtAdd().multiply(new BigDecimal(cartItem.getQuantity())));

            orderItems.add(orderItem);
            totalAmount = totalAmount.add(orderItem.getSubtotal());

            // Reduce stock (variant level when applicable, else product)
            Product product = cartItem.getProduct();
            ProductVariant variant = cartItem.getProductVariant();
            if (variant != null) {
                int vStock = variant.getStockQuantity() != null ? variant.getStockQuantity() : 0;
                if (vStock < cartItem.getQuantity()) {
                    throw new BadRequestException("Insufficient stock for product: " + product.getName());
                }
                variant.setStockQuantity(vStock - cartItem.getQuantity());
                productVariantRepository.save(variant);
            } else {
                if (product.getStockQuantity() < cartItem.getQuantity()) {
                    throw new BadRequestException("Insufficient stock for product: " + product.getName());
                }
                product.setStockQuantity(product.getStockQuantity() - cartItem.getQuantity());
                productRepository.save(product);
            }
        }

        order.setTotalAmount(totalAmount);
        order.setOrderItems(orderItems);

        Order savedOrder = orderRepository.save(order);
        logger.info("Order created successfully with ID: {}", savedOrder.getId());

        // Clear cart
        cartItemRepository.deleteByCartId(cart.getId());
        logger.info("Cart cleared after order creation");

        return convertToDTO(savedOrder);
    }

    @Transactional(readOnly = true)
    public Page<OrderDTO> getAllOrders(Pageable pageable) {
        return orderRepository.findAll(pageable).map(this::convertToDTO);
    }

    @Transactional(readOnly = true)
    public Page<OrderDTO> getOrdersByUserId(Long userId, Pageable pageable) {
        logger.info("Fetching orders for user {}", userId);

        return orderRepository.findByUserId(userId, pageable)
                .map(this::convertToDTO);
    }

    @Transactional(readOnly = true)
    public OrderDTO getOrderById(Long orderId, Long userId) {
        logger.info("Fetching order {} for user {}", orderId, userId);

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        // Verify order belongs to user
        if (!order.getUser().getId().equals(userId)) {
            throw new BadRequestException("Order does not belong to this user");
        }

        return convertToDTO(order);
    }

    @Transactional(readOnly = true)
    public OrderDTO getOrderByNumber(String orderNumber, Long userId) {
        logger.info("Fetching order {} for user {}", orderNumber, userId);

        Order order = orderRepository.findByOrderNumber(orderNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        // Verify order belongs to user
        if (!order.getUser().getId().equals(userId)) {
            throw new BadRequestException("Order does not belong to this user");
        }

        return convertToDTO(order);
    }

    @Transactional
    public OrderDTO updateOrderStatus(Long orderId, String newStatus) {
        logger.info("Updating order {} status to {}", orderId, newStatus);

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        try {
            Order.Status status = Order.Status.valueOf(newStatus);
            order.setStatus(status);
            Order updatedOrder = orderRepository.save(order);
            return convertToDTO(updatedOrder);
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid order status: " + newStatus);
        }
    }

    @Transactional
    public OrderDTO cancelOrder(Long orderId, Long userId) {
        logger.info("Canceling order {} for user {}", orderId, userId);

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        if (!order.getUser().getId().equals(userId)) {
            throw new BadRequestException("Order does not belong to this user");
        }

        // Can only cancel PENDING or CONFIRMED orders
        if (order.getStatus() == Order.Status.SHIPPED || order.getStatus() == Order.Status.DELIVERED) {
            throw new BadRequestException("Cannot cancel " + order.getStatus() + " order");
        }

        // Restore stock for all items
        for (OrderItem item : order.getOrderItems()) {
            Product product = item.getProduct();
            ProductVariant variant = item.getProductVariant();
            if (variant != null) {
                int v = variant.getStockQuantity() != null ? variant.getStockQuantity() : 0;
                variant.setStockQuantity(v + item.getQuantity());
                productVariantRepository.save(variant);
            } else {
                product.setStockQuantity(product.getStockQuantity() + item.getQuantity());
                productRepository.save(product);
            }
        }

        order.setStatus(Order.Status.CANCELLED);
        Order canceledOrder = orderRepository.save(order);
        logger.info("Order canceled successfully");

        return convertToDTO(canceledOrder);
    }

    private String generateOrderNumber() {
        return "ORD-" + System.currentTimeMillis() + "-" + UUID.randomUUID().toString().substring(0, 8);
    }

    private static String normalizePhoneDigits(String raw) {
        if (raw == null) {
            return "";
        }
        return raw.replaceAll("\\D", "");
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

    private OrderDTO convertToDTO(Order order) {
        OrderDTO dto = new OrderDTO();
        dto.setId(order.getId());
        dto.setOrderNumber(order.getOrderNumber());
        dto.setUserId(order.getUser().getId());
        dto.setCustomerName(order.getUser().getFullName());
        dto.setCustomerEmail(order.getUser().getEmail());
        dto.setTotalAmount(order.getTotalAmount());
        dto.setStatus(order.getStatus().toString());
        dto.setShippingAddress(order.getShippingAddress());
        dto.setPhoneNumber(order.getPhoneNumber());
        dto.setCreatedAt(order.getCreatedAt());
        dto.setUpdatedAt(order.getUpdatedAt());

        List<OrderDTO.OrderItemInfo> items = order.getOrderItems().stream()
                .map(item -> {
                    ProductVariant v = item.getProductVariant();
                    return new OrderDTO.OrderItemInfo(
                            item.getId(),
                            item.getProduct().getId(),
                            item.getProduct().getName(),
                            v != null ? v.getId() : null,
                            buildVariantLabel(v),
                            item.getQuantity(),
                            item.getUnitPrice(),
                            item.getSubtotal()
                    );
                })
                .collect(Collectors.toList());

        dto.setItems(items);
        return dto;
    }
}

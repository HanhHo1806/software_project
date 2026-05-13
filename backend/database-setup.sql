-- MIT Zone Database Initialization Script
-- Run this to set up database and seed initial data

DROP DATABASE IF EXISTS mit_zone;
CREATE DATABASE mit_zone CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mit_zone;

-- Users table
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    phone_number VARCHAR(20),
    role ENUM('CUSTOMER', 'ADMIN') DEFAULT 'CUSTOMER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Categories table
CREATE TABLE categories (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    parent_category_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_category_id) REFERENCES categories(id),
    INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Products table
CREATE TABLE products (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category_id BIGINT NOT NULL,
    base_price DECIMAL(12,2) NOT NULL,
    original_price DECIMAL(12,2),
    stock_quantity INT DEFAULT 0,
    status ENUM('ACTIVE', 'INACTIVE', 'DISCONTINUED') DEFAULT 'ACTIVE',
    rating FLOAT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    INDEX idx_category_id (category_id),
    INDEX idx_status (status),
    FULLTEXT INDEX idx_fulltext (name, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Product variants table
CREATE TABLE product_variants (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    product_id BIGINT NOT NULL,
    variant_name VARCHAR(100),
    variant_value VARCHAR(100),
    price_adjustment DECIMAL(10,2) DEFAULT 0,
    stock_quantity INT DEFAULT 0,
    sku VARCHAR(50) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_product_id (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Flash sales table
CREATE TABLE flash_sales (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    product_id BIGINT NOT NULL,
    discount_percent INT,
    sale_start_time DATETIME NOT NULL,
    sale_end_time DATETIME NOT NULL,
    stock_limit INT,
    status ENUM('PENDING', 'ACTIVE', 'ENDED') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id),
    INDEX idx_product_id (product_id),
    INDEX idx_status (status),
    INDEX idx_time (sale_start_time, sale_end_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Carts table
CREATE TABLE carts (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cart items table
CREATE TABLE cart_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    cart_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    product_variant_id BIGINT,
    quantity INT NOT NULL DEFAULT 1,
    price_at_add DECIMAL(12,2),
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (product_variant_id) REFERENCES product_variants(id),
    INDEX idx_cart_id (cart_id),
    INDEX idx_product_id (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Orders table
CREATE TABLE orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    total_amount DECIMAL(12,2) NOT NULL,
    shipping_address TEXT NOT NULL,
    phone_number VARCHAR(20),
    status ENUM('PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_order_number (order_number),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Order items table
CREATE TABLE order_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    product_variant_id BIGINT,
    quantity INT NOT NULL,
    unit_price DECIMAL(12,2) NOT NULL,
    subtotal DECIMAL(12,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (product_variant_id) REFERENCES product_variants(id),
    INDEX idx_order_id (order_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Reviews table
CREATE TABLE reviews (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    product_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_product_id (product_id),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====== SEED DATA ======

-- Insert sample users
INSERT INTO users (email, password_hash, full_name, phone_number, role) VALUES
-- Password: admin123 (BCrypt hash)
('admin@mitzone.com', '$2a$10$N9qo8ucoNH8G6p.5L14E0eGhh1Hc.wvmLmYdwGbN6n9FkWZzKQgzG', 'Admin User', '0123456789', 'ADMIN'),
-- Password: customer123
('customer@mitzone.com', '$2a$10$N9qo8ucoNH8G6p.5L14E0eGhh1Hc.wvmLmYdwGbN6n9FkWZzKQgzG', 'Customer User', '0987654321', 'CUSTOMER');

-- Insert categories (matching TopZone structure)
INSERT INTO categories (name, description) VALUES
('iPhone', 'Apple iPhone smartphones'),
('Mac', 'Apple MacBooks and iMacs'),
('iPad', 'Apple iPad tablets'),
('Apple Watch', 'Apple Watch smartwatches'),
('Tai nghe, Loa', 'Headphones and speakers'),
('Phụ kiện', 'Accessories');

-- Insert sample products (iPhone category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('iPhone 17 Pro Max 256GB', 'Latest iPhone with A18 Pro chip', 1, 36990000, 37990000, 50, 'ACTIVE', 4.8),
('iPhone 17 256GB', 'iPhone 17 standard model', 1, 24490000, 24990000, 80, 'ACTIVE', 4.7),
('iPhone 16 Pro Max 1TB', 'Previous generation Pro Max', 1, 39690000, 42990000, 30, 'ACTIVE', 4.6),
('iPhone 15 Pro Max 1TB', 'iPhone 15 Pro with titanium', 1, 37490000, 40990000, 25, 'ACTIVE', 4.5);

-- Insert more products (iPhone category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('iPhone 15 128GB', 'Popular iPhone 15 with A17 chip', 1, 18990000, 20990000, 90, 'ACTIVE', 4.6),
('iPhone 15 Plus 256GB', 'Larger display iPhone 15 Plus', 1, 21990000, 23990000, 70, 'ACTIVE', 4.5),
('iPhone 14 128GB', 'Reliable iPhone 14 for everyday use', 1, 15990000, 17990000, 120, 'ACTIVE', 4.4),
('iPhone 14 Plus 256GB', 'Big battery iPhone 14 Plus', 1, 18990000, 20990000, 60, 'ACTIVE', 4.3),
('iPhone 13 128GB', 'Value iPhone 13 option', 1, 12990000, 14990000, 150, 'ACTIVE', 4.2);

-- Insert product variants for iPhone 17
INSERT INTO product_variants (product_id, variant_name, variant_value, price_adjustment, stock_quantity, sku) VALUES
(1, 'Color', 'Black', 0, 20, 'IP17PM-BLK-256'),
(1, 'Color', 'Silver', 0, 20, 'IP17PM-SLV-256'),
(1, 'Color', 'Gold', 0, 10, 'IP17PM-GLD-256');

-- Insert product variants for iPhone 17
INSERT INTO product_variants (product_id, variant_name, variant_value, price_adjustment, stock_quantity, sku) VALUES
(2, 'Color', 'Black', 0, 30, 'IP17-BLK-256'),
(2, 'Color', 'Blue', 0, 25, 'IP17-BLU-256'),
(2, 'Color', 'Pink', 0, 25, 'IP17-PNK-256');

-- Insert product variants for iPhone 15
INSERT INTO product_variants (product_id, variant_name, variant_value, price_adjustment, stock_quantity, sku) VALUES
(5, 'Storage', '128GB', 0, 40, 'IP15-128'),
(5, 'Storage', '256GB', 1500000, 30, 'IP15-256'),
(5, 'Storage', '512GB', 3500000, 15, 'IP15-512');

-- Insert sample products (Mac category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('MacBook Pro 14 inch M5 16GB/512GB', 'Professional laptop with M5 chip', 2, 41490000, 41990000, 15, 'ACTIVE', 4.9),
('MacBook Air 13 inch M5 16GB/512GB', 'Lightweight MacBook Air with M5', 2, 28490000, 29990000, 40, 'ACTIVE', 4.7),
('MacBook Neo 13 inch A18 Pro', 'New MacBook Neo with A18 Pro', 2, 18490000, 18990000, 60, 'ACTIVE', 4.6);

-- Insert more products (Mac category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('MacBook Pro 16 inch M5 32GB/1TB', 'High-end 16-inch MacBook Pro', 2, 62990000, 65990000, 12, 'ACTIVE', 4.9),
('MacBook Air 15 inch M5 16GB/512GB', 'Large screen MacBook Air', 2, 33490000, 34990000, 25, 'ACTIVE', 4.7),
('iMac 24 inch M4 8GB/256GB', 'All-in-one iMac with M4 chip', 2, 31990000, 33990000, 18, 'ACTIVE', 4.6),
('Mac mini M4 16GB/512GB', 'Compact Mac mini with M4', 2, 18990000, 20990000, 45, 'ACTIVE', 4.5),
('Mac Studio M5 Max 32GB/1TB', 'Powerful Mac Studio workstation', 2, 79990000, 83990000, 8, 'ACTIVE', 4.8);

-- Insert sample products (iPad category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('iPad Pro M5 11 inch WiFi 256GB', 'High-end iPad Pro with M5', 3, 28190000, 29990000, 35, 'ACTIVE', 4.8),
('iPad Air M4 11 inch WiFi 128GB', 'Mid-range iPad Air M4', 3, 16390000, 16690000, 50, 'ACTIVE', 4.7),
('iPad mini 7 WiFi 128GB', 'Compact iPad mini 7', 3, 13290000, 13790000, 45, 'ACTIVE', 4.6);

-- Insert more products (iPad category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('iPad Pro M5 13 inch WiFi 512GB', 'Larger iPad Pro with M5', 3, 37990000, 39990000, 22, 'ACTIVE', 4.8),
('iPad Air M4 13 inch WiFi 256GB', 'Bigger iPad Air display', 3, 22990000, 23990000, 30, 'ACTIVE', 4.7),
('iPad 11 WiFi 128GB', 'Everyday iPad 11th gen', 3, 10990000, 11990000, 80, 'ACTIVE', 4.4),
('iPad mini 7 Cellular 256GB', 'iPad mini with cellular', 3, 16990000, 17990000, 20, 'ACTIVE', 4.5),
('iPad Pro M4 11 inch WiFi 128GB', 'Powerful iPad Pro M4', 3, 25990000, 27990000, 26, 'ACTIVE', 4.7);

-- Insert sample products (Apple Watch category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('Apple Watch Series 11 GPS 42mm', 'Latest Apple Watch Series 11', 4, 11190000, 11490000, 70, 'ACTIVE', 4.7),
('Apple Watch Ultra 3 GPS + Cellular 49mm', 'Rugged Apple Watch Ultra', 4, 23490000, 23990000, 20, 'ACTIVE', 4.8),
('Apple Watch SE 3 GPS 40mm', 'Budget Apple Watch SE', 4, 6790000, 6990000, 100, 'ACTIVE', 4.5);

-- Insert more products (Apple Watch category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('Apple Watch Series 11 GPS 46mm', 'Larger Series 11 size', 4, 12390000, 12990000, 60, 'ACTIVE', 4.7),
('Apple Watch Series 10 GPS 45mm', 'Previous gen Series 10', 4, 9990000, 10990000, 50, 'ACTIVE', 4.6),
('Apple Watch SE 3 GPS 44mm', 'SE with bigger screen', 4, 7390000, 7690000, 85, 'ACTIVE', 4.4),
('Apple Watch Ultra 2 GPS + Cellular 49mm', 'Ultra 2 rugged edition', 4, 21990000, 22990000, 18, 'ACTIVE', 4.7),
('Apple Watch Series 9 GPS 41mm', 'Series 9 compact size', 4, 8990000, 9990000, 75, 'ACTIVE', 4.5);

-- Insert sample products (Tai nghe, Loa category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('AirPods Pro 3', 'Wireless earbuds with noise cancellation', 5, 6590000, 6790000, 150, 'ACTIVE', 4.7),
('Apple AirPods 4', 'Budget-friendly AirPods', 5, 3490000, 3790000, 200, 'ACTIVE', 4.6),
('JBL Charge 5', 'Portable bluetooth speaker', 5, 3490000, 3915000, 80, 'ACTIVE', 4.5);

-- Insert more products (Tai nghe, Loa category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('AirPods Max 2', 'Over-ear headphones with ANC', 5, 12990000, 13990000, 45, 'ACTIVE', 4.7),
('Beats Studio Pro', 'Beats over-ear headphones', 5, 7990000, 8990000, 70, 'ACTIVE', 4.5),
('Sony WH-1000XM6', 'Flagship noise cancelling headphones', 5, 9490000, 10490000, 55, 'ACTIVE', 4.8),
('HomePod mini', 'Compact smart speaker', 5, 2490000, 2990000, 120, 'ACTIVE', 4.4),
('Bose QuietComfort Ultra', 'Premium comfort headphones', 5, 10990000, 11990000, 40, 'ACTIVE', 4.6);

-- Insert sample products (Phụ kiện category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('Apple Pencil Pro', 'Premium stylus for iPad', 6, 3290000, 3490000, 60, 'ACTIVE', 4.8),
('USB-C Adapter 20W', 'Fast charging adapter', 6, 540000, 800000, 500, 'ACTIVE', 4.6),
('AirTag', 'Item tracking device', 6, 790000, 950000, 300, 'ACTIVE', 4.7);

-- Insert more products (Phụ kiện category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating) VALUES
('MagSafe Charger', 'Magnetic wireless charger', 6, 1190000, 1390000, 220, 'ACTIVE', 4.5),
('Smart Keyboard Folio', 'Keyboard for iPad', 6, 3990000, 4490000, 35, 'ACTIVE', 4.4),
('Apple Watch Sport Band', 'Comfortable watch band', 6, 1290000, 1490000, 200, 'ACTIVE', 4.3),
('Thunderbolt 4 Cable', 'High-speed data cable', 6, 1690000, 1990000, 120, 'ACTIVE', 4.6),
('USB-C to Lightning Cable', 'Charge and sync cable', 6, 590000, 790000, 500, 'ACTIVE', 4.4);

-- Create flash sales
INSERT INTO flash_sales (product_id, discount_percent, sale_start_time, sale_end_time, stock_limit, status) VALUES
(1, 10, DATE_ADD(NOW(), INTERVAL -1 HOUR), DATE_ADD(NOW(), INTERVAL 6 HOUR), 20, 'ACTIVE'),
(2, 15, DATE_ADD(NOW(), INTERVAL -2 HOUR), DATE_ADD(NOW(), INTERVAL 4 HOUR), 30, 'ACTIVE'),
(4, 8, DATE_ADD(NOW(), INTERVAL -30 MINUTE), DATE_ADD(NOW(), INTERVAL 5 HOUR), 15, 'ACTIVE'),
(10, 12, DATE_ADD(NOW(), INTERVAL -20 MINUTE), DATE_ADD(NOW(), INTERVAL 3 HOUR), 12, 'ACTIVE'),
(18, 10, DATE_ADD(NOW(), INTERVAL -45 MINUTE), DATE_ADD(NOW(), INTERVAL 2 HOUR), 18, 'ACTIVE'),
(26, 18, DATE_ADD(NOW(), INTERVAL -15 MINUTE), DATE_ADD(NOW(), INTERVAL 4 HOUR), 10, 'ACTIVE'),
(34, 20, DATE_ADD(NOW(), INTERVAL -10 MINUTE), DATE_ADD(NOW(), INTERVAL 3 HOUR), 25, 'ACTIVE'),
(42, 15, DATE_ADD(NOW(), INTERVAL -35 MINUTE), DATE_ADD(NOW(), INTERVAL 5 HOUR), 30, 'ACTIVE');

-- Create sample cart for customer
INSERT INTO carts (user_id) VALUES (2);

-- Add items to customer cart
INSERT INTO cart_items (cart_id, product_id, product_variant_id, quantity, price_at_add) 
SELECT c.id, p.id, pv.id, 1, p.base_price 
FROM carts c, products p, product_variants pv 
WHERE c.user_id = 2 AND p.id = 1 AND pv.product_id = 1 LIMIT 1;

-- Create sample reviews
INSERT INTO reviews (product_id, user_id, rating, comment) VALUES
(1, 2, 5, 'Excellent phone! Very satisfied with the purchase.'),
(1, 2, 4, 'Great performance, battery life could be better'),
(4, 2, 5, 'Amazing MacBook, perfect for development work');

-- Display tables created
SELECT 'Database setup complete!' as status;
SELECT COUNT(*) as user_count FROM users;
SELECT COUNT(*) as product_count FROM products;
SELECT COUNT(*) as category_count FROM categories;

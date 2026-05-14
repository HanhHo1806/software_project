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
    image_url VARCHAR(1024) NULL,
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

-- News articles (storefront)
CREATE TABLE news (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(512) NOT NULL,
    image_url VARCHAR(1024) NOT NULL,
    published_at DATE NOT NULL,
    featured_rank INT NULL,
    external_url VARCHAR(1024) NULL,
    content LONGTEXT NULL,
    article_key VARCHAR(64) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_published_at (published_at),
    INDEX idx_featured_rank (featured_rank),
    UNIQUE KEY uk_article_key (article_key)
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

-- Insert sample products (iPhone category) — image_url from retailer CDN / stock photos
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('iPhone 17 Pro Max 256GB', 'Latest iPhone with A18 Pro chip', 1, 36990000, 37990000, 50, 'ACTIVE', 4.8, 'https://cdn.tgdd.vn/Products/Images/42/342679/s16/iphone-17-pro-max-cam-thumb-650x650.png'),
('iPhone 17 256GB', 'iPhone 17 standard model', 1, 24490000, 24990000, 80, 'ACTIVE', 4.7, 'https://cdn.tgdd.vn/Products/Images/42/342679/s16/iphone-17-pro-max-cam-thumb-650x650.png'),
('iPhone 16 Pro Max 1TB', 'Previous generation Pro Max', 1, 39690000, 42990000, 30, 'ACTIVE', 4.6, 'https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg'),
('iPhone 15 Pro Max 1TB', 'iPhone 15 Pro with titanium', 1, 37490000, 40990000, 25, 'ACTIVE', 4.5, 'https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg');

-- Insert more products (iPhone category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('iPhone 15 128GB', 'Popular iPhone 15 with A17 chip', 1, 18990000, 20990000, 90, 'ACTIVE', 4.6, 'https://cdn.tgdd.vn/Products/Images/42/240259/s16/iphone-14-blue-1-2-650x650.png'),
('iPhone 15 Plus 256GB', 'Larger display iPhone 15 Plus', 1, 21990000, 23990000, 70, 'ACTIVE', 4.5, 'https://cdn.tgdd.vn/Products/Images/42/240259/s16/iphone-14-blue-1-2-650x650.png'),
('iPhone 14 128GB', 'Reliable iPhone 14 for everyday use', 1, 15990000, 17990000, 120, 'ACTIVE', 4.4, 'https://cdn.tgdd.vn/Products/Images/42/240259/s16/iphone-14-blue-1-2-650x650.png'),
('iPhone 14 Plus 256GB', 'Big battery iPhone 14 Plus', 1, 18990000, 20990000, 60, 'ACTIVE', 4.3, 'https://cdn.tgdd.vn/Products/Images/42/240259/s16/iphone-14-blue-1-2-650x650.png'),
('iPhone 13 128GB', 'Value iPhone 13 option', 1, 12990000, 14990000, 150, 'ACTIVE', 4.2, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=85');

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
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('MacBook Pro 14 inch M5 16GB/512GB', 'Professional laptop with M5 chip', 2, 41490000, 41990000, 15, 'ACTIVE', 4.9, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697230830207'),
('MacBook Air 13 inch M5 16GB/512GB', 'Lightweight MacBook Air with M5', 2, 28490000, 29990000, 40, 'ACTIVE', 4.7, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697230830207'),
('MacBook Neo 13 inch A18 Pro', 'New MacBook Neo with A18 Pro', 2, 18490000, 18990000, 60, 'ACTIVE', 4.6, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=85');

-- Insert more products (Mac category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('MacBook Pro 16 inch M5 32GB/1TB', 'High-end 16-inch MacBook Pro', 2, 62990000, 65990000, 12, 'ACTIVE', 4.9, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697230830207'),
('MacBook Air 15 inch M5 16GB/512GB', 'Large screen MacBook Air', 2, 33490000, 34990000, 25, 'ACTIVE', 4.7, 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=85'),
('iMac 24 inch M4 8GB/256GB', 'All-in-one iMac with M4 chip', 2, 31990000, 33990000, 18, 'ACTIVE', 4.6, 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=85'),
('Mac mini M4 16GB/512GB', 'Compact Mac mini with M4', 2, 18990000, 20990000, 45, 'ACTIVE', 4.5, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=85'),
('Mac Studio M5 Max 32GB/1TB', 'Powerful Mac Studio workstation', 2, 79990000, 83990000, 8, 'ACTIVE', 4.8, 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=85');

-- Insert sample products (iPad category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('iPad Pro M5 11 inch WiFi 256GB', 'High-end iPad Pro with M5', 3, 28190000, 29990000, 35, 'ACTIVE', 4.8, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-select-wifi-starlight-202109?wid=940&hei=1112&fmt=png&qlt=90&.v=1631157687000'),
('iPad Air M4 11 inch WiFi 128GB', 'Mid-range iPad Air M4', 3, 16390000, 16690000, 50, 'ACTIVE', 4.7, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-select-wifi-starlight-202109?wid=940&hei=1112&fmt=png&qlt=90&.v=1631157687000'),
('iPad mini 7 WiFi 128GB', 'Compact iPad mini 7', 3, 13290000, 13790000, 45, 'ACTIVE', 4.6, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-select-wifi-starlight-202109?wid=940&hei=1112&fmt=png&qlt=90&.v=1631157687000');

-- Insert more products (iPad category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('iPad Pro M5 13 inch WiFi 512GB', 'Larger iPad Pro with M5', 3, 37990000, 39990000, 22, 'ACTIVE', 4.8, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-select-wifi-starlight-202109?wid=940&hei=1112&fmt=png&qlt=90&.v=1631157687000'),
('iPad Air M4 13 inch WiFi 256GB', 'Bigger iPad Air display', 3, 22990000, 23990000, 30, 'ACTIVE', 4.7, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85'),
('iPad 11 WiFi 128GB', 'Everyday iPad 11th gen', 3, 10990000, 11990000, 80, 'ACTIVE', 4.4, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85'),
('iPad mini 7 Cellular 256GB', 'iPad mini with cellular', 3, 16990000, 17990000, 20, 'ACTIVE', 4.5, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-select-wifi-starlight-202109?wid=940&hei=1112&fmt=png&qlt=90&.v=1631157687000'),
('iPad Pro M4 11 inch WiFi 128GB', 'Powerful iPad Pro M4', 3, 25990000, 27990000, 26, 'ACTIVE', 4.7, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85');

-- Insert sample products (Apple Watch category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('Apple Watch Series 11 GPS 42mm', 'Latest Apple Watch Series 11', 4, 11190000, 11490000, 70, 'ACTIVE', 4.7, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85'),
('Apple Watch Ultra 3 GPS + Cellular 49mm', 'Rugged Apple Watch Ultra', 4, 23490000, 23990000, 20, 'ACTIVE', 4.8, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=85'),
('Apple Watch SE 3 GPS 40mm', 'Budget Apple Watch SE', 4, 6790000, 6990000, 100, 'ACTIVE', 4.5, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85');

-- Insert more products (Apple Watch category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('Apple Watch Series 11 GPS 46mm', 'Larger Series 11 size', 4, 12390000, 12990000, 60, 'ACTIVE', 4.7, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85'),
('Apple Watch Series 10 GPS 45mm', 'Previous gen Series 10', 4, 9990000, 10990000, 50, 'ACTIVE', 4.6, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85'),
('Apple Watch SE 3 GPS 44mm', 'SE with bigger screen', 4, 7390000, 7690000, 85, 'ACTIVE', 4.4, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=85'),
('Apple Watch Ultra 2 GPS + Cellular 49mm', 'Ultra 2 rugged edition', 4, 21990000, 22990000, 18, 'ACTIVE', 4.7, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=85'),
('Apple Watch Series 9 GPS 41mm', 'Series 9 compact size', 4, 8990000, 9990000, 75, 'ACTIVE', 4.5, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85');

-- Insert sample products (Tai nghe, Loa category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('AirPods Pro 3', 'Wireless earbuds with noise cancellation', 5, 6590000, 6790000, 150, 'ACTIVE', 4.7, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MQD83?wid=2000&hei=2000&fmt=jpeg&qlt=90&.v=1630511244000'),
('Apple AirPods 4', 'Budget-friendly AirPods', 5, 3490000, 3790000, 200, 'ACTIVE', 4.6, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MV7N2?wid=2000&hei=2000&fmt=jpeg&qlt=90&.v=1551489688005'),
('JBL Charge 5', 'Portable bluetooth speaker', 5, 3490000, 3915000, 80, 'ACTIVE', 4.5, 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800&q=85');

-- Insert more products (Tai nghe, Loa category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('AirPods Max 2', 'Over-ear headphones with ANC', 5, 12990000, 13990000, 45, 'ACTIVE', 4.7, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85'),
('Beats Studio Pro', 'Beats over-ear headphones', 5, 7990000, 8990000, 70, 'ACTIVE', 4.5, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85'),
('Sony WH-1000XM6', 'Flagship noise cancelling headphones', 5, 9490000, 10490000, 55, 'ACTIVE', 4.8, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85'),
('HomePod mini', 'Compact smart speaker', 5, 2490000, 2990000, 120, 'ACTIVE', 4.4, 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800&q=85'),
('Bose QuietComfort Ultra', 'Premium comfort headphones', 5, 10990000, 11990000, 40, 'ACTIVE', 4.6, 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=85');

-- Insert sample products (Phụ kiện category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('Apple Pencil Pro', 'Premium stylus for iPad', 6, 3290000, 3490000, 60, 'ACTIVE', 4.8, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85'),
('USB-C Adapter 20W', 'Fast charging adapter', 6, 540000, 800000, 500, 'ACTIVE', 4.6, 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=85'),
('AirTag', 'Item tracking device', 6, 790000, 950000, 300, 'ACTIVE', 4.7, 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MME73?wid=2000&hei=2000&fmt=jpeg&qlt=95&.v=1623026578000');

-- Insert more products (Phụ kiện category)
INSERT INTO products (name, description, category_id, base_price, original_price, stock_quantity, status, rating, image_url) VALUES
('MagSafe Charger', 'Magnetic wireless charger', 6, 1190000, 1390000, 220, 'ACTIVE', 4.5, 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=85'),
('Smart Keyboard Folio', 'Keyboard for iPad', 6, 3990000, 4490000, 35, 'ACTIVE', 4.4, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85'),
('Apple Watch Sport Band', 'Comfortable watch band', 6, 1290000, 1490000, 200, 'ACTIVE', 4.3, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85'),
('Thunderbolt 4 Cable', 'High-speed data cable', 6, 1690000, 1990000, 120, 'ACTIVE', 4.6, 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=85'),
('USB-C to Lightning Cable', 'Charge and sync cable', 6, 590000, 790000, 500, 'ACTIVE', 4.4, 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=85');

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

-- Seed news (hero: rank 1, sidebar: 2–3, list: featured_rank NULL)
INSERT INTO news (title, image_url, published_at, featured_rank, external_url, content, article_key) VALUES
('Join the MIT Zone Group Demo: Experience New Technology on MacBook Neo, MacBook Air and iPad', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/tham-gia-group-demo-tai-topzone-trai-nghiem-cong-1639139666079229669.jpg', '2026-05-01', 1, NULL, NULL, NULL),
('Latest Skibidi Tower Defense Codes for May 2026, Updated Continuously', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1592318/sim-chua-xac-thuc-2639116804564569672.jpg', '2026-05-10', 2, NULL, NULL, NULL),
('Latest Hunt Giant Fish Codes for May 2026 and How to Redeem Them', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1593308/code-cach-nhap-code-hunt-giant-fish-thumb639138523544464487.jpg', '2026-05-09', 3, NULL, NULL, NULL),
('Apple Releases iOS 26.5 Beta 2: Apple Maps and Cross-Platform Message Security Take Center Stage', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1592392/ios-26-5-beta-2-2639117603852536327.jpg', '2026-04-14', NULL, NULL, NULL, NULL),
('Final 48-Hour Countdown: Millions of SIM Cards Without Biometric Verification Will Be Deactivated from April 15', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1592318/sim-chua-xac-thuc-2639116804564569672.jpg', '2026-04-13', NULL, NULL, NULL, NULL),
('Understanding iPhone: highlights, iOS, product lines (2015–2026), and buying tips', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1591734/so-sanh-iphone-17e-va-iphone-16-2639108107946456059.jpg', '2026-04-12', NULL, NULL, NULL, 'iphone_buying_guide'),
('Warning: Dangerous AI-Powered Phone Number Spoofing Techniques You Should Know About', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/News/Thumb/1592052/gia-so-dien-thoai-6639114246937221697.jpg', '2026-04-09', NULL, NULL, NULL, NULL),
('Apple Releases Emergency iOS 26.4.1 Update: iCloud Fixes, Better Multitasking Stability and Key Details', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1592034/ios-26-4-1-2639113271463408971.jpg', '2026-04-09', NULL, NULL, NULL, NULL),
('Goodbye to Old Email Accounts: Google Allows Gmail Name Changes After 20 Years While Keeping All Data Safe', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1591951/doi-ten-gmail-2639112534079782009.jpg', '2026-04-08', NULL, NULL, NULL, NULL),
('MIT Zone Tips: How to Pick the Right Storage for Your Next iPhone', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1592392/ios-26-5-beta-2-2639117603852536327.jpg', '2026-04-07', NULL, NULL, NULL, NULL),
('AirPods Pro 3 vs AirPods 4: Which Fits Your Daily Commute?', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1592034/ios-26-4-1-2639113271463408971.jpg', '2026-04-06', NULL, NULL, NULL, NULL),
('MacBook Air M5: Battery Life in Real-World Workloads', 'https://cdnv2.tgdd.vn/mwg-static/topzone/News/Thumb/1591734/so-sanh-iphone-17e-va-iphone-16-2639108107946456059.jpg', '2026-04-05', NULL, NULL, NULL, NULL);

-- Display tables created
SELECT 'Database setup complete!' as status;
SELECT COUNT(*) as user_count FROM users;
SELECT COUNT(*) as product_count FROM products;
SELECT COUNT(*) as category_count FROM categories;

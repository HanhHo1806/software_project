-- Run against existing `mit_zone` DB when you already have products but no images.
-- 1) Ensure column exists (Spring JPA ddl-auto=update adds it on boot, or run):
--    ALTER TABLE products ADD COLUMN image_url VARCHAR(1024) NULL;
-- 2) Then run this file:
--    mysql -u root -p mit_zone < database-seed-product-images-only.sql

USE mit_zone;

UPDATE products SET image_url = 'https://cdn.tgdd.vn/Products/Images/42/342679/s16/iphone-17-pro-max-cam-thumb-650x650.png' WHERE id = 1;
UPDATE products SET image_url = 'https://cdn.tgdd.vn/Products/Images/42/342679/s16/iphone-17-pro-max-cam-thumb-650x650.png' WHERE id = 2;
UPDATE products SET image_url = 'https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg' WHERE id = 3;
UPDATE products SET image_url = 'https://cdn.tgdd.vn/Products/Images/42/329149/iphone-16-pro-max-sa-mac-thumb-1-600x600.jpg' WHERE id = 4;
UPDATE products SET image_url = 'https://cdn.tgdd.vn/Products/Images/42/240259/s16/iphone-14-blue-1-2-650x650.png' WHERE id = 5;
UPDATE products SET image_url = 'https://cdn.tgdd.vn/Products/Images/42/240259/s16/iphone-14-blue-1-2-650x650.png' WHERE id = 6;
UPDATE products SET image_url = 'https://cdn.tgdd.vn/Products/Images/42/240259/s16/iphone-14-blue-1-2-650x650.png' WHERE id = 7;
UPDATE products SET image_url = 'https://cdn.tgdd.vn/Products/Images/42/240259/s16/iphone-14-blue-1-2-650x650.png' WHERE id = 8;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=85' WHERE id = 9;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697230830207' WHERE id = 10;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697230830207' WHERE id = 11;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=85' WHERE id = 12;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697230830207' WHERE id = 13;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=85' WHERE id = 14;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=85' WHERE id = 15;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=85' WHERE id = 16;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=85' WHERE id = 17;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-select-wifi-starlight-202109?wid=940&hei=1112&fmt=png&qlt=90&.v=1631157687000' WHERE id = 18;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-select-wifi-starlight-202109?wid=940&hei=1112&fmt=png&qlt=90&.v=1631157687000' WHERE id = 19;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-select-wifi-starlight-202109?wid=940&hei=1112&fmt=png&qlt=90&.v=1631157687000' WHERE id = 20;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-select-wifi-starlight-202109?wid=940&hei=1112&fmt=png&qlt=90&.v=1631157687000' WHERE id = 21;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85' WHERE id = 22;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85' WHERE id = 23;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-mini-select-wifi-starlight-202109?wid=940&hei=1112&fmt=png&qlt=90&.v=1631157687000' WHERE id = 24;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85' WHERE id = 25;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85' WHERE id = 26;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=85' WHERE id = 27;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85' WHERE id = 28;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85' WHERE id = 29;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85' WHERE id = 30;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=85' WHERE id = 31;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=85' WHERE id = 32;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85' WHERE id = 33;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MQD83?wid=2000&hei=2000&fmt=jpeg&qlt=90&.v=1630511244000' WHERE id = 34;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MV7N2?wid=2000&hei=2000&fmt=jpeg&qlt=90&.v=1551489688005' WHERE id = 35;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800&q=85' WHERE id = 36;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85' WHERE id = 37;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85' WHERE id = 38;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800&q=85' WHERE id = 39;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85' WHERE id = 40;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=85' WHERE id = 41;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85' WHERE id = 42;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=85' WHERE id = 43;
UPDATE products SET image_url = 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MME73?wid=2000&hei=2000&fmt=jpeg&qlt=95&.v=1623026578000' WHERE id = 44;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=85' WHERE id = 45;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85' WHERE id = 46;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85' WHERE id = 47;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=85' WHERE id = 48;
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=85' WHERE id = 49;

SELECT 'Product image_url updates applied (ids 1–49).' AS status;

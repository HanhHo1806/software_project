import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, fetchProductsByCategory } from "../../../store/productsSlice";
import client from "../../../api/client";
import { addToGuestCart } from "../../../lib/guestCart";

const ProductListGrid = ({ categoryId = null, title = "Products" }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const { token } = useSelector((state) => state.auth);
  const [displayCount, setDisplayCount] = useState(12);

  useEffect(() => {
    if (categoryId) {
      dispatch(fetchProductsByCategory({ categoryId, page: 0, size: 500 }));
    } else {
      dispatch(fetchProducts({ page: 0, size: 500 }));
    }
  }, [dispatch, categoryId]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };

  const getDiscount = (basePrice, originalPrice) => {
    if (!originalPrice || originalPrice <= basePrice) return 0;
    return Math.round(((originalPrice - basePrice) / originalPrice) * 100);
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  async function handleAddToCart(e, product) {
    e.stopPropagation();
    const variants = product.variants || [];
    if (variants.length > 0) {
      navigate(`/product/${product.id}`);
      return;
    }
    const unit = Number(product.basePrice || 0);
    if (!token) {
      addToGuestCart({
        productId: product.id,
        productVariantId: null,
        quantity: 1,
        priceAtAdd: unit,
        productName: product.name,
        productImageUrl: product.imageUrl,
        productOriginalPrice: product.originalPrice,
        variantLabel: null,
      });
      window.alert("Added to your bag. You can sign in when you are ready to checkout.");
      return;
    }
    try {
      await client.post("/cart/add", {
        productId: product.id,
        quantity: 1,
      });
      window.alert("Added to cart");
    } catch (err) {
      window.alert(err.response?.data?.message || "Could not add to cart");
    }
  }

  if (loading && products.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-white text-lg">Loading products...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-red-500 text-lg">Error loading products</div>
      </div>
    );
  }

  const visibleProducts = products.slice(0, displayCount);

  return (
    <div className="w-full">
      <div className="max-w-[1200px] mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-white mb-8">{title}</h2>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {visibleProducts.map((product) => {
            const discount = getDiscount(product.basePrice, product.originalPrice);

            return (
              <div
                key={product.id}
                onClick={() => handleProductClick(product.id)}
                className="product-card group cursor-pointer"
              >
                <div className="relative bg-[#1a1a1a] rounded-lg overflow-hidden hover:bg-[#222] transition-all duration-300">
                  {/* Image Placeholder */}
                  <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt=""
                        className="absolute inset-0 h-full w-full object-contain p-4"
                        loading="lazy"
                      />
                    ) : (
                      <i className="fa-solid fa-image text-4xl text-gray-600"></i>
                    )}

                    {/* Discount Badge */}
                    {discount > 0 && (
                      <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 rounded font-bold text-sm">
                        -{discount}%
                      </div>
                    )}

                    {/* Rating Badge */}
                    <div className="absolute top-3 left-3 bg-black/70 text-yellow-400 px-2 py-1 rounded flex items-center gap-1 text-xs">
                      <i className="fa-solid fa-star"></i>
                      {product.rating?.toFixed(1) || "0"}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-3">
                    <h3 className="text-white font-semibold text-sm line-clamp-2 mb-2 group-hover:text-yellow-400 transition">
                      {product.name}
                    </h3>

                    <p className="text-white/50 text-xs line-clamp-2 mb-3">
                      {product.description}
                    </p>

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="text-lg font-bold text-white">
                        {formatPrice(product.basePrice)}đ
                      </div>
                      {product.originalPrice > product.basePrice && (
                        <div className="text-sm text-white/40 line-through">
                          {formatPrice(product.originalPrice)}đ
                        </div>
                      )}
                    </div>

                    {/* Stock Status */}
                    <div className="text-xs mb-3">
                      {product.stockQuantity > 0 ? (
                        <span className="text-green-500">In Stock</span>
                      ) : (
                        <span className="text-red-500">Out of Stock</span>
                      )}
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={(e) => {
                        handleAddToCart(e, product);
                      }}
                      className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-3 rounded text-sm transition-colors duration-300"
                    >
                      <i className="fa-solid fa-bag-shopping mr-1"></i>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Show More Button */}
        {displayCount < products.length && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setDisplayCount(displayCount + 12)}
              className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-3 rounded font-semibold transition-all duration-300"
            >
              Show More Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListGrid;

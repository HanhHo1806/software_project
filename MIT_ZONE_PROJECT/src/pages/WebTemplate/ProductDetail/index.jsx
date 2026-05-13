import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById, clearSelectedProduct } from "../../../store/productsSlice";

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedProduct, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(productId));
    }
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [productId, dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#101010]">
        <div className="text-white text-xl">Loading product...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#101010]">
        <div className="text-white text-xl">Error loading product</div>
      </div>
    );
  }

  if (!selectedProduct) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#101010]">
        <div className="text-white text-xl">Product not found</div>
      </div>
    );
  }

  const {
    id,
    name,
    description,
    basePrice,
    originalPrice,
    stockQuantity,
    rating,
    categoryName,
    variants = [],
  } = selectedProduct;

  const discount = originalPrice
    ? Math.round(((originalPrice - basePrice) / originalPrice) * 100)
    : 0;

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-[#101010] pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="text-white/60 hover:text-white mb-6 flex items-center gap-2"
        >
          <i className="fa-solid fa-arrow-left"></i>
          Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-[#1a1a1a] rounded-lg p-8 min-h-[400px]">
            <div className="text-center">
              <i className="fa-solid fa-image text-5xl text-white/30 mb-4"></i>
              <p className="text-white/50">Product Image</p>
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            {/* Category */}
            {categoryName && (
              <div className="text-yellow-400 text-sm font-medium mb-2">
                {categoryName}
              </div>
            )}

            {/* Title */}
            <h1 className="text-4xl font-bold text-white mb-3">{name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className={`fa-${i < Math.floor(rating || 0) ? "solid" : "regular"
                      } fa-star text-lg`}
                  ></i>
                ))}
              </div>
              <span className="text-white/60">({rating?.toFixed(1)} stars)</span>
            </div>

            {/* Pricing */}
            <div className="flex items-center gap-3 mb-6">
              <div className="text-3xl font-bold text-white">
                {formatPrice(basePrice)}
              </div>
              {originalPrice > basePrice && (
                <>
                  <div className="text-lg text-white/50 line-through">
                    {formatPrice(originalPrice)}
                  </div>
                  <div className="text-lg font-bold text-red-500">
                    -{discount}%
                  </div>
                </>
              )}
            </div>

            {/* Description */}
            <div className="text-white/70 mb-6 leading-relaxed">
              {description}
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              <p className="text-white/60 mb-2">Availability:</p>
              <p
                className={`text-lg font-medium ${
                  stockQuantity > 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {stockQuantity > 0 ? `In Stock (${stockQuantity} available)` : "Out of Stock"}
              </p>
            </div>

            {/* Variants */}
            {variants && variants.length > 0 && (
              <div className="mb-6">
                <p className="text-white/60 mb-3">Available Variants:</p>
                <div className="grid grid-cols-2 gap-2">
                  {variants.map((variant) => (
                    <div
                      key={variant.id}
                      className="border border-white/20 rounded px-4 py-2 text-white/70 hover:bg-white/5 cursor-pointer transition"
                    >
                      <p className="text-sm">
                        {variant.variantName}
                        {variant.variantValue ? `: ${variant.variantValue}` : ""}
                      </p>
                      <p className="text-xs text-white/40 mt-1">{variant.sku}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <button
              disabled={stockQuantity === 0}
              className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-600 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300"
            >
              <i className="fa-solid fa-bag-shopping mr-2"></i>
              Add to Cart
            </button>
          </div>
        </div>

        {/* Related Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#1a1a1a] rounded-lg p-6">
            <i className="fa-solid fa-truck text-2xl text-yellow-400 mb-3"></i>
            <h3 className="text-white font-bold mb-2">Free Shipping</h3>
            <p className="text-white/60 text-sm">On orders over 1,000,000đ</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-6">
            <i className="fa-solid fa-shield text-2xl text-yellow-400 mb-3"></i>
            <h3 className="text-white font-bold mb-2">Secure Warranty</h3>
            <p className="text-white/60 text-sm">12 months official warranty</p>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-6">
            <i className="fa-solid fa-arrow-rotate-left text-2xl text-yellow-400 mb-3"></i>
            <h3 className="text-white font-bold mb-2">Easy Returns</h3>
            <p className="text-white/60 text-sm">30-day return policy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

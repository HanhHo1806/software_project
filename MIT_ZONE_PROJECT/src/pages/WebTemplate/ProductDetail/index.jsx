import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById, clearSelectedProduct } from "../../../store/productsSlice";
import client from "../../../api/client";
import { addToGuestCart } from "../../../lib/guestCart";

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedProduct, loading, error } = useSelector(
    (state) => state.products
  );
  const { token } = useSelector((state) => state.auth);

  const [selectedVariantId, setSelectedVariantId] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [addMessage, setAddMessage] = useState(null);

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(productId));
    }
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [productId, dispatch]);

  useEffect(() => {
    setSelectedVariantId(null);
    setQuantity(1);
    setAddMessage(null);
  }, [productId, selectedProduct?.id]);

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
    imageUrl,
    variants = [],
  } = selectedProduct;

  const selectedVariant = variants.find((v) => v.id === selectedVariantId);
  const maxOrderQty =
    variants.length > 0
      ? selectedVariantId
        ? Number(selectedVariant?.stockQuantity ?? 0)
        : 0
      : Number(stockQuantity ?? 0);

  const discount =
    !originalPrice || Number(originalPrice) <= Number(basePrice)
      ? 0
      : Math.round(
          ((Number(originalPrice) - Number(basePrice)) / Number(originalPrice)) * 100
        );

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  async function handleAddToCart() {
    setAddMessage(null);
    if (variants.length > 0 && !selectedVariantId) {
      setAddMessage("Please select a variant.");
      return;
    }
    if (quantity < 1) return;

    let unit = Number(basePrice);
    const v = variants.find((x) => x.id === selectedVariantId);
    if (v) unit += Number(v.priceAdjustment || 0);

    if (!token) {
      addToGuestCart({
        productId: id,
        productVariantId: selectedVariantId,
        quantity,
        priceAtAdd: unit,
        productName: name,
        productImageUrl: imageUrl,
        productOriginalPrice: originalPrice,
        variantLabel: v
          ? `${v.variantName || ""}${v.variantValue ? ": " + v.variantValue : ""}`.trim()
          : null,
      });
      setAddMessage("Added to your bag (saved on this device). Sign in to checkout.");
      return;
    }

    setAdding(true);
    try {
      await client.post("/cart/add", {
        productId: id,
        productVariantId: selectedVariantId || undefined,
        quantity,
      });
      setAddMessage("Added to cart. Open your bag to checkout.");
    } catch (e) {
      setAddMessage(e.response?.data?.message || "Could not add to cart");
    } finally {
      setAdding(false);
    }
  }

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
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={name || "Product"}
                className="max-h-[420px] w-full max-w-full object-contain"
                loading="lazy"
              />
            ) : (
              <div className="text-center">
                <i className="fa-solid fa-image text-5xl text-white/30 mb-4"></i>
                <p className="text-white/50">Product Image</p>
              </div>
            )}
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
              {variants.length > 0 && !selectedVariantId ? (
                <p className="text-lg font-medium text-yellow-400">Select a variant to see stock</p>
              ) : (
                <p
                  className={`text-lg font-medium ${
                    maxOrderQty > 0 ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {maxOrderQty > 0
                    ? `In Stock (${maxOrderQty} available)`
                    : "Out of Stock"}
                </p>
              )}
            </div>

            {/* Variants */}
            {variants && variants.length > 0 && (
              <div className="mb-6">
                <p className="text-white/60 mb-3">Available Variants:</p>
                <div className="grid grid-cols-2 gap-2">
                  {variants.map((variant) => (
                    <button
                      type="button"
                      key={variant.id}
                      onClick={() => {
                        setSelectedVariantId(variant.id);
                        setQuantity(1);
                      }}
                      className={`text-left border rounded px-4 py-2 transition ${
                        selectedVariantId === variant.id
                          ? "border-yellow-400 bg-yellow-400/10 text-white"
                          : "border-white/20 text-white/70 hover:bg-white/5"
                      }`}
                    >
                      <p className="text-sm">
                        {variant.variantName}
                        {variant.variantValue ? `: ${variant.variantValue}` : ""}
                      </p>
                      <p className="text-xs text-white/40 mt-1">{variant.sku}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-4 flex items-center gap-3">
              <span className="text-white/60 text-sm">Qty</span>
              <div className="flex items-center rounded-lg border border-white/20">
                <button
                  type="button"
                  className="px-3 py-2 text-white disabled:opacity-40"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span className="min-w-[2rem] text-center text-white">{quantity}</span>
                <button
                  type="button"
                  className="px-3 py-2 text-white disabled:opacity-40"
                  disabled={quantity >= maxOrderQty || maxOrderQty < 1}
                  onClick={() => setQuantity((q) => Math.min(maxOrderQty, q + 1))}
                >
                  +
                </button>
              </div>
            </div>

            {addMessage && (
              <p className="mb-3 text-sm text-yellow-300/90">{addMessage}</p>
            )}

            {/* Add to Cart Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={maxOrderQty === 0 || (Boolean(token) && adding)}
              className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-600 text-black font-bold py-3 px-6 rounded-lg transition-colors duration-300"
            >
              <i className="fa-solid fa-bag-shopping mr-2"></i>
              {token && adding ? "Adding…" : "Add to Cart"}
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

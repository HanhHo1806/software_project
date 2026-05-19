import React, { useEffect, useState, useCallback } from "react";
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

  // Flash sale
  const [flashSale, setFlashSale] = useState(null);

  useEffect(() => {
    if (!productId) return;
    client.get(`/flash-sales/product/${productId}`)
      .then((res) => {
        const d = res.data?.data;
        if (d?.discountPercentage) setFlashSale(d);
      })
      .catch(() => {});
  }, [productId]);

  // Reviews
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState(null);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const fetchReviews = useCallback(async (pid) => {
    setReviewsLoading(true);
    try {
      const res = await client.get(`/products/${pid}/reviews`, { params: { size: 20 } });
      setReviews(res.data?.data?.content ?? []);
    } catch {
      // non-critical
    } finally {
      setReviewsLoading(false);
    }
  }, []);

  async function handleReviewSubmit(e) {
    e.preventDefault();
    setReviewError(null);
    setReviewSuccess(false);
    setReviewSubmitting(true);
    try {
      await client.post("/reviews", {
        productId: Number(productId),
        rating: reviewForm.rating,
        comment: reviewForm.comment.trim() || null,
      });
      setReviewForm({ rating: 5, comment: "" });
      setReviewSuccess(true);
      await fetchReviews(productId);
    } catch (e) {
      setReviewError(e.response?.data?.message || "Could not submit review.");
    } finally {
      setReviewSubmitting(false);
    }
  }

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(productId));
      fetchReviews(productId);
    }
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [productId, dispatch, fetchReviews]);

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
            <div className="flex items-center gap-3 mb-6 flex-wrap">
              {flashSale?.discountPercentage ? (
                <>
                  <div className="text-3xl font-bold text-red-400">
                    {formatPrice(
                      Number(basePrice) * (1 - flashSale.discountPercentage / 100)
                    )}
                  </div>
                  <div className="text-lg text-white/50 line-through">
                    {formatPrice(basePrice)}
                  </div>
                  <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm font-bold text-red-400">
                    Flash Sale -{flashSale.discountPercentage}%
                  </span>
                </>
              ) : (
                <>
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

        {/* Reviews */}
        <div className="mt-16">
          <h2 className="text-xl font-bold text-white mb-6">Customer Reviews</h2>

          {/* Write a review (logged-in only) */}
          {token && (
            <div className="bg-[#1a1a1a] rounded-xl border border-white/10 p-6 mb-8">
              <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wide mb-4">
                Write a review
              </h3>
              <form onSubmit={handleReviewSubmit} className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-white/60 text-sm">Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm((f) => ({ ...f, rating: star }))}
                      className="text-2xl leading-none"
                    >
                      <i
                        className={`fa-${star <= reviewForm.rating ? "solid" : "regular"} fa-star ${
                          star <= reviewForm.rating ? "text-yellow-400" : "text-white/20"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={3}
                  placeholder="Share your experience (optional)"
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                  className="rounded-xl border border-white/10 bg-[#111] px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-yellow-400/50 resize-none"
                />
                {reviewError && <p className="text-xs text-red-400">{reviewError}</p>}
                {reviewSuccess && (
                  <p className="text-xs text-green-400">Review submitted. Thank you!</p>
                )}
                <button
                  type="submit"
                  disabled={reviewSubmitting}
                  className="self-start rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-bold text-black hover:bg-yellow-300 disabled:opacity-50"
                >
                  {reviewSubmitting ? "Submitting…" : "Submit review"}
                </button>
              </form>
            </div>
          )}

          {/* Review list */}
          {reviewsLoading ? (
            <p className="text-white/40 text-sm">Loading reviews…</p>
          ) : reviews.length === 0 ? (
            <p className="text-white/40 text-sm">No reviews yet. Be the first!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div
                  key={r.id}
                  className="bg-[#1a1a1a] rounded-xl border border-white/10 px-6 py-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <i
                          key={star}
                          className={`fa-${star <= r.rating ? "solid" : "regular"} fa-star text-sm ${
                            star <= r.rating ? "text-yellow-400" : "text-white/20"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-white/30">
                      {r.createdAt
                        ? new Date(r.createdAt).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : ""}
                    </span>
                  </div>
                  {r.userName && (
                    <p className="text-xs text-white/50 mb-1">{r.userName}</p>
                  )}
                  {r.comment && (
                    <p className="text-sm text-white/80 leading-relaxed">{r.comment}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import client from "../../../api/client";
import {
  getGuestCartLines,
  guestCartTotal,
  updateGuestLineQuantity,
  removeGuestLine,
} from "../../../lib/guestCart";

function buildGuestCartView() {
  const lines = getGuestCartLines();
  const total = guestCartTotal(lines);
  return {
    items: lines.map((l) => ({
      id: l.id,
      productId: l.productId,
      productName: l.productName,
      quantity: l.quantity,
      priceAtAdd: l.priceAtAdd,
      productImageUrl: l.productImageUrl,
      variantLabel: l.variantLabel,
      productOriginalPrice: l.productOriginalPrice,
    })),
    totalAmount: total,
  };
}

export default function Cart() {
  const navigate = useNavigate();
  const { token, user } = useSelector((s) => s.auth);

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [removingId, setRemovingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Ho Chi Minh City");
  const [ward, setWard] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [note, setNote] = useState("");
  const [agree, setAgree] = useState(false);
  const [checkoutError, setCheckoutError] = useState(null);

  const loadServerCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await client.get("/cart");
      setCart(res.data?.data ?? null);
    } catch (e) {
      setError(e.response?.data?.message || "Could not load cart");
      setCart(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshCart = useCallback(() => {
    if (token) {
      loadServerCart();
    } else {
      setLoading(false);
      setError(null);
      setCart(buildGuestCartView());
    }
  }, [token, loadServerCart]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  useEffect(() => {
    const onGuestCart = () => {
      if (!token) setCart(buildGuestCartView());
    };
    window.addEventListener("mitzone:guestCart", onGuestCart);
    return () => window.removeEventListener("mitzone:guestCart", onGuestCart);
  }, [token]);

  useEffect(() => {
    if (user?.fullName) setFullName((prev) => prev || user.fullName);
  }, [user]);

  const formatPrice = (n) =>
    new Intl.NumberFormat("vi-VN").format(Math.floor(Number(n || 0)));

  const lineTotal = (item) => Number(item.priceAtAdd || 0) * Number(item.quantity || 0);

  async function updateQty(itemId, nextQty) {
    if (nextQty < 1) return;
    setActionError(null);
    if (!token) {
      updateGuestLineQuantity(itemId, nextQty);
      setCart(buildGuestCartView());
      return;
    }
    try {
      const res = await client.put(`/cart/items/${itemId}`, null, {
        params: { quantity: nextQty },
      });
      setCart(res.data?.data);
    } catch (e) {
      setActionError(e.response?.data?.message || "Could not update quantity");
    }
  }

  async function removeItem(itemId) {
    setActionError(null);
    setRemovingId(itemId);

    if (!token) {
      removeGuestLine(itemId);
      setCart(buildGuestCartView());
      setRemovingId(null);
      return;
    }

    try {
      const res = await client.delete(`/cart/items/${itemId}`);
      setCart(res.data?.data);
    } catch (e) {
      const errorMsg = e.response?.data?.message || "Could not remove item";
      setActionError(errorMsg);
    } finally {
      setRemovingId(null);
    }
  }

  async function handleCheckout(e) {
    e.preventDefault();
    setCheckoutError(null);
    if (!token) return;
    if (!agree) {
      setCheckoutError("Please agree to the data processing policy to place your order.");
      return;
    }
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 9) {
      setCheckoutError("Enter a valid phone number (at least 9 digits).");
      return;
    }
    if (!addressLine.trim() || !ward.trim()) {
      setCheckoutError("Please enter ward and street address.");
      return;
    }
    const parts = [fullName.trim(), addressLine.trim(), ward.trim(), city.trim()];
    if (note.trim()) parts.push(`Note: ${note.trim()}`);
    const shippingAddress = parts.filter(Boolean).join(", ");

    setSubmitting(true);
    try {
      const res = await client.post("/orders", {
        shippingAddress,
        phoneNumber: phoneDigits,
      });
      setPlacedOrder(res.data?.data);
      await loadServerCart();
    } catch (e) {
      setCheckoutError(e.response?.data?.message || "Order could not be placed");
    } finally {
      setSubmitting(false);
    }
  }

  if (placedOrder) {
    return (
      <div className="min-h-screen bg-[#eeeeee] pt-8 pb-16 px-4">
        <div className="mx-auto max-w-lg rounded-xl bg-white p-8 shadow">
          <h1 className="text-xl font-semibold text-[#222] mb-2">Order placed</h1>
          <p className="text-[#555] text-sm mb-4">
            Thank you! Your order{" "}
            <strong className="text-[#0875dc]">{placedOrder.orderNumber}</strong> has been received.
          </p>
          <p className="text-[#333] mb-6">
            Total:{" "}
            <strong className="text-[#ff0000]">{formatPrice(placedOrder.totalAmount)}₫</strong>
          </p>
          <Link
            to="/orders"
            className="block w-full rounded-xl bg-[#0875dc] py-3 text-center font-bold text-white no-underline mb-3"
          >
            View my orders
          </Link>
          <button
            type="button"
            onClick={() => {
              setPlacedOrder(null);
              navigate("/");
            }}
            className="w-full rounded-xl border border-[#ddd] bg-white py-3 font-bold text-[#333]"
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }

  const items = cart?.items || [];
  const total = cart?.totalAmount ?? 0;
  const itemCount = items.reduce((s, i) => s + Number(i.quantity || 0), 0);

  return (
    <div className="min-h-screen bg-[#eeeeee] text-[#333] font-['Helvetica_Neue',Helvetica,Arial,sans-serif] antialiased">
      <main className="w-full min-h-screen bg-[#eeeeee] pt-5 pb-[60px] max-md:p-0">
        <div className="w-full max-w-[620px] mx-auto mb-[14px] grid grid-cols-[1fr_auto_1fr] items-center max-md:max-w-full max-md:mb-0 max-md:px-4 max-md:py-[14px]">
          <Link
            to="/"
            className="justify-self-start inline-flex items-center gap-1.5 text-[#333] text-[14px] no-underline"
          >
            <i className="fa-solid fa-chevron-left text-[11px]"></i>
            Back to home
          </Link>
          <h1 className="justify-self-center text-[#333] text-[15px] font-medium">Your cart</h1>
          <div />
        </div>

        {!token && (
          <div className="max-w-[620px] mx-auto mb-3 px-[30px] max-md:px-4">
            <p className="rounded-lg bg-[#fff8e6] border border-[#f5d78e] px-3 py-2 text-[13px] text-[#5c4a00]">
              You are browsing as a guest. Your bag is saved on this device.{" "}
              <strong>Sign in or create an account</strong> when you are ready to place an order.
            </p>
          </div>
        )}

        <div className="w-full max-w-[620px] mx-auto bg-white rounded-xl overflow-hidden shadow-[0_16px_45px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.03)] max-md:max-w-full max-md:rounded-none max-md:shadow-none">
          <section className="w-full bg-white px-[30px] pt-[22px] pb-[18px] border-b-4 border-[#eeeeee] max-md:px-4 max-md:py-[18px]">
            {loading && token && <p className="text-center text-[#666] py-8">Loading cart…</p>}
            {error && token && !loading && (
              <p className="text-center text-red-600 py-8">{error}</p>
            )}

            {/* Inline action error (qty / remove failures) */}
            {actionError && (
              <div className="mb-3 flex items-center justify-between rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-[13px] text-red-700">
                <span>{actionError}</span>
                <button
                  type="button"
                  onClick={() => setActionError(null)}
                  className="ml-3 text-red-400 hover:text-red-600"
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>
            )}

            {!loading && items.length === 0 && (
              <div className="py-10 text-center">
                <p className="text-[#666] mb-4">Your cart is empty.</p>
                <Link to="/" className="text-[#0875dc] font-medium no-underline">
                  Browse products
                </Link>
              </div>
            )}

            {!loading &&
              items.length > 0 &&
              items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[76px_1fr_105px] gap-[18px] items-start pb-5 mb-5 border-b border-[#eeeeee] last:mb-0 max-md:grid-cols-[72px_1fr]"
                >
                  <div className="text-center">
                    <div className="w-[72px] h-[88px] mx-auto mb-1.5 flex items-center justify-center bg-[#f8f8f8] rounded">
                      {item.productImageUrl ? (
                        <img
                          className="block max-w-[72px] max-h-[88px] object-contain"
                          src={item.productImageUrl}
                          alt=""
                        />
                      ) : (
                        <i className="fa-solid fa-image text-[#ccc]" />
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      disabled={removingId === item.id}
                      className="mt-1 flex items-center justify-center gap-1 h-6.5 px-2 rounded-md border border-red-200 bg-red-50 text-red-500 text-[12px] font-medium cursor-pointer hover:bg-red-100 disabled:opacity-40"
                    >
                      {removingId === item.id
                        ? <i className="fa-solid fa-spinner fa-spin text-[10px]" />
                        : <i className="fa-solid fa-trash text-[10px]" />}
                      <span>Remove</span>
                    </button>
                  </div>

                  <div>
                    <h2 className="mb-1 text-[#222] text-[16px] font-medium">{item.productName}</h2>
                    {item.variantLabel && (
                      <p className="text-[13px] text-[#666] mb-2">{item.variantLabel}</p>
                    )}
                    <div className="mt-2 inline-flex items-center rounded border border-[#dddddd]">
                      <button
                        type="button"
                        className="w-7 h-8 text-[#666] bg-white cursor-pointer border-none"
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span className="w-8 h-8 flex items-center justify-center text-[14px] border-x border-[#dddddd]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="w-7 h-8 text-[#666] bg-white cursor-pointer border-none"
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right max-md:col-span-full max-md:text-left">
                    <strong className="block text-[#222] text-[16px] font-extrabold">
                      {formatPrice(lineTotal(item))}đ
                    </strong>
                  </div>
                </div>
              ))}

            {!loading && items.length > 0 && (
              <div className="pt-2 flex items-center justify-between text-[#333] text-[15px]">
                <strong>Subtotal ({itemCount} items):</strong>
                <strong>{formatPrice(total)}đ</strong>
              </div>
            )}
          </section>

          {items.length > 0 && !token && (
            <section className="w-full bg-white px-[30px] py-8 text-center max-md:px-4">
              <p className="text-[#555] text-sm mb-4">
                Ready to checkout? Sign in or register — we will move your bag to your account.
              </p>
              <Link
                to="/login"
                state={{ from: { pathname: "/cart" } }}
                className="inline-block rounded-xl bg-[#0875dc] px-8 py-3 text-white font-bold no-underline"
              >
                Sign in or create account
              </Link>
            </section>
          )}

          {items.length > 0 && token && (
            <>
              <section className="w-full bg-white px-[30px] py-[22px] border-b-4 border-[#eeeeee] max-md:px-4 max-md:py-[18px]">
                <h3 className="mb-[14px] text-[#333] text-[16px] font-bold">Customer information</h3>
                <div className="grid grid-cols-2 gap-[14px] max-md:grid-cols-1">
                  <input
                    className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none"
                    type="text"
                    placeholder="Full name (optional)"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <input
                    className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none"
                    type="tel"
                    placeholder="Phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </section>

              <section className="w-full bg-white px-[30px] py-[22px] border-b-4 border-[#eeeeee] max-md:px-4 max-md:py-[18px]">
                <h3 className="mb-[14px] text-[#333] text-[16px] font-bold">Delivery address</h3>
                <div className="grid grid-cols-2 gap-[14px] max-md:grid-cols-1 mb-3">
                  <input
                    className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City / Province"
                  />
                  <input
                    className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none"
                    value={ward}
                    onChange={(e) => setWard(e.target.value)}
                    placeholder="Ward / Commune"
                  />
                </div>
                <input
                  className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none mb-3"
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="House number, street"
                />
                <input
                  className="w-full h-12 px-[14px] rounded-xl border border-[#dddddd] bg-white text-[#333] text-[14px] outline-none"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Order note (optional)"
                />
              </section>

              <section className="w-full bg-white px-[30px] py-[22px] max-md:px-4 max-md:py-[18px]">
                <div className="min-h-[42px] flex items-center justify-between border-b border-[#eeeeee] text-[#333] text-[14px] font-bold mb-3">
                  <span>Total:</span>
                  <strong className="text-[#ff0000]">{formatPrice(total)}đ</strong>
                </div>

                <label className="my-3 flex items-start gap-2 text-[#333] text-[14px] leading-[1.45] cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                  />
                  <span>
                    I agree with the{" "}
                    <Link
                      to="/info/personal-data-policy"
                      className="text-[#1683ff] no-underline hover:underline"
                    >
                      personal data processing policy
                    </Link>{" "}
                    of MIT Zone.
                  </span>
                </label>

                {/* Inline checkout error */}
                {checkoutError && (
                  <div className="mb-3 flex items-center justify-between rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-[13px] text-red-700">
                    <span>{checkoutError}</span>
                    <button
                      type="button"
                      onClick={() => setCheckoutError(null)}
                      className="ml-3 text-red-400 hover:text-red-600"
                    >
                      <i className="fa-solid fa-xmark" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleCheckout}
                  className="w-full h-[52px] rounded-xl bg-[#0875dc] text-white text-[15px] font-extrabold transition hover:bg-[#006bd1] disabled:opacity-50"
                >
                  {submitting ? "Placing order…" : "Place order"}
                </button>
                <p className="mt-3 text-center text-[#333] text-[13px]">
                  Payment method can be arranged with our team after order confirmation.
                </p>
              </section>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

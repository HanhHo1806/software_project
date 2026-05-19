import { beforeEach, describe, expect, it } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse, http } from "msw";
import { renderWithApp } from "./test-utils.jsx";
import { server } from "./msw-server.js";

const apiSuccess = (data, message = "ok") => ({
  success: true,
  statusCode: 200,
  message,
  data,
});

const demoProduct = {
  id: 101,
  name: "MIT Zone Test Phone",
  basePrice: 25000000,
  originalPrice: 28000000,
  imageUrl: null,
};

describe("client checkout flow", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("logs in from cart and places an order successfully", async () => {
    const user = userEvent.setup();

    localStorage.setItem(
      "mitzone_guest_cart_v1",
      JSON.stringify([
        {
          id: "guest_line_1",
          productId: demoProduct.id,
          productVariantId: null,
          quantity: 1,
          priceAtAdd: demoProduct.basePrice,
          productName: demoProduct.name,
          productImageUrl: demoProduct.imageUrl,
          productOriginalPrice: demoProduct.originalPrice,
          variantLabel: null,
        },
      ])
    );

    let cartItems = [];
    let cartLineId = 1;

    const buildCart = () => ({
      items: cartItems,
      totalAmount: cartItems.reduce(
        (sum, item) => sum + Number(item.priceAtAdd || 0) * Number(item.quantity || 0),
        0
      ),
    });

    server.use(
      http.post("*/api/auth/login", async ({ request }) => {
        const body = await request.json();
        if (body?.email !== "customer@mitzone.com" || body?.password !== "customer123") {
          return HttpResponse.json({ message: "Invalid credentials" }, { status: 401 });
        }
        return HttpResponse.json(
          apiSuccess({
            accessToken: "demo-access-token",
            userId: 88,
            email: "customer@mitzone.com",
            fullName: "Demo Customer",
            role: "CUSTOMER",
          })
        );
      }),
      http.post("*/api/cart/add", async ({ request }) => {
        const body = await request.json();
        if (Number(body?.productId) !== demoProduct.id) {
          return HttpResponse.json({ message: "Unknown product" }, { status: 400 });
        }
        const quantity = Math.max(1, Number(body?.quantity || 1));
        const existing = cartItems.find(
          (item) =>
            Number(item.productId) === demoProduct.id &&
            (item.productVariantId ?? null) === (body?.productVariantId ?? null)
        );
        if (existing) {
          existing.quantity += quantity;
        } else {
          cartItems = [
            ...cartItems,
            {
              id: `line_${cartLineId++}`,
              productId: demoProduct.id,
              productVariantId: body?.productVariantId ?? null,
              productName: demoProduct.name,
              quantity,
              priceAtAdd: demoProduct.basePrice,
              productImageUrl: demoProduct.imageUrl,
              variantLabel: null,
              productOriginalPrice: demoProduct.originalPrice,
            },
          ];
        }
        return HttpResponse.json(apiSuccess(buildCart(), "Cart updated"));
      }),
      http.get("*/api/cart", () => HttpResponse.json(apiSuccess(buildCart(), "Cart loaded"))),
      http.post("*/api/orders", async ({ request }) => {
        const body = await request.json();
        if (!body?.shippingAddress || !body?.phoneNumber) {
          return HttpResponse.json({ message: "Missing shipping information" }, { status: 400 });
        }
        const snapshot = buildCart();
        const order = {
          orderNumber: "ORD-DEMO-001",
          totalAmount: snapshot.totalAmount,
        };
        cartItems = [];
        return HttpResponse.json(apiSuccess(order, "Order placed"));
      })
    );

    renderWithApp("/cart");

    await user.click(await screen.findByRole("link", { name: /sign in or create account/i }));

    const emailInput = document.querySelector('input[type="email"]');
    const passwordInput = document.querySelector('input[type="password"]');
    expect(emailInput).toBeTruthy();
    expect(passwordInput).toBeTruthy();

    await user.type(emailInput, "customer@mitzone.com");
    await user.type(passwordInput, "customer123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: /customer information/i })).toBeInTheDocument();
    });

    await user.type(screen.getByPlaceholderText(/phone number/i), "0901234567");
    await user.type(screen.getByPlaceholderText(/ward \/ commune/i), "Tan Dinh");
    await user.type(screen.getByPlaceholderText(/house number, street/i), "128 Tran Quang Khai");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /place order/i }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: /order placed/i })).toBeInTheDocument();
    });
    expect(screen.getByText(/ORD-DEMO-001/i)).toBeInTheDocument();
  });
});

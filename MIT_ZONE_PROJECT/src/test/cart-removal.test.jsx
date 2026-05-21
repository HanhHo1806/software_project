import { beforeEach, describe, expect, it } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithApp } from "./test-utils.jsx";

const demoProduct = {
  id: 101,
  name: "MIT Zone Test Phone",
  basePrice: 25000000,
  originalPrice: 28000000,
  imageUrl: null,
};

describe("Cart Removal Feature - Guest User", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("removes item from guest cart and updates UI", async () => {
    const user = userEvent.setup({ delay: null });

    // Setup guest cart with one item
    localStorage.setItem(
      "mitzone_guest_cart_v1",
      JSON.stringify([
        {
          id: "guest_line_1",
          productId: demoProduct.id,
          productVariantId: null,
          quantity: 2,
          priceAtAdd: demoProduct.basePrice,
          productName: demoProduct.name,
          productImageUrl: demoProduct.imageUrl,
          productOriginalPrice: demoProduct.originalPrice,
          variantLabel: null,
        },
      ])
    );

    renderWithApp("/cart");

    // Wait for cart heading to appear
    const cartHeading = await screen.findByText(/Your cart/i, {}, { timeout: 5000 });
    expect(cartHeading).toBeInTheDocument();

    // Verify item is displayed
    expect(screen.getByText(demoProduct.name)).toBeInTheDocument();

    // Find and click remove button
    const removeButton = screen.getByRole("button", { name: /Remove/i });
    expect(removeButton).toBeInTheDocument();
    expect(removeButton).not.toBeDisabled();

    await user.click(removeButton);

    // Wait for item to be removed from UI
    await waitFor(
      () => {
        expect(screen.queryByText(demoProduct.name)).not.toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    // Verify empty cart message
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();

    // Verify localStorage was updated
    const storedCart = JSON.parse(localStorage.getItem("mitzone_guest_cart_v1"));
    expect(storedCart).toEqual([]);
  });

  it("removes item from authenticated user's cart", async () => {
    const user = userEvent.setup();

    let cartItems = [
      {
        id: "line_1",
        productId: demoProduct.id,
        productVariantId: null,
        productName: demoProduct.name,
        quantity: 1,
        priceAtAdd: demoProduct.basePrice,
        productImageUrl: demoProduct.imageUrl,
        variantLabel: null,
        productOriginalPrice: demoProduct.originalPrice,
      },
    ];

    const buildCart = () => ({
      items: cartItems,
      totalAmount: cartItems.reduce(
        (sum, item) => sum + Number(item.priceAtAdd || 0) * Number(item.quantity || 0),
        0
      ),
    });

    server.use(
      http.get("*/api/cart", () => {
        return HttpResponse.json(apiSuccess(buildCart()));
      }),
      http.delete("*/api/cart/items/:itemId", async ({ params }) => {
        cartItems = cartItems.filter((item) => item.id !== params.itemId);
        return HttpResponse.json(apiSuccess(buildCart()));
      })
    );

    renderWithApp("/cart", {
      preloadedState: {
        auth: {
          token: "test-token",
          user: {
            id: 1,
            email: "test@example.com",
            fullName: "Test User",
            role: "CUSTOMER",
          },
        },
      },
    });

    // Wait for cart to load
    await waitFor(() => {
      expect(screen.getByText(/Your cart/i)).toBeInTheDocument();
    });

    // Verify item is displayed
    expect(screen.getByText(demoProduct.name)).toBeInTheDocument();

    // Find and click remove button
    const removeButtons = screen.getAllByRole("button", { name: /Remove/i });
    expect(removeButtons.length).toBeGreaterThan(0);

    await user.click(removeButtons[0]);

    // Wait for item to be removed
    await waitFor(() => {
      expect(screen.queryByText(demoProduct.name)).not.toBeInTheDocument();
    });

    // Verify empty cart message
    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
  });

  it("handles removal error gracefully", async () => {
    const user = userEvent.setup();

    let cartItems = [
      {
        id: "line_1",
        productId: demoProduct.id,
        productVariantId: null,
        productName: demoProduct.name,
        quantity: 1,
        priceAtAdd: demoProduct.basePrice,
        productImageUrl: demoProduct.imageUrl,
        variantLabel: null,
        productOriginalPrice: demoProduct.originalPrice,
      },
    ];

    const buildCart = () => ({
      items: cartItems,
      totalAmount: cartItems.reduce(
        (sum, item) => sum + Number(item.priceAtAdd || 0) * Number(item.quantity || 0),
        0
      ),
    });

    server.use(
      http.get("*/api/cart", () => {
        return HttpResponse.json(apiSuccess(buildCart()));
      }),
      http.delete("*/api/cart/items/:itemId", () => {
        return HttpResponse.json(
          { message: "Failed to remove item" },
          { status: 500 }
        );
      })
    );

    renderWithApp("/cart", {
      preloadedState: {
        auth: {
          token: "test-token",
          user: {
            id: 1,
            email: "test@example.com",
            fullName: "Test User",
            role: "CUSTOMER",
          },
        },
      },
    });

    // Wait for cart to load
    await waitFor(() => {
      expect(screen.getByText(/Your cart/i)).toBeInTheDocument();
    });

    // Verify item is displayed
    expect(screen.getByText(demoProduct.name)).toBeInTheDocument();

    // Find and click remove button
    const removeButtons = screen.getAllByRole("button", { name: /Remove/i });
    await user.click(removeButtons[0]);

    // Wait for error message
    await waitFor(() => {
      expect(screen.getByText(/Failed to remove item/i)).toBeInTheDocument();
    });

    // Item should still be in cart
    expect(screen.getByText(demoProduct.name)).toBeInTheDocument();
  });

  it("removes one of multiple items from guest cart", async () => {
    const user = userEvent.setup();

    const product2 = {
      id: 102,
      name: "Test iPad",
      basePrice: 15000000,
      originalPrice: 18000000,
    };

    // Setup guest cart with two items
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
        {
          id: "guest_line_2",
          productId: product2.id,
          productVariantId: null,
          quantity: 1,
          priceAtAdd: product2.basePrice,
          productName: product2.name,
          productImageUrl: null,
          productOriginalPrice: product2.originalPrice,
          variantLabel: null,
        },
      ])
    );

    renderWithApp("/cart");

    // Wait for cart to load
    await waitFor(() => {
      expect(screen.getByText(/Your cart/i)).toBeInTheDocument();
    });

    // Verify both items are displayed
    expect(screen.getByText(demoProduct.name)).toBeInTheDocument();
    expect(screen.getByText(product2.name)).toBeInTheDocument();

    // Find and click remove button for first item
    const removeButtons = screen.getAllByRole("button", { name: /Remove/i });
    await user.click(removeButtons[0]);

    // Wait for first item to be removed
    await waitFor(() => {
      expect(screen.queryByText(demoProduct.name)).not.toBeInTheDocument();
    });

    // Second item should still be there
    expect(screen.getByText(product2.name)).toBeInTheDocument();

    // Verify localStorage
    const storedCart = JSON.parse(localStorage.getItem("mitzone_guest_cart_v1"));
    expect(storedCart).toHaveLength(1);
    expect(storedCart[0].productId).toBe(product2.id);
  });
});

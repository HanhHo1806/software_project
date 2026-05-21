import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  addToGuestCart,
  getGuestCartLines,
  removeGuestLine,
  guestCartTotal,
} from "../lib/guestCart";

const STORAGE_KEY = "mitzone_guest_cart_v1";

describe("guestCart utility functions", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe("removeGuestLine", () => {
    it("removes a line item from the guest cart", () => {
      // Setup: Add two items to guest cart
      addToGuestCart({
        productId: 1,
        quantity: 1,
        priceAtAdd: 100,
        productName: "Product 1",
      });

      addToGuestCart({
        productId: 2,
        quantity: 1,
        priceAtAdd: 200,
        productName: "Product 2",
      });

      let lines = getGuestCartLines();
      expect(lines).toHaveLength(2);
      const lineToRemove = lines[0];
      const lineToKeep = lines[1];

      // Act: Remove the first item
      removeGuestLine(lineToRemove.id);

      // Assert: Only second item remains
      const remainingLines = getGuestCartLines();
      expect(remainingLines).toHaveLength(1);
      expect(remainingLines[0].id).toBe(lineToKeep.id);
      expect(remainingLines[0].productId).toBe(2);
    });

    it("removes the correct line when multiple items have the same product", () => {
      // Add same product twice (should merge into one line)
      addToGuestCart({
        productId: 1,
        quantity: 1,
        priceAtAdd: 100,
        productName: "Product 1",
      });

      addToGuestCart({
        productId: 1,
        quantity: 1,
        priceAtAdd: 100,
        productName: "Product 1",
      });

      let lines = getGuestCartLines();
      expect(lines).toHaveLength(1);
      expect(lines[0].quantity).toBe(2);

      const lineToRemove = lines[0];

      // Remove the line
      removeGuestLine(lineToRemove.id);

      // Assert: Cart is empty
      const remainingLines = getGuestCartLines();
      expect(remainingLines).toHaveLength(0);
    });

    it("does nothing when trying to remove a non-existent line", () => {
      addToGuestCart({
        productId: 1,
        quantity: 1,
        priceAtAdd: 100,
        productName: "Product 1",
      });

      let lines = getGuestCartLines();
      const lineToKeep = lines[0];

      // Try to remove a non-existent line
      removeGuestLine("non_existent_id_12345");

      // Assert: Original line still exists
      const remainingLines = getGuestCartLines();
      expect(remainingLines).toHaveLength(1);
      expect(remainingLines[0].id).toBe(lineToKeep.id);
    });

    it("correctly updates cart total after removal", () => {
      addToGuestCart({
        productId: 1,
        quantity: 2,
        priceAtAdd: 100,
        productName: "Product 1",
      });

      addToGuestCart({
        productId: 2,
        quantity: 1,
        priceAtAdd: 300,
        productName: "Product 2",
      });

      let lines = getGuestCartLines();
      const totalBefore = guestCartTotal(lines);
      expect(totalBefore).toBe(500); // (2 * 100) + 300

      // Remove the first item
      removeGuestLine(lines[0].id);

      const remainingLines = getGuestCartLines();
      const totalAfter = guestCartTotal(remainingLines);
      expect(totalAfter).toBe(300); // Only product 2 remains
    });

    it("fires the custom event when item is removed", () => {
      const eventListener = vi.fn();
      window.addEventListener("mitzone:guestCart", eventListener);

      addToGuestCart({
        productId: 1,
        quantity: 1,
        priceAtAdd: 100,
        productName: "Product 1",
      });

      const lines = getGuestCartLines();
      const lineToRemove = lines[0];

      // Clear previous calls from addToGuestCart
      eventListener.mockClear();

      // Remove the line
      removeGuestLine(lineToRemove.id);

      // Assert: Event was fired
      expect(eventListener).toHaveBeenCalledTimes(1);

      window.removeEventListener("mitzone:guestCart", eventListener);
    });
  });

  describe("getGuestCartLines", () => {
    it("returns an empty array when cart is empty", () => {
      const lines = getGuestCartLines();
      expect(lines).toEqual([]);
    });

    it("returns all line items from localStorage", () => {
      addToGuestCart({
        productId: 1,
        quantity: 1,
        priceAtAdd: 100,
        productName: "Product 1",
      });

      addToGuestCart({
        productId: 2,
        quantity: 2,
        priceAtAdd: 50,
        productName: "Product 2",
      });

      const lines = getGuestCartLines();
      expect(lines).toHaveLength(2);
      expect(lines[0].productId).toBe(1);
      expect(lines[1].productId).toBe(2);
    });
  });

  describe("guestCartTotal", () => {
    it("calculates correct total for removed items", () => {
      addToGuestCart({
        productId: 1,
        quantity: 1,
        priceAtAdd: 100,
        productName: "Product 1",
      });

      addToGuestCart({
        productId: 2,
        quantity: 2,
        priceAtAdd: 50,
        productName: "Product 2",
      });

      let lines = getGuestCartLines();
      const total1 = guestCartTotal(lines);
      expect(total1).toBe(200); // 100 + (2 * 50)

      // Remove first item
      removeGuestLine(lines[0].id);

      lines = getGuestCartLines();
      const total2 = guestCartTotal(lines);
      expect(total2).toBe(100); // Only (2 * 50)
    });
  });
});

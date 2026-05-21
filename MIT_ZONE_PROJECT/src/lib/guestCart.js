const STORAGE_KEY = "mitzone_guest_cart_v1";

function readLines() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLines(lines) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  window.dispatchEvent(new CustomEvent("mitzone:guestCart"));
}

function makeLineId() {
  return `g_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getGuestCartLines() {
  return readLines();
}

export function guestCartLineCount(lines = readLines()) {
  return lines.reduce((s, l) => s + Number(l.quantity || 0), 0);
}

export function guestCartTotal(lines = readLines()) {
  return lines.reduce(
    (sum, l) => sum + Number(l.priceAtAdd || 0) * Number(l.quantity || 0),
    0
  );
}

export function addToGuestCart({
  productId,
  productVariantId = null,
  quantity,
  priceAtAdd,
  productName,
  productImageUrl = null,
  productOriginalPrice = null,
  variantLabel = null,
}) {
  const lines = readLines();
  const vid = productVariantId == null ? null : Number(productVariantId);
  const idx = lines.findIndex(
    (l) =>
      Number(l.productId) === Number(productId) &&
      (l.productVariantId == null ? null : Number(l.productVariantId)) === vid
  );
  if (idx >= 0) {
    lines[idx].quantity = Number(lines[idx].quantity || 0) + Number(quantity || 0);
    lines[idx].priceAtAdd = Number(priceAtAdd);
    if (productName) lines[idx].productName = productName;
    if (productImageUrl) lines[idx].productImageUrl = productImageUrl;
    if (variantLabel != null) lines[idx].variantLabel = variantLabel;
    if (productOriginalPrice != null) lines[idx].productOriginalPrice = productOriginalPrice;
  } else {
    lines.push({
      id: makeLineId(),
      productId: Number(productId),
      productVariantId: vid,
      quantity: Number(quantity || 0),
      priceAtAdd: Number(priceAtAdd),
      productName: productName || "Product",
      productImageUrl,
      productOriginalPrice,
      variantLabel,
    });
  }
  writeLines(lines);
}

export function updateGuestLineQuantity(lineId, quantity) {
  const q = Number(quantity);
  if (q < 1) return;
  const lines = readLines().map((l) =>
    l.id === lineId ? { ...l, quantity: q } : l
  );
  writeLines(lines);
}

export function removeGuestLine(lineId) {
  const lines = readLines().filter((l) => l.id !== lineId);
  writeLines(lines);
}

export function clearGuestCart() {
  writeLines([]);
}

/** Push each guest line to the server cart (requires Authorization on apiClient). */
export async function mergeGuestCartIntoServerCart(apiClient) {
  const lines = readLines();
  if (lines.length === 0) return;
  for (const line of lines) {
    await apiClient.post("/cart/add", {
      productId: line.productId,
      productVariantId: line.productVariantId || undefined,
      quantity: line.quantity,
    });
  }
  clearGuestCart();
}

# MIT_Zone Frontend Product Data Flow Analysis

## Executive Summary

**Current State:** Products are **HARDCODED** in React components, NOT fetched from the API.
**API Dependency:** Axios is installed but NOT currently being used for product fetching.
**Routes:** No product detail pages exist (no `/products/:id` route).

---

## 1. Product Data Fetching

### Current Implementation
❌ **NOT FETCHING** - Products are hardcoded in JSX components

- **File:** [src/pages/WebTemplate/Iphone/iphone_display/index.jsx](src/pages/WebTemplate/Iphone/iphone_display/index.jsx#L456-L500)
- **Pattern:** Static `<a>` tags with inline product data

### Example Hardcoded Product
```jsx
<a href="#" className="product-card ...">
  <div className="w-full h-[225px] mb-6 flex items-center justify-center">
    <img src="./images/iphone13.png" alt="iPhone 13" />
  </div>
  <h3>iPhone 13 128GB</h3>
  <div className="flex items-baseline justify-center gap-[6px]">
    <span>11.990.000đ</span>                    {/* Current Price */}
    <span className="line-through">13.990.000đ</span>  {/* Original Price */}
    <span>-14%</span>                           {/* Discount */}
  </div>
</a>
```

### What Should Happen (TODO)
The `/api/products` endpoint should be called in `useEffect` to fetch:
```javascript
// Expected data structure:
{
  success: true,
  data: [
    {
      id: 1,
      name: "iPhone 13 128GB",
      price: 11990000,
      originalPrice: 13990000,
      discount: 14,
      categoryId: 1,
      image: "url_or_path",
      description: "...",
      rating: 4.5,
      stock: 25
    }
  ],
  pagination: { ... }
}
```

### Package Dependencies
✅ **Axios installed** - [package.json](package.json#L15)
- Version: `^1.16.0`
- Also has: Redux, React Router, Tailwind CSS

---

## 2. Product Data Schema

### Fields Present in Hardcoded Data
- `id` - Product identifier (inferred from position in array)
- `name` - Display name (e.g., "iPhone 13 128GB")
- `price` - Current selling price in Vietnamese Đồng
- `originalPrice` - Original price (for discount calculation)
- `discount` - Discount percentage (calculated: `(1 - price/originalPrice) * 100`)
- `image` - Product image URL (external URLs or relative paths)
- `capacities` - Array of storage options (e.g., ["128GB", "256GB"])

### Expected Backend Schema (from API)
See `/api/products` endpoint response structure in [BACKEND_SETUP_GUIDE.md](../BACKEND_SETUP_GUIDE.md#L143-L147)

---

## 3. Product Display Components

### Product List Displays (All Static)

| File | Path | Pattern | Products |
|------|------|---------|----------|
| iPhone Display | `src/pages/WebTemplate/Iphone/iphone_display/index.jsx` | 6 visible + 2 hidden | iPhone 13-17 |
| iPad Display | `src/pages/WebTemplate/Ipad/Ipad_Display/index.jsx` | Hardcoded (similar pattern) | iPad models |
| Mac Display | `src/pages/WebTemplate/Mac/Mac_display/index.jsx` | Hardcoded (similar pattern) | Mac models |
| Watch Display | `src/pages/WebTemplate/Watch/Watch_Display/index.jsx` | Hardcoded (similar pattern) | Apple Watch |
| Headphone Display | `src/pages/WebTemplate/Headphone/Headphone_Display/index.jsx` | Hardcoded (similar pattern) | Headphone models |
| Accessories Display | `src/pages/WebTemplate/Accessories/Accessories_Display/indexs.jsx` | Hardcoded (similar pattern) | Accessories |

### Component Structure
**Layout:**
```
Product Grid
├── Filter Panel (Filter button + Series buttons)
├── Sort Options (Newest, Price ASC/DESC)
└── Product Grid (3 columns → 2 columns → 1 column responsive)
    ├── Product Card (visible initially)
    ├── Product Card (visible initially)
    └── Product Card (hidden, shown on "Show more")
```

**Key Features in Display Components:**
1. **Filter Functionality** - DOM-based state management with `classList` manipulation
2. **Price Sort** - Dropdown with options (low-to-high, high-to-low)
3. **Series Filter** - Select specific product variants
4. **Show More Button** - Toggles visibility of hidden products
5. **Capacity Selection** - Click handlers on capacity badges

### Product Card Click Behavior
**Current:** `<a href="#">` with NO navigation
```jsx
<a href="#" className="product-card ...">
  {/* Card content */}
</a>
```

**Problem:** Clicking a product does nothing (href is empty)

---

## 4. Product Detail Pages

### Routes Currently Defined
[src/pages/Routes/index.jsx](src/pages/Routes/index.jsx#L18-L58)

```
/ (Home)
/iphone
/ipad
/mac
/watch
/headphones
/accessories
/news
/cart
/admin/dashboard
/admin/category
/* (NotFound)
```

### Missing Routes
❌ **NO** `/products/:id` detail page  
❌ **NO** `/iphone/:id` detail page  
❌ **NO** individual product detail pages

---

## 5. State Management

### Redux Setup
[src/store/index.js](src/store/index.js)

```javascript
const store = configureStore({
    reducer: {
        app: appReducer,  // Empty reducer - not used for products
    }
})
```

**Problem:** Redux store is empty - no product state management!

### What Should Exist
```javascript
{
  app: {
    products: {
      items: [...],
      loading: false,
      error: null,
      filters: { category: "", priceRange: [...] },
      selectedProduct: null
    }
  }
}
```

---

## 6. UI/UX Flow - Click Handlers

### Current Carousel Navigation (Home Page)
[src/pages/WebTemplate/Home/Home_Iphone_carousel/index.jsx](src/pages/WebTemplate/Home/Home_Iphone_carousel/index.jsx#L48-L70)

- **handleNext()** - Slide carousel to the right
- **handlePrev()** - Slide carousel to the left
- No product click handlers - just carousel navigation

### Filter/Sort Panel Logic
- DOM selectors: `getElementById()`, `querySelectorAll()`
- Event listeners attached with `addEventListener()`
- State stored in variables: `filterOpen`, `priceOpen`, `showMoreOpen`

---

## Implementation Roadmap

### Phase 1: API Integration
```javascript
// In display components, add:
useEffect(() => {
  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products', { 
        params: { category: 'iphone' }
      });
      setProducts(response.data.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };
  fetchProducts();
}, []);
```

### Phase 2: State Management
- Migrate filter state to Redux
- Store selected products
- Handle loading/error states

### Phase 3: Product Details
- Create `/products/:id` route
- Fetch single product by ID
- Display detailed view with reviews, specs

### Phase 4: Navigation
- Update product card links: `href={`/products/${product.id}`}`
- Add product image click handler
- Implement "Add to Cart" button

---

## Directory Structure Reference

```
src/
├── store/index.js                    # Redux store (empty reducer)
├── pages/
│   ├── Routes/index.jsx              # Route definitions
│   ├── WebTemplate/                  # Main layout
│   │   ├── Home/
│   │   │   ├── Home_Iphone_carousel/
│   │   │   ├── Home_Mac_Carousel/
│   │   │   └── ...other carousels
│   │   ├── Iphone/
│   │   │   └── iphone_display/       # Hardcoded iPhone products
│   │   ├── Ipad/
│   │   │   └── Ipad_Display/
│   │   ├── Mac/
│   │   │   └── Mac_display/
│   │   ├── Watch/
│   │   │   └── Watch_Display/
│   │   ├── Headphone/
│   │   │   └── Headphone_Display/
│   │   ├── Accessories/
│   │   │   └── Accessories_Display/
│   │   └── Carts/                    # Cart page (hardcoded items)
│   └── AdminTemplate/                # Admin routes
└── App.jsx                           # Main app component
```

---

## Key Findings Summary

| Aspect | Status | Details |
|--------|--------|---------|
| **API Calls** | ❌ None | Products hardcoded in JSX |
| **Axios Usage** | ❌ Installed but unused | Package.json has `axios@^1.16.0` |
| **Product Routes** | ❌ Missing | No `/products/:id` route |
| **Detail Pages** | ❌ Missing | No product detail component |
| **Redux** | ❌ Empty | Store exists but not used for products |
| **Filter Logic** | ✅ Implemented | Uses DOM manipulation (should be React state) |
| **Navigation** | ❌ Broken | Product links go to `#` (nowhere) |
| **Cart Integration** | ❌ Hardcoded | Cart items are static, not from API |

---

## Next Steps for Frontend Team

1. **Immediate:** Replace hardcoded products with API calls to `/api/products`
2. **Phase 2:** Create Redux slices for products, cart, and filters
3. **Phase 3:** Implement product detail pages with `/products/:id` route
4. **Phase 4:** Connect shopping cart to backend `/api/cart` endpoints
5. **Phase 5:** Add search, filtering, and sorting that works with real data


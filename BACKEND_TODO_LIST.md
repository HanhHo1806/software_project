# MIT Zone Backend - Complete 100% To-Do List

**Project Deadline**: May 16, 2026 (MVP Launch)  
**Current Status**: 40% Complete (Scaffolding Done)  
**Remaining**: 60% (Services, Controllers, Security, Testing, Docs)

---

## PHASE 1: Initial Setup & Verification (TODAY - May 12)

### Database & Environment
- [ ] **MySQL Setup Complete** ✅ DONE
  - [x] MySQL installed and running
  - [x] mit_zone database created
  - [x] 10 tables created
  - [x] 19 sample products imported

- [ ] **DBeaver Setup** ✅ DONE
  - [x] DBeaver installed
  - [x] Connected to MySQL
  - [x] Can view all tables

- [ ] **Backend Project Structure** ✅ DONE
  - [x] Maven project created (pom.xml)
  - [x] Entities created (10 entity classes)
  - [x] Repositories created (8 repository interfaces)
  - [x] DTOs created (8 DTO classes)
  - [x] Exceptions created (3 exception classes)

### Build & Run
- [ ] **Update application.properties**
  - [ ] Set MySQL password (currently blank)
  - [ ] Verify database connection settings
  - [ ] Set server port (8080)
  - [ ] Configure JPA/Hibernate logging (debug mode for testing)

- [ ] **First Maven Build**
  ```bash
  cd /Users/hannah.ho1806icloud.com/MIT_Zone/backend
  mvn clean install
  ```
  - [ ] All dependencies downloaded
  - [ ] No compilation errors
  - [ ] No test failures
  - [ ] JAR file generated

- [ ] **Start Backend Server**
  ```bash
  mvn spring-boot:run
  ```
  - [ ] Server starts on port 8080
  - [ ] No errors in console
  - [ ] Can access http://localhost:8080/swagger-ui.html

- [ ] **Run Verification Script**
  ```bash
  bash /Users/hannah.ho1806icloud.com/MIT_Zone/verify-setup.sh
  ```
  - [ ] All checks pass ✅

---

## PHASE 2: Security & Authentication (May 12-13) - CRITICAL

### JWT & Security Configuration
- [ ] **JwtTokenProvider.java**
  - [ ] Generate JWT tokens (access token)
  - [ ] Validate JWT tokens
  - [ ] Refresh token generation
  - [ ] Extract user info from token
  - [ ] Handle token expiration

- [ ] **SecurityConfig.java**
  - [ ] Configure Spring Security
  - [ ] Setup CORS (for frontend at localhost:5173)
  - [ ] JWT authentication filter
  - [ ] Password encoder (BCrypt)
  - [ ] Permit public endpoints: `/api/auth/register`, `/api/auth/login`
  - [ ] Protect other endpoints with `@PreAuthorize`

- [ ] **JwtAuthenticationFilter.java**
  - [ ] Extract token from Authorization header
  - [ ] Validate token
  - [ ] Set authentication in SecurityContext
  - [ ] Handle token validation errors

- [ ] **GlobalExceptionHandler.java**
  - [ ] Handle `UnauthorizedException`
  - [ ] Handle `ResourceNotFoundException`
  - [ ] Handle `BadRequestException`
  - [ ] Handle validation errors (BindException)
  - [ ] Return standardized `ApiResponseDTO`
  - [ ] Log all exceptions

### Authentication Tests
- [ ] **AuthServiceTests.java**
  - [ ] Test user registration
  - [ ] Test password hashing
  - [ ] Test duplicate email detection
  - [ ] Test login success
  - [ ] Test login with wrong password
  - [ ] Test token generation

---

## PHASE 3: Service Layer Implementation (May 13-14)

### Core Services
- [ ] **AuthService.java**
  - [ ] `register(AuthRequestDTO)` - Create new user, hash password
  - [ ] `login(AuthRequestDTO)` - Validate credentials, generate token
  - [ ] `refreshToken(String)` - Generate new access token
  - [ ] `validateToken(String)` - Check if token is valid
  - [ ] `getUserFromToken(String)` - Extract user from token
  - [ ] Error handling for invalid credentials

- [ ] **ProductService.java**
  - [ ] `getAllProducts(Pageable)` - Paginated list with sorting
  - [ ] `getProductById(Long)` - Single product with variants
  - [ ] `searchProducts(String, Pageable)` - By name/description
  - [ ] `getProductsByCategory(Long, Pageable)` - Filter by category
  - [ ] `getProductsByPriceRange(Double, Double, Pageable)` - Price filter
  - [ ] `getProductsByRating(Double, Pageable)` - Rating filter
  - [ ] `updateProductStock(Long, Integer)` - Reduce stock after purchase
  - [ ] `getProductVariants(Long)` - Get all variants for product
  - [ ] Error handling: Product not found, Invalid price range

- [ ] **CategoryService.java**
  - [ ] `getAllCategories()` - Flat list
  - [ ] `getCategoryHierarchy()` - With parent/child relationships
  - [ ] `getCategoryById(Long)` - Single category
  - [ ] `getProductsByCategory(Long)` - All products in category
  - [ ] Error handling: Category not found

- [ ] **CartService.java**
  - [ ] `getCartByUserId(Long)` - Get user's active cart
  - [ ] `addToCart(Long, AddToCartRequestDTO)` - Add product to cart
  - [ ] `updateCartItem(Long, Long, Integer)` - Change quantity
  - [ ] `removeFromCart(Long, Long)` - Delete cart item
  - [ ] `clearCart(Long)` - Empty entire cart
  - [ ] `calculateCartTotal(Long)` - Sum all items
  - [ ] `validateCartItems(Long)` - Check stock availability
  - [ ] Error handling: Product not found, Insufficient stock, Cart not found

- [ ] **OrderService.java**
  - [ ] `createOrder(Long, CreateOrderRequestDTO)` - Convert cart to order
  - [ ] `getOrdersByUserId(Long, Pageable)` - User's order history
  - [ ] `getOrderById(Long)` - Single order with items
  - [ ] `updateOrderStatus(Long, String)` - PENDING → CONFIRMED → SHIPPED → DELIVERED
  - [ ] `cancelOrder(Long)` - Set status to CANCELLED, restore stock
  - [ ] `generateOrderNumber()` - Unique order ID
  - [ ] Error handling: Order not found, Cannot cancel shipped order

- [ ] **FlashSaleService.java**
  - [ ] `getActiveFlashSales(Pageable)` - Current & upcoming
  - [ ] `getFlashSaleByProductId(Long)` - Sale info for product
  - [ ] `applyFlashSaleDiscount(Long)` - Calculate discounted price
  - [ ] `checkFlashSaleAvailable(Long)` - Check remaining stock
  - [ ] `updateFlashSaleStatus()` - Scheduled job for status changes
  - [ ] Error handling: Sale ended, Stock exhausted

- [ ] **ReviewService.java**
  - [ ] `getReviewsByProductId(Long, Pageable)` - Paginated reviews
  - [ ] `getProductRating(Long)` - Average rating
  - [ ] `createReview(Long, Long, ReviewDTO)` - Add review (only after purchase)
  - [ ] `updateReview(Long, ReviewDTO)` - Edit own review
  - [ ] `deleteReview(Long)` - Remove review
  - [ ] `validateUserCanReview(Long, Long)` - Check if user bought product
  - [ ] Error handling: Product not found, User hasn't purchased product

### Service Tests (Unit Tests)
- [ ] **ProductServiceTests.java** - 8+ test cases
  - [ ] Test getAllProducts
  - [ ] Test searchProducts
  - [ ] Test getProductsByCategory
  - [ ] Test invalid product ID
  - [ ] Test price range filtering
  - [ ] Test stock reduction

- [ ] **CartServiceTests.java** - 6+ test cases
  - [ ] Test addToCart
  - [ ] Test updateQuantity
  - [ ] Test removeItem
  - [ ] Test calculateTotal
  - [ ] Test insufficient stock
  - [ ] Test cart validation

- [ ] **OrderServiceTests.java** - 5+ test cases
  - [ ] Test createOrder
  - [ ] Test order number generation
  - [ ] Test status updates
  - [ ] Test cancelOrder (restore stock)
  - [ ] Test order history

- [ ] **AuthServiceTests.java** - 5+ test cases
  - [ ] Test register
  - [ ] Test login
  - [ ] Test token validation
  - [ ] Test duplicate email
  - [ ] Test invalid password

---

## PHASE 4: REST API Controllers (May 14-15)

### Controller Classes
- [ ] **AuthController.java**
  - [ ] `POST /api/auth/register` - New user registration
    - Input: `AuthRequestDTO { email, password }`
    - Output: `AuthResponseDTO { userId, token, refreshToken }`
    - Validation: Email format, Password strength
  - [ ] `POST /api/auth/login` - User login
    - Input: `AuthRequestDTO { email, password }`
    - Output: `AuthResponseDTO { userId, token, refreshToken }`
    - Error: 401 Unauthorized for wrong credentials
  - [ ] `POST /api/auth/refresh` - Refresh access token
    - Input: Refresh token in header
    - Output: New access token
  - [ ] Status: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 409 Conflict

- [ ] **ProductController.java**
  - [ ] `GET /api/products` - List all products (paginated)
    - Query params: `page=0&size=20&sort=id,desc`
    - Output: `Page<ProductDTO>`
  - [ ] `GET /api/products/{id}` - Single product
    - Output: `ProductDTO` with variants
    - Error: 404 Not Found
  - [ ] `GET /api/products/search?keyword=iphone` - Search
    - Query params: `keyword`, `page`, `size`
    - Output: `Page<ProductDTO>`
  - [ ] `GET /api/products/category/{categoryId}` - By category
    - Query params: `page`, `size`
    - Output: `Page<ProductDTO>`
  - [ ] `GET /api/products/price-range` - Filter by price
    - Query params: `min=1000000&max=30000000&page=0&size=20`
    - Output: `Page<ProductDTO>`
  - [ ] `GET /api/products/rating?minRating=4.0` - Filter by rating
    - Query params: `minRating`, `page`, `size`
    - Output: `Page<ProductDTO>`
  - [ ] Status: 200 OK, 400 Bad Request, 404 Not Found

- [ ] **CartController.java** (Protected - requires JWT)
  - [ ] `GET /api/cart` - Get user's cart
    - Output: `CartDTO { items, totalAmount }`
    - Auth: Requires valid JWT
  - [ ] `POST /api/cart/add` - Add item to cart
    - Input: `AddToCartRequestDTO { productId, variantId, quantity }`
    - Output: `CartDTO`
    - Validation: quantity >= 1, product exists, stock available
  - [ ] `PUT /api/cart/items/{itemId}` - Update quantity
    - Input: `{ quantity }`
    - Output: `CartDTO`
  - [ ] `DELETE /api/cart/items/{itemId}` - Remove item
    - Output: `CartDTO`
  - [ ] `DELETE /api/cart` - Clear entire cart
    - Output: Empty `CartDTO`
  - [ ] Status: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found

- [ ] **OrderController.java** (Protected)
  - [ ] `POST /api/orders` - Create order from cart
    - Input: `CreateOrderRequestDTO { shippingAddress, phoneNumber, paymentMethod }`
    - Output: `OrderDTO { orderId, orderNumber, totalAmount, status }`
    - Process: Cart → OrderItems, calculate total, clear cart, reduce stock
  - [ ] `GET /api/orders` - Get user's orders
    - Query params: `page=0&size=10&sort=createdAt,desc`
    - Output: `Page<OrderDTO>`
  - [ ] `GET /api/orders/{orderId}` - Single order
    - Output: `OrderDTO` with all items
    - Error: 404 Not Found, 403 Forbidden (not user's order)
  - [ ] `GET /api/orders/number/{orderNumber}` - Get by order number
    - Output: `OrderDTO`
  - [ ] `PUT /api/orders/{orderId}/cancel` - Cancel order
    - Output: `OrderDTO { status: CANCELLED }`
    - Process: Restore stock, update status
  - [ ] Status: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found

- [ ] **CategoryController.java**
  - [ ] `GET /api/categories` - All categories (flat)
    - Output: `List<CategoryDTO>`
  - [ ] `GET /api/categories/hierarchy` - With hierarchy
    - Output: Tree structure with parent/child
  - [ ] `GET /api/categories/{id}` - Single category
    - Output: `CategoryDTO`
    - Error: 404 Not Found
  - [ ] Status: 200 OK, 404 Not Found

- [ ] **FlashSaleController.java**
  - [ ] `GET /api/flash-sales` - Active & upcoming
    - Query params: `page=0&size=20`
    - Output: `Page<FlashSaleDTO>`
  - [ ] `GET /api/flash-sales/product/{productId}` - Sale for product
    - Output: `FlashSaleDTO`
    - Error: 404 Not Found (no active sale)
  - [ ] Status: 200 OK, 404 Not Found

- [ ] **ReviewController.java** (Protected)
  - [ ] `GET /api/products/{productId}/reviews` - Get reviews
    - Query params: `page=0&size=10&sort=createdAt,desc`
    - Output: `Page<ReviewDTO>`
  - [ ] `POST /api/reviews` - Add review (only after purchase)
    - Input: `ReviewDTO { productId, rating, comment }`
    - Output: `ReviewDTO`
    - Validation: User must have purchased product, rating 1-5
  - [ ] `PUT /api/reviews/{reviewId}` - Edit own review
    - Input: `ReviewDTO`
    - Output: `ReviewDTO`
  - [ ] `DELETE /api/reviews/{reviewId}` - Delete review
    - Output: Success message
  - [ ] Status: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found

### Controller Tests (Integration Tests)
- [ ] **AuthControllerTests.java** - 8+ test cases
  - [ ] Test register success
  - [ ] Test register with invalid email
  - [ ] Test register with duplicate email
  - [ ] Test login success
  - [ ] Test login with wrong password
  - [ ] Test refresh token
  - [ ] Test protected endpoint without token
  - [ ] Test protected endpoint with invalid token

- [ ] **ProductControllerTests.java** - 10+ test cases
  - [ ] Test getAll with pagination
  - [ ] Test getById success
  - [ ] Test getById not found
  - [ ] Test search
  - [ ] Test filter by category
  - [ ] Test filter by price range
  - [ ] Test filter by rating
  - [ ] Test invalid page size
  - [ ] Test sorting

- [ ] **CartControllerTests.java** - 8+ test cases
  - [ ] Test getCart
  - [ ] Test addToCart
  - [ ] Test addToCart insufficient stock
  - [ ] Test updateQuantity
  - [ ] Test removeItem
  - [ ] Test clearCart
  - [ ] Test without authentication
  - [ ] Test response structure

- [ ] **OrderControllerTests.java** - 10+ test cases
  - [ ] Test createOrder success
  - [ ] Test createOrder empty cart
  - [ ] Test getOrders
  - [ ] Test getOrderById
  - [ ] Test getOrderById not found
  - [ ] Test getOrderById forbidden (not user's)
  - [ ] Test cancelOrder success
  - [ ] Test cancelOrder already shipped
  - [ ] Test without authentication
  - [ ] Test invalid shipping address

---

## PHASE 5: Data Validation & Error Handling (May 15)

### Validation Implementation
- [ ] **Request Validation**
  - [ ] `AuthRequestDTO` - Email format, password length (min 6)
  - [ ] `AddToCartRequestDTO` - Quantity >= 1, valid product/variant
  - [ ] `CreateOrderRequestDTO` - Address not empty, phone format, payment method valid
  - [ ] `ReviewDTO` - Rating 1-5, comment max 500 chars, user has purchased

- [ ] **Custom Validators**
  - [ ] `ValidEmail` - Custom annotation for email validation
  - [ ] `ValidPassword` - Password strength checker
  - [ ] `PositiveQuantity` - Quantity must be > 0
  - [ ] `ValidRating` - Rating between 1-5

- [ ] **Error Messages**
  - [ ] Localization/i18n support (English + Vietnamese)
  - [ ] Clear, user-friendly error messages
  - [ ] Error codes for frontend mapping

### Global Exception Handling
- [ ] **GlobalExceptionHandler.java**
  - [ ] Handle `ResourceNotFoundException` → 404
  - [ ] Handle `BadRequestException` → 400
  - [ ] Handle `UnauthorizedException` → 401
  - [ ] Handle `AccessDeniedException` → 403
  - [ ] Handle `MethodArgumentNotValidException` → 400 (validation errors)
  - [ ] Handle `DataIntegrityViolationException` → 409 (duplicate)
  - [ ] Handle `HttpMessageNotReadableException` → 400 (malformed JSON)
  - [ ] Handle generic `Exception` → 500
  - [ ] Return standardized `ApiResponseDTO`
  - [ ] Log all exceptions with appropriate level (WARN, ERROR)

---

## PHASE 6: Comprehensive Testing (May 15)

### Unit Tests (Services)
- [ ] Achieve >80% code coverage
- [ ] All 5 service classes tested
- [ ] Mock repositories and dependencies
- [ ] Test success paths and error paths
- [ ] Test edge cases (null values, empty lists, etc.)

### Integration Tests (Controllers)
- [ ] Test with real database (test database)
- [ ] Test full request → response flow
- [ ] Test authentication & authorization
- [ ] Test error responses with correct status codes
- [ ] Test pagination & sorting
- [ ] Test cross-origin requests (CORS)

### End-to-End Test Scenarios
- [ ] **E2E Test 1: User Registration & Login**
  - [ ] Register new user
  - [ ] Login with created user
  - [ ] Receive valid JWT token
  - [ ] Use token to access protected endpoint

- [ ] **E2E Test 2: Product Search & Browse**
  - [ ] Get all products (paginated)
  - [ ] Search by keyword
  - [ ] Filter by category
  - [ ] Filter by price range
  - [ ] Get single product with variants
  - [ ] Get product reviews

- [ ] **E2E Test 3: Shopping Flow**
  - [ ] Login user
  - [ ] Add product to cart
  - [ ] Add second product variant
  - [ ] Update quantity
  - [ ] View cart total
  - [ ] Create order from cart
  - [ ] Verify cart cleared
  - [ ] Get order by ID
  - [ ] Verify stock reduced

- [ ] **E2E Test 4: Flash Sale**
  - [ ] Get active flash sales
  - [ ] Get flash sale for product
  - [ ] Verify discounted price applied
  - [ ] Purchase during flash sale
  - [ ] Verify discount in order

- [ ] **E2E Test 5: Admin Order Management**
  - [ ] Get all orders (admin only)
  - [ ] Update order status (admin only)
  - [ ] Cancel order & verify stock restored
  - [ ] Verify user cannot cancel shipped order

### Test Configuration
- [ ] **application-test.properties**
  - [ ] Use H2 or test MySQL database
  - [ ] Disable security temporarily for tests
  - [ ] Set up test data fixtures

- [ ] **Test Database Setup**
  - [ ] Flyway migrations for schema
  - [ ] Seed test data before tests
  - [ ] Clean up after tests

### Test Execution
- [ ] Run all tests: `mvn test`
- [ ] Generate coverage report: `mvn test jacoco:report`
- [ ] View report: `target/site/jacoco/index.html`
- [ ] Minimum 80% coverage required
- [ ] Fix any failing tests

---

## PHASE 7: API Documentation (May 15)

### Swagger/OpenAPI Documentation
- [ ] **Springdoc-OpenAPI Configuration**
  - [ ] Already configured (springdoc-openapi 2.0.4 in pom.xml)
  - [ ] All controllers auto-documented
  - [ ] Access at: `http://localhost:8080/swagger-ui.html`

- [ ] **API Documentation Completeness**
  - [ ] All endpoints documented with descriptions
  - [ ] Request/response examples for each endpoint
  - [ ] All error responses documented (400, 401, 404, 500)
  - [ ] Authentication requirements marked
  - [ ] Query parameters described
  - [ ] Pagination parameters documented

- [ ] **Entity & DTO Documentation**
  - [ ] Add `@Schema` annotations to all fields
  - [ ] Provide field descriptions
  - [ ] Mark required vs optional fields
  - [ ] Add examples for complex objects

### Postman Collection
- [ ] **Export Swagger as Postman Collection**
  - [ ] Generate from: `http://localhost:8080/v3/api-docs`
  - [ ] Import into Postman
  - [ ] Create organized folder structure
  - [ ] Add environment variables (base_url, token, userId)
  - [ ] Create sample requests for all endpoints
  - [ ] Document request/response examples

### README Updates
- [ ] **backend/README.md**
  - [ ] API Overview
  - [ ] Architecture diagram
  - [ ] Setup instructions
  - [ ] Running the backend
  - [ ] Testing guide
  - [ ] Deployment instructions
  - [ ] Troubleshooting

- [ ] **API_ENDPOINTS.md** (new file)
  - [ ] Complete endpoint reference
  - [ ] Request/response examples
  - [ ] Authentication flow diagram
  - [ ] Error codes explanation
  - [ ] Pagination guide
  - [ ] Search syntax examples

---

## PHASE 8: Security & Performance (May 16)

### Security Hardening
- [ ] **Authentication**
  - [ ] JWT token expiration: 1 hour
  - [ ] Refresh token expiration: 7 days
  - [ ] Password hashing: BCrypt (10+ rounds)
  - [ ] Token stored securely (not in cookies for SPA)

- [ ] **Authorization**
  - [ ] Role-based access control (RBAC)
  - [ ] `@PreAuthorize` on protected endpoints
  - [ ] Admin-only endpoints (order management, category management)
  - [ ] User can only access own data (cart, orders, reviews)

- [ ] **Input Validation**
  - [ ] All requests validated
  - [ ] SQL injection prevention (JPA parameterized queries - automatic)
  - [ ] XSS prevention (validate JSON input)
  - [ ] Rate limiting (if needed)

- [ ] **CORS Configuration**
  - [ ] Allow frontend URL: `http://localhost:5173`
  - [ ] Allow credentials (for auth)
  - [ ] Allow only necessary methods (GET, POST, PUT, DELETE)
  - [ ] Allow necessary headers (Authorization, Content-Type)

### Performance Optimization
- [ ] **Database Optimization**
  - [ ] Add indexes to frequently queried columns
    - [ ] `users(email)` - UNIQUE index
    - [ ] `products(category_id)` - Foreign key index
    - [ ] `orders(user_id)` - Foreign key index
    - [ ] `reviews(product_id)` - Foreign key index
  - [ ] Use pagination everywhere (no unlimited queries)
  - [ ] Lazy loading for relationships (avoid N+1 queries)
  - [ ] Add database query logs: `spring.jpa.show-sql=false` (for production)

- [ ] **Response Optimization**
  - [ ] Compression enabled (gzip)
  - [ ] Cache headers set appropriately
  - [ ] Use DTOs to exclude unnecessary fields
  - [ ] Pagination limits: max 100 items per page

- [ ] **Load Testing** (Optional but recommended)
  - [ ] Test with 100+ concurrent users
  - [ ] Monitor response times (target: <500ms)
  - [ ] Monitor CPU/Memory usage
  - [ ] Identify bottlenecks

---

## PHASE 9: Deployment Preparation (May 16)

### Build & Packaging
- [ ] **Production Build**
  ```bash
  mvn clean package -DskipTests
  ```
  - [ ] JAR file generated: `target/mit-zone-backend-1.0.0.jar`
  - [ ] No compilation errors
  - [ ] Bundle size acceptable

- [ ] **Docker (Optional)**
  - [ ] Create `Dockerfile`
  - [ ] Create `docker-compose.yml` (with MySQL)
  - [ ] Build Docker image
  - [ ] Test Docker container locally

### Configuration Management
- [ ] **application-prod.properties**
  - [ ] Database: Production MySQL URL
  - [ ] Logging: INFO level (not DEBUG)
  - [ ] CORS: Allow frontend domain only
  - [ ] JWT expiration times
  - [ ] Server port

- [ ] **Environment Variables**
  - [ ] `MYSQL_URL`
  - [ ] `MYSQL_USER`
  - [ ] `MYSQL_PASSWORD`
  - [ ] `JWT_SECRET`
  - [ ] `JWT_EXPIRATION`
  - [ ] `ALLOWED_ORIGINS`

### GitHub Actions CI/CD
- [ ] **Pipeline Configuration** (Already in .github/workflows/ci-cd.yml)
  - [ ] Trigger on push to main branch
  - [ ] Run Maven tests
  - [ ] Generate coverage report
  - [ ] Build JAR file
  - [ ] (Optional) Deploy to server
  - [ ] Verify all status checks pass

### Deployment Target
- [ ] **Choose Hosting** (Teacher might host it)
  - [ ] AWS EC2 / RDS
  - [ ] Heroku
  - [ ] DigitalOcean
  - [ ] Local server
  - [ ] University server

- [ ] **Database Migration** (To Production)
  - [ ] Create production MySQL database
  - [ ] Run database-setup.sql
  - [ ] Verify all tables & data migrated
  - [ ] Backup production database

---

## PHASE 10: Frontend-Backend Integration (May 16)

### CORS & Connection
- [ ] **Test Frontend Connection**
  - [ ] Frontend at `http://localhost:5173`
  - [ ] Backend at `http://localhost:8080`
  - [ ] CORS properly configured
  - [ ] Frontend can make API requests

- [ ] **Authentication Flow**
  - [ ] Frontend can register user
  - [ ] Frontend receives JWT token
  - [ ] Frontend stores token (localStorage)
  - [ ] Frontend sends token in Authorization header
  - [ ] Protected endpoints work from frontend

### API Integration Testing
- [ ] **Product Browse**
  - [ ] Frontend fetches products from backend
  - [ ] Search works
  - [ ] Filtering works
  - [ ] Pagination works

- [ ] **Shopping Cart**
  - [ ] Add to cart works
  - [ ] Update quantity works
  - [ ] Remove item works
  - [ ] Clear cart works
  - [ ] Totals calculated correctly

- [ ] **Checkout**
  - [ ] Create order works
  - [ ] Order confirmation received
  - [ ] Cart cleared after order
  - [ ] Order history shows new order

- [ ] **Admin Features**
  - [ ] Admin can view orders
  - [ ] Admin can update order status
  - [ ] Admin can manage products
  - [ ] Admin can view analytics

---

## PHASE 11: Documentation & Handoff (May 16)

### Code Documentation
- [ ] **JavaDoc Comments**
  - [ ] All public classes documented
  - [ ] All public methods documented
  - [ ] Generate JavaDoc: `mvn javadoc:javadoc`
  - [ ] JavaDoc accessible in code

- [ ] **Code Comments**
  - [ ] Complex logic explained
  - [ ] Business rules documented
  - [ ] Configuration options explained

### Project Documentation
- [ ] **Deployment Guide**
  - [ ] Step-by-step production deployment
  - [ ] Database setup
  - [ ] Environment variables
  - [ ] SSL/HTTPS setup
  - [ ] Firewall/Network setup
  - [ ] Monitoring/Logging setup

- [ ] **Troubleshooting Guide**
  - [ ] Common errors and solutions
  - [ ] Debug logging enabled
  - [ ] Log locations
  - [ ] Performance issues & fixes
  - [ ] Database connection issues

- [ ] **API Documentation Final**
  - [ ] Export Swagger as PDF (if possible)
  - [ ] Create API Response Reference
  - [ ] Error Codes & Meanings
  - [ ] Examples for each endpoint

### Team Handoff
- [ ] **Code Review**
  - [ ] Team reviews all code
  - [ ] Feedback incorporated
  - [ ] All issues resolved

- [ ] **Knowledge Transfer**
  - [ ] Architecture explained
  - [ ] Database schema explained
  - [ ] How to add new features
  - [ ] How to debug issues
  - [ ] How to deploy updates

- [ ] **Version Control**
  - [ ] All code committed to Git
  - [ ] README in root directory
  - [ ] .gitignore properly configured
  - [ ] Tags/Releases created (v1.0.0)

---

## PHASE 12: Final Testing & QA (May 16)

### Regression Testing
- [ ] **All Features Work**
  - [ ] Auth works end-to-end
  - [ ] Products display correctly
  - [ ] Search works
  - [ ] Cart operations work
  - [ ] Checkout works
  - [ ] Orders visible in history
  - [ ] Admin features work

### Performance Testing
- [ ] **Response Times**
  - [ ] All endpoints respond <500ms
  - [ ] List endpoints with pagination fast
  - [ ] Search optimized
  - [ ] No N+1 query problems

### Security Testing
- [ ] **Security Checklist**
  - [ ] SQL injection prevention verified
  - [ ] XSS prevention verified
  - [ ] CSRF tokens not needed (JWT)
  - [ ] Passwords hashed with BCrypt
  - [ ] Sensitive data not logged
  - [ ] No hardcoded secrets
  - [ ] CORS properly restricted

### User Acceptance Testing
- [ ] **Test with Real Users**
  - [ ] Users can register
  - [ ] Users can login
  - [ ] Users can browse products
  - [ ] Users can shop
  - [ ] Users can checkout
  - [ ] Users receive order confirmation
  - [ ] Admin can manage orders

### Bug Fixes
- [ ] **Fix Any Bugs Found**
  - [ ] Critical bugs: Fixed immediately
  - [ ] Major bugs: Fixed before deployment
  - [ ] Minor bugs: Document for future release

---

## FINAL CHECKLIST BEFORE SUBMISSION

### Code Quality
- [ ] ✅ No compilation errors
- [ ] ✅ All tests passing (>80% coverage)
- [ ] ✅ No SonarQube issues (if used)
- [ ] ✅ Code follows Java conventions
- [ ] ✅ No hardcoded values (use properties)
- [ ] ✅ No unused imports or variables
- [ ] ✅ Proper error handling everywhere
- [ ] ✅ No debug prints in code (use logging)

### Documentation
- [ ] ✅ README.md complete
- [ ] ✅ API endpoints documented
- [ ] ✅ Setup guide provided
- [ ] ✅ Deployment guide provided
- [ ] ✅ Architecture diagram included
- [ ] ✅ Database schema diagram included
- [ ] ✅ Postman collection exported

### Functionality
- [ ] ✅ All 40+ endpoints working
- [ ] ✅ Authentication working
- [ ] ✅ Authorization working
- [ ] ✅ Database operations working
- [ ] ✅ Error handling working
- [ ] ✅ Pagination working
- [ ] ✅ Search/Filtering working
- [ ] ✅ Stock management working
- [ ] ✅ Order workflow working
- [ ] ✅ CORS configured for frontend

### Performance & Security
- [ ] ✅ Response times <500ms
- [ ] ✅ Database properly indexed
- [ ] ✅ No N+1 queries
- [ ] ✅ JWT implementation secure
- [ ] ✅ Passwords hashed
- [ ] ✅ SQL injection prevention
- [ ] ✅ XSS prevention
- [ ] ✅ Input validation everywhere

### Deployment Ready
- [ ] ✅ JAR builds successfully
- [ ] ✅ application.properties template provided
- [ ] ✅ Environment variables documented
- [ ] ✅ Database migration script ready
- [ ] ✅ CI/CD pipeline working
- [ ] ✅ Can run on any server with Java 21+

---

## ESTIMATED TIME BREAKDOWN

| Phase | Tasks | Est. Hours | Days |
|-------|-------|-----------|------|
| Phase 1 | Setup & Verification | 1 | Today (May 12) |
| Phase 2 | Security & Auth | 4 | May 12-13 (2 hours/day) |
| Phase 3 | Services | 6 | May 13-14 (3 hours/day) |
| Phase 4 | Controllers | 5 | May 14-15 (2.5 hours/day) |
| Phase 5 | Validation & Error Handling | 2 | May 15 |
| Phase 6 | Testing | 4 | May 15-16 (2 hours/day) |
| Phase 7 | Documentation | 2 | May 16 (1 hour) |
| Phase 8 | Security & Performance | 2 | May 16 (1 hour) |
| Phase 9 | Deployment Prep | 1 | May 16 (30 min) |
| Phase 10 | Frontend Integration | 2 | May 16 (1 hour) |
| Phase 11 | Final Documentation | 1 | May 16 (30 min) |
| Phase 12 | Final Testing & QA | 2 | May 16 (1 hour) |
| **TOTAL** | | **32 hours** | **5 days** |

**Start Today (May 12) → Finish May 16 by 5 PM**

---

## SUCCESS CRITERIA (From Project Plan)

Before submitting, verify:
- ✅ **Code Coverage**: ≥80%
- ✅ **API Response Time**: ≤500ms
- ✅ **Zero Critical Bugs**: All bugs must be fixed
- ✅ **All Tests Passing**: 100% test success
- ✅ **Documentation Complete**: All guides provided
- ✅ **Frontend Integration**: Working end-to-end
- ✅ **Deployed Successfully**: Live on teacher's server
- ✅ **Team Trained**: Everyone knows how to maintain it

---

**Ready to start Phase 1?** Let's go! 🚀


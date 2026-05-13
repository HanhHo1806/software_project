# ClickUp Project Setup - MIT Zone E-Commerce Platform

**ClickUp Workspace**: https://app.clickup.com/90182662537/v/s/901810826216

## Quick Setup (Copy-Paste into ClickUp)

### Folder Structure to Create

```
MIT ZONE - E-Commerce Platform
├── 📋 PROJECT OVERVIEW
├── 🎯 PHASE 1: Requirements & Design (COMPLETED)
├── ⚙️ SPRINT 1: Backend Foundation (Week 3-4)
├── 🛒 SPRINT 2: Feature Completion (Week 5-6)
├── 🧪 PHASE 3: Integration & Testing (Week 7-8)
└── 📋 PROJECT ARTIFACTS
```

---

## PHASE 1: Requirements & Design (COMPLETED)

### Project Documentation Tasks

- **Database Schema Design** - Status: ✓ Complete
- **API Specification (40+ endpoints)** - Status: ✓ Complete
- **Authentication Design (JWT flow)** - Status: ✓ Complete
- **UI/UX Wireframes** - Status: ✓ Complete (Frontend team)

**Milestone: Design Approved by Lecturer** ✓

---

## SPRINT 1: Backend Foundation (Week 3-4)

### Dates: May 17 - May 31, 2026

**Sprint Goal**: Core APIs working (Auth, Products, Search)

#### EPIC 1: Project Setup & Infrastructure

- [ ] **Initialize Spring Boot project** (1 pt)
  - Spring Boot 3.3+
  - Maven POM setup
  - Dependencies configured
  - Assignee: Backend Developer
  - Due: May 17

- [ ] **Configure MySQL database** (2 pts)
  - Local MySQL setup
  - Create database schema
  - Connection pooling configured
  - Assignee: Database Developer
  - Due: May 18

- [ ] **Setup GitHub & branching strategy** (1 pt)
  - Create repo structure
  - main → develop → feature branches
  - Branch protection rules
  - Assignee: Project Lead
  - Due: May 17

- [ ] **Configure Springdoc-openapi (Swagger)** (1 pt)
  - Add dependency
  - Auto-generate API docs
  - Test Swagger UI at /swagger-ui.html
  - Assignee: Backend Developer
  - Due: May 19

- [ ] **Setup local development environment** (1 pt)
  - Docker Compose (optional)
  - Environment variables (.env)
  - Local testing setup
  - Assignee: All Team
  - Due: May 18

**EPIC 1 Status**: Dependencies: Project initialized
**Review Date**: May 19, 2026

---

#### EPIC 2: Authentication & Security

- [ ] **Implement User entity and repository** (2 pts)
  - User model with roles
  - JPA repository
  - Database migrations
  - Assignee: Backend Developer
  - Due: May 20

- [ ] **Create JWT token generation service** (2 pts)
  - Token generation logic
  - Token validation logic
  - Refresh token mechanism
  - Assignee: Backend Developer
  - Due: May 21

- [ ] **Implement JWT filter & validation** (2 pts)
  - Security filter chain
  - Token extraction from headers
  - Validation on every request
  - Assignee: Backend Developer
  - Due: May 21

- [ ] **Create registration endpoint** `/api/auth/register` (2 pts)
  - User validation
  - Email uniqueness check
  - Password hashing (BCrypt)
  - Response DTO
  - Assignee: Backend Developer
  - Due: May 22

- [ ] **Create login endpoint** `/api/auth/login` (2 pts)
  - Email/password validation
  - JWT token generation
  - Refresh token creation
  - Error handling
  - Assignee: Backend Developer
  - Due: May 22

- [ ] **Create role-based access control** (2 pts)
  - ADMIN role implementation
  - CUSTOMER role implementation
  - @PreAuthorize annotations
  - Assignee: Backend Developer
  - Due: May 23

- [ ] **Add refresh token mechanism** (1 pt)
  - Refresh endpoint `/api/auth/refresh-token`
  - Token expiry handling
  - Assignee: Backend Developer
  - Due: May 24

- [ ] **Write unit tests for auth** (3 pts)
  - > 80% coverage for auth module
  - Test registration
  - Test login
  - Test JWT validation
  - Assignee: QA Lead / Backend Developer
  - Due: May 24

**EPIC 2 Status**: Blocking: Project Setup complete
**Review Date**: May 24, 2026

---

#### EPIC 3: Product Management Core

- [ ] **Implement Category entity** (1 pt)
  - Category model
  - Parent-child relationships
  - Assignee: Backend Developer
  - Due: May 20

- [ ] **Implement Product entity with variants** (2 pts)
  - Product model
  - ProductVariant model (color, storage, connectivity)
  - Relationships & foreign keys
  - Assignee: Backend Developer
  - Due: May 21

- [ ] **Create GET /api/categories endpoint** (1 pt)
  - List all categories
  - Error handling
  - Assignee: Backend Developer
  - Due: May 22

- [ ] **Create GET /api/products endpoint** (2 pts)
  - Pagination (20 items/page)
  - Sort by name, price, rating
  - Response DTO mapping
  - Assignee: Backend Developer
  - Due: May 23

- [ ] **Create GET /api/products/{id} endpoint** (1 pt)
  - Product detail with variants
  - Include pricing & stock
  - Assignee: Backend Developer
  - Due: May 23

- [ ] **Implement product filtering** (3 pts)
  - Filter by category
  - Filter by price range
  - Filter by brand
  - Filter by rating
  - Assignee: Backend Developer
  - Due: May 25

- [ ] **Add sample data (50+ Apple products)** (2 pts)
  - Seed database with TopZone products
  - Include iPhone, Mac, iPad, Watch, Accessories
  - Variants for each product
  - Assignee: Database Developer
  - Due: May 25

- [ ] **Write integration tests** (3 pts)
  - Test product listing
  - Test product detail
  - Test filtering
  - > 80% coverage
  - Assignee: QA Lead
  - Due: May 26

**EPIC 3 Status**: Blocking: User authentication complete
**Review Date**: May 26, 2026

---

#### EPIC 4: Search & Filtering

- [ ] **Implement search algorithm** (2 pts)
  - Case-insensitive search
  - Keyword matching (name, description)
  - Assignee: Backend Developer
  - Due: May 25

- [ ] **Create GET /api/products/search endpoint** (2 pts)
  - Query parameter: `query=iphone`
  - Pagination support
  - Assignee: Backend Developer
  - Due: May 26

- [ ] **Add autocomplete suggestions** (2 pts)
  - GET /api/products/search/suggestions
  - Returns top 10 matches
  - Real-time typing support
  - Assignee: Backend Developer
  - Due: May 27

- [ ] **Add multi-criteria filtering** (2 pts)
  - Combine search + filters
  - Query builder pattern
  - Assignee: Backend Developer
  - Due: May 28

- [ ] **Performance optimization** (2 pts)
  - Database indexing on searchable fields
  - Ensure <500ms response time
  - Test with 1000+ products
  - Assignee: Backend Developer / QA
  - Due: May 29

**EPIC 4 Status**: Blocking: Product APIs complete
**Review Date**: May 29, 2026

---

### SPRINT 1 MILESTONE: Review (May 30, 2026)

**Demo Checklist**:

- ✓ User registration & login working
- ✓ Product listing & search functional
- ✓ API documentation (Swagger) generated
- ✓ Unit test coverage: >80%
- ✓ Code review completed
- ✓ GitHub main branch passing all tests

**USABILITY TEST ROUND 1** (May 30-31, 2026)

- Conduct testing with 5 users
- Test wireframe prototypes
- Collect feedback
- Document findings

**Sprint 1 Retrospective** (May 31, 2026)

- Velocity tracking
- Issues & blockers resolved
- Lessons learned
- Planning for Sprint 2

---

## SPRINT 2: Feature Completion (Week 5-6)

### Dates: June 1 - June 14, 2026

**Sprint Goal**: Complete checkout flow, admin interface, all 40+ APIs

#### EPIC 1: Shopping Cart Implementation

- [ ] **Implement Cart entity & CartItem entity** (2 pts)
  - Cart model (user relationship)
  - CartItem model (product/variant relationship)
  - Assignee: Backend Developer
  - Due: June 2

- [ ] **Create cart service** (2 pts)
  - Add to cart logic
  - Update quantity logic
  - Remove from cart logic
  - Assignee: Backend Developer
  - Due: June 2

- [ ] **Create GET /api/cart endpoint** (1 pt)
  - Return current user's cart with items
  - Pricing calculation
  - Assignee: Backend Developer
  - Due: June 3

- [ ] **Create POST /api/cart/items endpoint** (1 pt)
  - Add product to cart
  - Handle variants
  - Assignee: Backend Developer
  - Due: June 3

- [ ] **Create PUT /api/cart/items/{id} endpoint** (1 pt)
  - Update quantity
  - Validation
  - Assignee: Backend Developer
  - Due: June 4

- [ ] **Create DELETE /api/cart/items/{id} endpoint** (1 pt)
  - Remove item from cart
  - Assignee: Backend Developer
  - Due: June 4

- [ ] **Add quantity validation & stock checking** (2 pts)
  - Prevent overselling
  - Real-time stock updates
  - Error messages
  - Assignee: Backend Developer
  - Due: June 5

- [ ] **Write integration tests** (2 pts)
  - Test add/update/remove
  - > 80% coverage
  - Assignee: QA Lead
  - Due: June 5

**EPIC 1 Status**: Blocking: Search APIs complete
**Review Date**: June 5, 2026

---

#### EPIC 2: 3-Step Checkout & Orders

- [ ] **Implement Order entity & OrderItem entity** (2 pts)
  - Order model with status tracking
  - OrderItem model
  - Relationships
  - Assignee: Backend Developer
  - Due: June 2

- [ ] **Create POST /api/orders endpoint** (3 pts)
  - **Step 1: Cart Review** - Convert cart to order
  - Calculate total price
  - Assign order number
  - Create OrderItems from CartItems
  - Assignee: Backend Developer
  - Due: June 6

- [ ] **Create order confirmation API** (2 pts)
  - **Step 2: Shipping** - Get shipping info
  - Address validation
  - Phone number validation
  - Assignee: Backend Developer
  - Due: June 7

- [ ] **Create payment mock endpoint** (2 pts)
  - **Step 3: Payment** - Mock payment processing
  - Order status → CONFIRMED
  - Clear user's cart
  - Return order confirmation
  - Assignee: Backend Developer
  - Due: June 7

- [ ] **Implement order status tracking** (1 pt)
  - Status: PENDING → CONFIRMED → SHIPPED → DELIVERED
  - Status update logic
  - Assignee: Backend Developer
  - Due: June 8

- [ ] **Implement transaction consistency** (2 pts)
  - @Transactional annotations
  - Rollback on error
  - Stock decrement atomic
  - Assignee: Backend Developer
  - Due: June 8

- [ ] **Create GET /api/orders/{id} endpoint** (1 pt)
  - Order detail with items
  - Only owner or admin can view
  - Assignee: Backend Developer
  - Due: June 9

- [ ] **Create GET /api/orders endpoint** (1 pt)
  - User's order history
  - Pagination
  - Assignee: Backend Developer
  - Due: June 9

- [ ] **Write comprehensive integration tests** (3 pts)
  - Test full checkout flow
  - Test transaction rollback
  - > 90% pass rate
  - Assignee: QA Lead
  - Due: June 10

**EPIC 2 Status**: Blocking: Cart implementation complete
**Review Date**: June 10, 2026

---

#### EPIC 3: Admin Dashboard APIs

- [ ] **Create Admin role verification** (1 pt)
  - @PreAuthorize("hasRole('ADMIN')")
  - Admin-only endpoints
  - Assignee: Backend Developer
  - Due: June 3

- [ ] **Implement product CRUD** (3 pts)
  - POST /api/admin/products (create)
  - PUT /api/admin/products/{id} (update)
  - DELETE /api/admin/products/{id} (delete)
  - Validation & error handling
  - Assignee: Backend Developer
  - Due: June 6

- [ ] **Create bulk product upload** (2 pts)
  - POST /api/admin/products/bulk-upload
  - Accept CSV or JSON
  - Batch insert with transaction
  - Assignee: Backend Developer
  - Due: June 7

- [ ] **Implement order management endpoints** (2 pts)
  - GET /api/admin/orders (all orders with filters)
  - PUT /api/admin/orders/{id}/status (update status)
  - Order filtering by date, status
  - Assignee: Backend Developer
  - Due: June 8

- [ ] **Create user management endpoints** (1 pt)
  - GET /api/admin/users (list all users)
  - User account management
  - Assignee: Backend Developer
  - Due: June 9

- [ ] **Create dashboard stats API** (2 pts)
  - GET /api/admin/dashboard/stats
  - Sales revenue (today, this month, all time)
  - User count
  - Order trends
  - Assignee: Backend Developer
  - Due: June 10

- [ ] **Implement category management** (1 pt)
  - POST /api/admin/categories (create)
  - PUT /api/admin/categories/{id} (update)
  - Assignee: Backend Developer
  - Due: June 11

- [ ] **Add flash sale management** (2 pts)
  - POST /api/admin/flash-sales (create)
  - PUT /api/admin/flash-sales/{id} (update)
  - Assignee: Backend Developer
  - Due: June 12

- [ ] **Write admin authorization tests** (2 pts)
  - Verify non-admins cannot access
  - Test all endpoints
  - > 80% coverage
  - Assignee: QA Lead
  - Due: June 12

**EPIC 3 Status**: Blocking: Order APIs complete
**Review Date**: June 12, 2026

---

#### EPIC 4: Flash Sales & Promotions

- [ ] **Implement FlashSale entity** (1 pt)
  - FlashSale model
  - Relationships with Product
  - Assignee: Backend Developer
  - Due: June 4

- [ ] **Create GET /api/products/flash-sales endpoint** (1 pt)
  - List active flash sales
  - Time remaining display
  - Stock remaining
  - Assignee: Backend Developer
  - Due: June 5

- [ ] **Implement discount calculation logic** (2 pts)
  - Apply discount percentage or amount
  - Calculate final price
  - Assignee: Backend Developer
  - Due: June 6

- [ ] **Create admin flash sale creation** (2 pts)
  - POST /api/admin/flash-sales
  - Validate time ranges
  - Prevent duplicate sales
  - Assignee: Backend Developer
  - Due: June 7

- [ ] **Add inventory management for sales** (2 pts)
  - Track flash sale stock separately
  - Prevent overselling
  - Alert when stock low
  - Assignee: Backend Developer
  - Due: June 8

- [ ] **Test concurrent purchase scenarios** (2 pts)
  - Multiple users buying same flash sale
  - Stock consistency
  - Race condition prevention
  - Assignee: QA Lead
  - Due: June 9

**EPIC 4 Status**: Blocking: Discount logic implemented
**Review Date**: June 9, 2026

---

### SPRINT 2 MILESTONE: Review (June 13, 2026)

**Demo Checklist**:

- ✓ Full checkout flow working (Cart → Order → Confirmation)
- ✓ Admin can manage products & orders
- ✓ All 40+ APIs implemented
- ✓ API documentation complete (Swagger UI)
- ✓ Unit test coverage: >80%
- ✓ Integration tests: >90% pass rate
- ✓ Performance: <500ms response time

**USABILITY TEST ROUND 2** (June 12-13, 2026)

- Test with 8 users
- Test functional prototype
- Collect feedback on checkout flow
- Document improvements

**Sprint 2 Retrospective** (June 13, 2026)

- Velocity tracking
- Performance metrics
- Refinements for final release

---

## PHASE 3: Integration & Testing (Week 7-8)

### Dates: June 14 - May 31, 2026

**Phase Goal**: System integration, comprehensive testing, deployment ready

#### EPIC 1: Frontend-Backend Integration

- [ ] **Test all React → API connections** (3 pts)
  - Verify all frontend calls match API contracts
  - Response data mapping
  - Error handling flows
  - Assignee: Frontend & Backend
  - Due: June 15

- [ ] **Implement CORS configuration** (1 pt)
  - Allow frontend origin
  - Handle preflight requests
  - Assignee: Backend Developer
  - Due: June 14

- [ ] **Debug API response formats** (2 pts)
  - Consistent error response format
  - Timestamp formatting
  - Decimal precision for prices
  - Assignee: Backend & QA
  - Due: June 16

- [ ] **Test error handling flows** (2 pts)
  - Network errors
  - Validation errors
  - Auth errors
  - Assignee: QA Lead
  - Due: June 17

- [ ] **Validate data consistency** (2 pts)
  - Frontend ↔ Backend ↔ Database consistency
  - No data loss in transactions
  - Assignee: QA Lead
  - Due: June 18

- [ ] **Load testing** (2 pts)
  - 50 concurrent users
  - API response time <500ms
  - Database query optimization
  - Assignee: QA Lead & Backend
  - Due: June 19

**EPIC 1 Status**: Ready for integration
**Review Date**: June 19, 2026

---

#### EPIC 2: Comprehensive Testing

- [ ] **Execute functional test suite** (2 pts)
  - 35+ manual test cases
  - All critical paths covered
  - Assignee: QA Lead
  - Due: June 20

- [ ] **Performance testing** (2 pts)
  - API response time <500ms
  - Database query performance
  - Memory usage monitoring
  - Assignee: QA Lead
  - Due: June 20

- [ ] **Security testing** (2 pts)
  - JWT token validation
  - SQL injection prevention
  - Authentication bypass attempts
  - Authorization checks
  - Assignee: Backend & QA
  - Due: June 21

- [ ] **Database transaction tests** (1 pt)
  - ACID compliance verification
  - Concurrent transaction handling
  - Assignee: Backend & QA
  - Due: June 21

- [ ] **Generate test coverage report** (1 pt)
  - JaCoCo code coverage report
  - Target: >80% backend coverage
  - Assignee: QA Lead
  - Due: June 22

- [ ] **Document critical bugs & fixes** (2 pts)
  - All critical issues resolved
  - Bug list & fixes documented
  - Assignee: QA Lead
  - Due: June 23

- [ ] **Create regression test plan** (1 pt)
  - Tests for previously fixed bugs
  - Ensures no regressions
  - Assignee: QA Lead
  - Due: June 23

**EPIC 2 Status**: All tests ready
**Review Date**: June 23, 2026

---

#### EPIC 3: Documentation & Deployment

- [ ] **Write API documentation** (2 pts)
  - Auto-generated via Swagger
  - Manual refinements
  - Request/response examples
  - Assignee: Backend Developer
  - Due: June 22

- [ ] **Create database documentation** (1 pt)
  - ER diagram (export from MySQL Workbench)
  - Table descriptions
  - Relationships explained
  - Assignee: Database Developer
  - Due: June 22

- [ ] **Write setup/deployment guide** (2 pts)
  - System requirements
  - Installation steps
  - Configuration instructions
  - Assignee: Project Lead
  - Due: June 23

- [ ] **Create troubleshooting guide** (1 pt)
  - Common issues & fixes
  - Debug procedures
  - Support contacts
  - Assignee: Project Lead
  - Due: June 24

- [ ] **Document team roles & contributions** (1 pt)
  - Who did what
  - GitHub commit logs
  - Time tracking
  - Assignee: Project Lead
  - Due: June 24

- [ ] **Prepare deployment checklist** (1 pt)
  - Pre-deployment verification
  - Post-deployment testing
  - Rollback procedures
  - Assignee: Project Lead
  - Due: June 24

- [ ] **Package for submission** (1 pt)
  - Compress all files
  - Create submission package
  - Include README
  - Assignee: Project Lead
  - Due: June 25

**EPIC 3 Status**: Documentation complete
**Review Date**: June 24, 2026

---

### FINAL MILESTONES

#### MILESTONE: Usability Testing Round 3 (June 20-21, 2026)

- Conduct testing with 15 users
- Measure System Usability Scale (SUS) score
- Target: ≥72 (industry benchmark)
- Collect detailed feedback
- Document findings
- Implement final polish

#### MILESTONE: MVP Ready (May 31, 2026)

- ✓ All features implemented
- ✓ All tests passing (≥90%)
- ✓ Documentation complete
- ✓ Zero critical bugs
- ✓ Deployed & tested
- ✓ Ready for submission

#### Final Project Retrospective (May 31, 2026)

- Team performance review
- Lessons learned
- Success metrics analysis
- Recommendations for future phases

---

## Custom Fields to Add in ClickUp

When creating tasks, use these custom fields:

1. **Sprint**: "Sprint 1", "Sprint 2", "Phase 3"
2. **Effort Points**: 1, 2, 3, 5, 8 (Fibonacci)
3. **Test Coverage %**: Auto-calculated from test reports
4. **Risk Level**: Low, Medium, High
5. **Review Status**: Not Reviewed, Reviewed, Approved
6. **Blocker**: Yes/No (if this task blocks others)

---

## Key ClickUp Views to Setup

1. **Gantt Chart** - Timeline with milestones
2. **Burndown Chart** - Sprint velocity
3. **Kanban Board** - Todo → In Progress → Review → Done
4. **Timeline** - Critical path
5. **Team Workload** - Who has capacity
6. **Progress Dashboard** - Overall project health

---

## Team Ceremonies (Add as Recurring Tasks)

- **Daily Standup**: Mon-Fri 10:00 AM (15 min)
- **Sprint Planning**: Monday 9:00 AM (Weeks starting 3, 5, 7)
- **Sprint Review**: Friday 4:00 PM (Weeks 4, 6, 8)
- **Retrospective**: Saturday 10:00 AM (After each sprint)
- **Code Review**: Every day (Before merging to main)

---

## Success Criteria Dashboard

Create a summary section showing:

- ✓ All 13 major milestones delivered on time
- ✓ 100% of 28 core features implemented
- ✓ ≥90% critical feature test pass rate
- ✓ System Usability Scale ≥72
- ✓ ≥80% of 15 test users complete tasks successfully
- ✓ ≥80% positive feedback from testing
- ✓ All documentation submitted
- ✓ Zero critical security vulnerabilities

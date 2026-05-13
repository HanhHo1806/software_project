# MIT Zone E-Commerce Backend

Complete Spring Boot backend for MIT Zone e-commerce platform, aligned with TopZone.vn features.

## Quick Start

### Prerequisites

- Java 17+
- Maven 3.8+
- MySQL 8.0+
- Git

### Installation

1. **Clone and setup database**:

```bash
# Create MySQL database
mysql -u root -p < database-setup.sql

# Install dependencies
cd backend
mvn clean install
```

2. **Configure application**:
   Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/mit_zone
spring.datasource.username=root
spring.datasource.password=your_password
jwt.secret=your-secret-key-min-32-chars
```

3. **Run application**:

```bash
mvn spring-boot:run
# API runs at: http://localhost:8080/api
# Swagger UI: http://localhost:8080/api/swagger-ui.html
```

## Project Structure

```
backend/
├── pom.xml                          # Maven configuration
├── src/main/java/com/mitzone/
│   ├── MitZoneApplication.java      # Main application class
│   ├── config/                      # Spring configurations
│   │   ├── CorsConfig.java
│   │   ├── SecurityConfig.java
│   │   └── OpenApiConfig.java
│   ├── controller/                  # REST endpoints
│   │   ├── AuthController.java
│   │   ├── ProductController.java
│   │   ├── CartController.java
│   │   ├── OrderController.java
│   │   ├── AdminController.java
│   │   └── UserController.java
│   ├── service/                     # Business logic
│   │   ├── AuthService.java
│   │   ├── ProductService.java
│   │   ├── CartService.java
│   │   ├── OrderService.java
│   │   ├── AdminService.java
│   │   └── JwtService.java
│   ├── entity/                      # JPA entities
│   │   ├── User.java
│   │   ├── Category.java
│   │   ├── Product.java
│   │   ├── ProductVariant.java
│   │   ├── Cart.java
│   │   ├── CartItem.java
│   │   ├── Order.java
│   │   ├── OrderItem.java
│   │   ├── FlashSale.java
│   │   └── Review.java
│   ├── repository/                  # Data access layer
│   │   ├── UserRepository.java
│   │   ├── ProductRepository.java
│   │   ├── CartRepository.java
│   │   ├── OrderRepository.java
│   │   └── ... (other repositories)
│   ├── dto/                         # Data Transfer Objects
│   │   ├── AuthRequestDTO.java
│   │   ├── AuthResponseDTO.java
│   │   ├── ProductDTO.java
│   │   ├── CartDTO.java
│   │   ├── OrderDTO.java
│   │   └── ApiResponseDTO.java
│   ├── security/                    # JWT & Security
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtAuthenticationFilter.java
│   │   └── UserDetailsServiceImpl.java
│   └── exception/                   # Custom exceptions
│       ├── ResourceNotFoundException.java
│       ├── BadRequestException.java
│       ├── UnauthorizedException.java
│       └── GlobalExceptionHandler.java
└── src/main/resources/
    ├── application.properties        # Application configuration
    └── database-setup.sql           # Database initialization
```

## API Endpoints

### Authentication (5 endpoints)

```
POST   /api/auth/register              # Register new user
POST   /api/auth/login                 # Login & get JWT token
POST   /api/auth/refresh-token         # Refresh JWT token
POST   /api/auth/logout                # Logout
GET    /api/auth/verify                # Verify token
```

### Products (12+ endpoints)

```
GET    /api/products                   # List products with pagination
GET    /api/products/{id}              # Get product details
GET    /api/products/search?query=     # Search products
GET    /api/products/search/suggestions # Autocomplete
GET    /api/categories                 # List categories
GET    /api/products/category/{id}     # Products by category
GET    /api/products/flash-sales       # Active flash sales
GET    /api/products/top-rated         # Popular products
```

### Shopping Cart (6 endpoints)

```
GET    /api/cart                       # Get current cart
POST   /api/cart/items                 # Add to cart
PUT    /api/cart/items/{id}            # Update quantity
DELETE /api/cart/items/{id}            # Remove from cart
POST   /api/cart/clear                 # Clear cart
```

### Orders (5 endpoints)

```
POST   /api/orders                     # Create order (Step 1)
POST   /api/orders/{id}/confirm        # Confirm shipping (Step 2)
POST   /api/orders/{id}/payment        # Process payment (Step 3)
GET    /api/orders/{id}                # Order details
GET    /api/orders                     # User's order history
```

### Admin (12+ endpoints)

```
POST   /api/admin/products             # Create product
PUT    /api/admin/products/{id}        # Update product
DELETE /api/admin/products/{id}        # Delete product
POST   /api/admin/products/bulk-upload # Bulk import
GET    /api/admin/orders               # All orders
PUT    /api/admin/orders/{id}/status   # Update order status
GET    /api/admin/dashboard/stats      # Dashboard metrics
POST   /api/admin/flash-sales          # Create flash sale
GET    /api/admin/users                # Manage users
POST   /api/admin/categories           # Create category
```

### User Account (4 endpoints)

```
GET    /api/users/profile              # Get user profile
PUT    /api/users/profile              # Update profile
PUT    /api/users/password             # Change password
GET    /api/users/orders               # User's orders
```

## Database Schema

**9 Core Tables**:

- `users` - User accounts with roles
- `categories` - Product categories
- `products` - Product catalog
- `product_variants` - Product variants (color, storage, etc)
- `flash_sales` - Time-limited promotions
- `carts` - Shopping carts
- `cart_items` - Items in cart
- `orders` - Customer orders
- `order_items` - Items in order
- `reviews` - Product reviews

## Testing

Run tests with coverage:

```bash
# Run all tests
mvn test

# Generate coverage report
mvn test jacoco:report

# View coverage report
open target/site/jacoco/index.html
```

## Key Features

✅ **Authentication & Authorization**

- JWT token-based authentication
- Role-based access control (ADMIN, CUSTOMER)
- Refresh token mechanism
- Secure password hashing (BCrypt)

✅ **Product Management**

- Full product catalog with variants
- Category hierarchies
- Advanced search & filtering
- Autocomplete suggestions
- Flash sale management

✅ **Shopping Cart**

- Add/update/remove items
- Real-time stock validation
- Cart persistence

✅ **Order Processing**

- 3-step checkout flow
- Order tracking
- Transaction consistency (ACID)
- Order status management

✅ **Admin Dashboard**

- Product CRUD operations
- Bulk product import
- Order management
- User management
- Sales analytics

✅ **API Documentation**

- Auto-generated Swagger/OpenAPI docs
- Available at `/api/swagger-ui.html`

✅ **Security**

- JWT authentication
- CORS configuration
- Input validation
- Exception handling

## Configuration

### JWT Configuration

```properties
jwt.secret=MITZoneSecretKey...       # Change in production!
jwt.expiration=86400000              # 24 hours
jwt.refresh-expiration=604800000     # 7 days
```

### CORS Configuration

```properties
cors.allowed-origins=http://localhost:5173,http://localhost:3000
cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
cors.max-age=3600
```

### Database Configuration

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/mit_zone
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

## Development

### Adding New Features

1. **Create Entity** → `src/main/java/com/mitzone/entity/`
2. **Create Repository** → `src/main/java/com/mitzone/repository/`
3. **Create DTO** → `src/main/java/com/mitzone/dto/`
4. **Create Service** → `src/main/java/com/mitzone/service/`
5. **Create Controller** → `src/main/java/com/mitzone/controller/`
6. **Write Tests** → `src/test/java/com/mitzone/`

### Code Style

- Follow Google Java Style Guide
- Use Lombok for boilerplate reduction
- Document with Javadoc
- Add `@Transactional` for database operations

## Deployment

### Build Production Package

```bash
mvn clean package -DskipTests
```

### Docker Deployment (Optional)

```dockerfile
FROM openjdk:17-slim
COPY target/mit-zone-backend-1.0.0.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Environment Variables

```bash
SPRING_DATASOURCE_URL=jdbc:mysql://mysql-host:3306/mit_zone
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=password
JWT_SECRET=your-production-secret-min-32-chars
SERVER_PORT=8080
```

## Troubleshooting

**Issue**: MySQL connection refused

```
Solution: Ensure MySQL is running: `brew services start mysql-community-server`
```

**Issue**: Port 8080 already in use

```
Solution: Change port in application.properties: `server.port=8081`
```

**Issue**: JWT token expired

```
Solution: Use refresh token endpoint: `POST /api/auth/refresh-token`
```

**Issue**: CORS errors

```
Solution: Add your frontend URL to cors.allowed-origins in application.properties
```

## Performance Optimization

- Database query indexing on frequently searched fields
- Connection pooling (HikariCP)
- N+1 query prevention with eager loading
- API response caching where applicable
- Pagination for large result sets (20 items/page default)

## Security Best Practices

- **Production JWT Secret**: Use a strong, randomly generated key (min 32 characters)
- **HTTPS Only**: Always use HTTPS in production
- **CORS Whitelist**: Only allow trusted frontend origins
- **Rate Limiting**: Consider adding rate limiting middleware
- **SQL Injection Prevention**: Use parameterized queries (JPA handles this)
- **Password Security**: Passwords hashed with BCrypt

## Team Roles & Responsibilities

- **Backend Developer**: API development, business logic
- **Database Developer**: Schema design, data management, optimization
- **QA Lead**: Testing, quality assurance, bug reporting
- **Project Lead**: Coordination, documentation, deployment

## Links & Documentation

- **GitHub**: [Your repository URL]
- **ClickUp**: [Your task management workspace]
- **API Docs**: http://localhost:8080/api/swagger-ui.html
- **Frontend**: [Frontend repository URL]

## Support & Questions

- Create GitHub issues for bugs
- Use ClickUp for task coordination
- Daily standups at 10:00 AM
- Weekly team meetings for progress review

---

**Project Start**: March 17, 2026  
**MVP Launch**: May 16, 2026  
**Status**: In Development (Sprint Phase)

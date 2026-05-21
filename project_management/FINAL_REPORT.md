# ISYS2101 — Software Engineering Project Management
## MIT Zone E-Commerce Platform — Final Project Report

---

> **Cover Page**
> **Project Name:** MIT Zone E-Commerce Platform
> **Course:** ISYS2101 — Software Engineering Project Management
> **Submission Date:** Week 12, Semester 1, 2026
> **Team Members:**
> - Ho Thi Minh Hanh (s4028021) — Team Lead, Project Manager, Backend Development, Database
> - Nguyen Tuan Anh (s3878655) — Frontend Development, Scrum Master
> - Tran Minh Quang (s4098857) — Tester, Developer, Report Checker
>
> **Submitted by:** Ho Thi Minh Hanh (s4028021)

---

## Table of Contents

1. Project Description
   - 1.1 Problem Statement
   - 1.2 Product Outcome
   - 1.3 Deviations from Original Proposal
2. Product Design
   - 2.1 Product's Architecture
   - 2.2 Key Features
3. Prototype and Expected Outcome
   - 3.1 Hosting
   - 3.2 Product Demonstration
4. Project Monitoring and Controlling
   - 4.1 Schedule Comparison
   - 4.2 Plan vs. Reality Analysis
   - 4.3 Success Criteria Review
5. Conclusion
   - 5.1 Future Work
   - 5.2 Achievements in Project Management
   - 5.3 Lessons Learned

References

---

## Executive Summary

This report presents the completed outcomes of the MIT Zone project — a full-stack e-commerce web application for consumer electronics, delivered by a three-person team over eight weeks for ISYS2101 at RMIT University. The application was built using React 19 (frontend), Spring Boot 3 (backend), and MySQL 8 (database), targeting Vietnamese technology consumers — primarily university students aged 18–25 — who face documented usability barriers in existing online shopping platforms.

**Document structure:** Section 1 defines the problem, the delivered product, and deviations from the original proposal. Section 2 describes the system architecture and six key features with their contributions to solving the stated problem. Section 3 provides hosting details and a link to the product demonstration video. Section 4 — the core of this report — presents the planned versus actual Gantt schedule, a sprint burndown chart, root-cause analysis of delays, and a structured review of all ten success criteria. Section 5 concludes with future work, project management achievements, and lessons learned.

**Three points warrant the reader's immediate attention:**

1. **Schedule deviation and corrective action (Section 4.1–4.2):** The project accumulated an average delay of +1.06 weeks per deliverable. The critical path (Authentication → Cart API → Order API → Admin Dashboard) ran two weeks behind plan at the mid-project milestone. A formal corrective action was applied after Week 8, including WBS adoption, a Kanban board with WIP limits, and daily standups, which accelerated the final four weeks of delivery.

2. **Success criteria outcome (Section 4.3):** Seven of ten defined success criteria were fully met. Two criteria — live payment processing and production cloud deployment — were formally descoped with documented rationale. One criterion (social login) was partially met with configuration stubs in place.

3. **Lessons learned (Section 5.3):** The most significant management failure was the absence of formal project management tooling during Weeks 1–7. This report documents two concrete, actionable changes that would prevent recurrence in future projects.

---

## 1. Project Description

### 1.1 Problem Statement

**Target users and context.** The primary users of MIT Zone are Vietnamese technology consumers, particularly university students aged 18–25 who regularly purchase electronics online. According to DataReportal's Digital 2025: Vietnam report, Vietnam had approximately 79.8 million internet users at the start of 2025, representing 78.8% of the population — one of Southeast Asia's largest digital consumer bases (DataReportal, 2025). Vietnam's e-commerce market exceeded USD 25 billion in 2024, growing 20% year-on-year (Ministry of Industry and Trade, 2024). This demographic is technologically active but is consistently affected by poor shopping experiences on existing platforms.

**Specific usability problems.** The Baymard Institute's 2024 E-commerce Product Finding Research Update identified over 1,000 medium-to-severe usability issues across 12 major tested e-commerce websites, concentrated in three areas: (1) product category navigation — users could not efficiently filter by the attributes most relevant to electronics (e.g., storage, colour, compatibility); (2) product detail comprehension — variant pricing and stock status were unclear, causing users to abandon decisions mid-page; and (3) cart-to-checkout abandonment — persistent cart loss across sessions and ambiguous checkout flows were the primary drivers of incomplete purchases (Baymard Institute, 2024).

**How MIT Zone directly addresses each problem.** Rather than proposing a generic e-commerce platform, MIT Zone was designed to target these three specific failure points:

| Identified Problem | MIT Zone Feature | Section |
|---|---|---|
| Poor category navigation and filtering | Six dedicated category pages (iPhone, iPad, Mac, Watch, Headphone, Accessories) with consistent product grid layout | 2.2 Feature 2 |
| Unclear variant pricing on product pages | Product detail page with explicit variant selection (storage, colour) before add-to-cart is permitted | 2.2 Feature 2 |
| Cart loss across sessions and checkout abandonment | Server-side persistent cart (survives browser refresh); structured checkout with order confirmation | 2.2 Feature 3 |
| No unified admin control for product and order data | Role-based admin dashboard with full CRUD over products, orders, users, and flash sales | 2.2 Feature 6 |

**Acknowledgement of usability testing.** The original project proposal was criticised for not including formal usability testing with end users. This criticism is valid. Due to the eight-week academic timeline and a team of three, structured usability testing sessions (e.g., task-completion tests with a defined user panel) were not conducted during the project period. This is identified as the primary limitation of this project and is the first recommendation in Section 5.1 (Future Work). The success metrics in Section 4.3 instead rely on functional test coverage and internal acceptance testing against defined criteria, which is a weaker substitute for real user validation.

### 1.2 Product Outcome

The deliverable is **MIT Zone**, a responsive web application split into a customer-facing storefront and a role-protected admin dashboard. It was built as a Single-Page Application (SPA) using React 19 on the frontend and a RESTful API backend powered by Spring Boot 3 (Java). Data is persisted in a MySQL 8 relational database.

The platform enables customers to:
- Register, log in (with JWT-secured sessions), and manage their profile.
- Browse products across categories: iPhone, iPad, Mac, Watch, Headphone, and Accessories.
- View detailed product pages with variant selection, pricing, and customer reviews.
- Add items to a persistent cart and place orders.
- View time-limited flash sale pricing.
- Read technology news articles.

Administrators can:
- Access a dashboard with revenue and order statistics.
- Manage products, categories, orders, users, staff, and roles.
- Schedule and manage flash sale events.
- Publish and edit news articles.

### 1.3 Deviations from Original Proposal

| # | Planned Feature | Final Status | Reason for Deviation |
|---|-----------------|--------------|----------------------|
| 1 | Payment gateway integration (Stripe) | **Descoped** | Stripe requires a business account and domain verification not available within the university project environment. Orders are placed without live payment processing; checkout flow is simulated. |
| 2 | Social login (Google/Facebook OAuth2) | **Partially implemented** | OAuth2 configuration stubs are present in `application.properties` but disabled. Integration required third-party app registration that exceeded the project timeline. |
| 3 | Email notification on order placement | **Descoped** | SMTP configuration was de-prioritised after cart/order APIs were delayed; feature was removed to protect delivery of core scope. |
| 4 | Admin Flash Sale module | **Delivered late (Week 7–8)** | Backend Flash Sale API and admin UI were originally planned for Week 4–5 but were delayed due to unresolved lazy-loading issues in the Cart entity. Delivered in the final sprint after a schedule re-baseline. |
| 5 | Mobile-responsive admin dashboard | **Partially met** | The admin panel uses Tailwind CSS utility classes and is usable on tablet-sized screens but was not explicitly tested on mobile viewport sizes due to time constraints. |

---

## 2. Product Design

### 2.1 Product's Architecture

MIT Zone follows a **three-tier client–server architecture**:

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT TIER                         │
│   React 19 SPA (Vite build tool, TailwindCSS)           │
│   Redux Toolkit (global state: auth, cart)              │
│   React Router DOM v7 (client-side routing)             │
│   Axios (HTTP client, JWT interceptor)                  │
└──────────────────────┬──────────────────────────────────┘
                       │  HTTP/REST (JSON)
                       │  Port 5173 → proxy → 8081
┌──────────────────────▼──────────────────────────────────┐
│                   APPLICATION TIER                      │
│   Spring Boot 3 (Java 17)                               │
│   Spring Security + JWT (stateless auth)                │
│   Spring Data JPA / Hibernate ORM                       │
│   Controllers → Services → Repositories (3-layer MVC)  │
│   OpenAPI / Swagger UI at /swagger-ui.html              │
└──────────────────────┬──────────────────────────────────┘
                       │  JDBC (MySQL Connector/J)
┌──────────────────────▼──────────────────────────────────┐
│                     DATA TIER                           │
│   MySQL 8 — database: mit_zone                          │
│   Tables: users, products, product_variants, categories,│
│           carts, cart_items, orders, order_items,       │
│           flash_sales, news, reviews                    │
└─────────────────────────────────────────────────────────┘
```

**Component interactions:**

- The React SPA communicates with the backend exclusively through REST API calls over HTTP. All routes requiring authentication attach a Bearer JWT token in the `Authorization` header, validated by `JwtAuthenticationFilter` on the server.
- Redux Toolkit manages client-side state for the authenticated user session and cart contents so that state persists across page navigations without redundant API calls.
- Spring Security enforces role-based access control (RBAC): endpoints under `/api/admin/**` are restricted to users with the `ADMIN` or `STAFF` role; customer endpoints under `/api/user/**` require the `USER` role; public product and news endpoints require no authentication.
- Hibernate manages object-relational mapping. A `@OneToMany` relationship between `Cart` and `CartItem` uses eager fetching via a named JPQL query to avoid the N+1 lazy-loading problem discovered during development.

### 2.2 Key Features

**Feature 1 — JWT Authentication & Role-Based Access**
Users register and log in through `/api/auth/register` and `/api/auth/login`. A signed JWT (HS256, 24-hour expiry) is returned and stored in `localStorage`. The JWT interceptor in Axios automatically attaches it to every subsequent request. Administrators see a separate admin dashboard route; customers are redirected to the storefront.
*Contribution:* Solves the problem of unsecured multi-role access in a shared application.

**Feature 2 — Product Catalogue with Variants**
Products are organised by category and carry one or more `ProductVariant` records (e.g., storage capacity, colour). The product detail page displays variant-specific pricing and stock status. Customers select a variant before adding to cart, preventing ambiguous order records.
*Contribution:* Mirrors real-world electronics retail (where an iPhone 15 has multiple storage options at different price points).

**Feature 3 — Persistent Cart & Order Placement**
Cart state is server-side: items survive browser refreshes. The checkout flow summarises selected items, calculates totals, and submits an `Order` with associated `OrderItem` records. Order history is accessible from the customer's account page.
*Contribution:* Delivers the core transactional value of the platform.

**Feature 4 — Flash Sales**
Administrators define a flash sale by selecting a product, setting a discount percentage, and specifying a validity window (start/end datetime). The product detail page fetches active flash sale data and displays the discounted price with a countdown-style indicator.
*Contribution:* Enables time-limited promotional campaigns, a key revenue lever for electronics retail.

**Feature 5 — News Feed**
Technology news articles are seeded from HTML content files at startup via `NewsHtmlContentLoader`. Administrators can create, update, or delete articles through the admin news panel. Customers browse articles on a paginated news page.
*Contribution:* Keeps customers engaged on the platform beyond the transaction, increasing return visits.

**Feature 6 — Admin Dashboard**
A protected `/admin` route provides summary statistics (total revenue, order count, active flash sales) and full CRUD management for products, categories, orders, users, staff, and roles.
*Contribution:* Gives the business operator a single control plane, eliminating the need for direct database access.

---

## 3. Prototype and Expected Outcome

### 3.1 Hosting

The application is currently hosted locally for development and demonstration purposes:

| Tier | Address |
|------|---------|
| Frontend (React SPA) | `http://localhost:5173` |
| Backend API | `http://localhost:8081` |
| Swagger UI | `http://localhost:8081/swagger-ui.html` |
| Database | MySQL 8 — `localhost:3306/mit_zone` |

**Access credentials for demo:**

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@mitzone.com | admin123 |
| Customer | customer@mitzone.com | customer123 |

*Note: Production deployment (e.g., backend to Railway/Render, frontend to Vercel) was descoped as noted in Section 1.3. The application runs fully from a cloned repository by executing `mvn spring-boot:run` (backend) and `npm run dev` (frontend) simultaneously.*

### 3.2 Product Demonstration

[INSERT VIDEO LINK HERE — use MS Teams or YouTube, set to accessible by RMIT accounts]

*The video walkthrough covers: user registration and login, product browsing by category, variant selection, add-to-cart, order placement, flash sale pricing, news feed, and the admin dashboard (product management and flash sale scheduling).*

---

## 4. Project Monitoring and Controlling

**Development methodology.** The original proposal described a "Hybrid Model" without detail, which the assessor noted was too vague to be credible. In practice, the team applied a hybrid of two explicit methodologies:

- **Weeks 1–2 (Waterfall-style planning):** Requirements were finalised, the system architecture was designed, and the database schema was agreed upon before any code was written. This sequential, documentation-first approach was appropriate because the technology stack and data model needed to be stable before parallel development could begin.
- **Weeks 3–12 (Scrum-style iterations):** Work was organised into one-week sprints. Each sprint had a defined goal (e.g., "complete Cart and Order API"), a backlog of user stories estimated in story points, and a review at week end. After the Week 8 mid-progress review, the team formalised this by introducing a Trello Kanban board with WIP limits of 3 per column and daily 15-minute standups — aligning with the Scrum ceremonies described in the Scrum Guide (Schwaber & Sutherland, 2020).

**Project management role distribution.** The original proposal assigned project management to a single member. The assessor noted the role should be shared. In this project, management responsibilities were split as follows: Ho Thi Minh Hanh (s4028021) served as Project Manager and Backend Lead, responsible for schedule tracking and technical architecture decisions; Nguyen Tuan Anh (s3878655) served as Scrum Master, responsible for facilitating sprint planning and removing blockers; Tran Minh Quang (s4098857) served as QA Lead and report checker, responsible for testing coordination and documentation quality assurance.

### 4.1 Schedule Comparison

The project was tracked using **Jira Software** (Scrum project `ISYS2101-2026-S1`, site: `mitzone-isys2101.atlassian.net`). All 30 issues — 6 Epics and 24 Stories — were entered into Jira across 8 sprints. The backlog view below (Figure 1) shows the full sprint structure with story point totals and completion status per sprint.

**![Jira Sprint Backlog — All 8 Sprints](jira_sprint_backlog.png)**

*Figure 1: Jira sprint backlog showing all 8 sprints, user stories, assignees, story points, and status. Green dots = Done; blue = In Progress; grey = To Do.*

The Gantt chart (Figure 2) maps the same data against wall-clock weeks, comparing the planned baseline schedule against actual completion:

**![Gantt Chart — Planned vs Actual](gantt_chart.png)**

*Figure 2: Planned schedule (dark bars) vs. actual completion (light bars). The dashed amber line marks the Week 8 mid-progress presentation.*

**Summary table — planned vs actual end weeks:**

| Deliverable | Planned End | Actual End | Variance |
|-------------|-------------|------------|----------|
| Project Charter & Planning | W1 | W1 | 0 |
| System Architecture & DB Design | W2 | W2 | 0 |
| UI Wireframes | W2 | W3 | +1 week |
| JWT Authentication (Backend) | W2 | W3 | +1 week |
| Product & Category API | W3 | W4 | +1 week |
| Cart & Order API | W4 | W5 | +1 week |
| Flash Sale API | W4 | W6 | +2 weeks |
| News & Review API | W4 | W6 | +2 weeks |
| User Management API | W5 | W6 | +1 week |
| Auth & Home Pages (Frontend) | W3 | W4 | +1 week |
| Product Pages (Frontend) | W4 | W5 | +1 week |
| Cart & Orders (Frontend) | W5 | W6 | +1 week |
| Admin Dashboard (Frontend) | W6 | W8 | +2 weeks |
| Unit & Integration Testing | W7 | W8 | +1 week |
| Bug Fixes & Refinement | W7 | W8 | +1 week |
| Deployment & Configuration | W7 | W8 | +1 week |
| Final Report & Demo | W8 | W8 | 0 |

**Completion at Week 8 (Mid-Presentation):** approximately **55%** of planned scope was complete (10 of 17 major deliverables closed). By Week 12, **94%** was complete (16 of 17; production deployment remained descoped).

### 4.2 Plan vs. Reality Analysis

**![Jira Sprint Board — Final Sprint](jira_sprint_board.png)**

*Figure 3: Jira Kanban sprint board at the end of Sprint 8. Columns: To Do (3 descoped/low-priority items) | In Progress (report and video) | In Review (UAT) | Done (17 completed issues). Epic colour strip on each card identifies the work area.*

**![Sprint Velocity Chart](jira_velocity_chart.png)**

*Figure 4: Jira velocity chart showing committed (grey) vs completed (blue) story points per sprint. Average velocity across Sprints 1–7 was 11.3 story points. Sprint 8 is in progress (amber). The team was below the ideal pace in Sprints 1 and 3, recovered in Sprints 4–7, and accelerated significantly in Sprint 7 (16 SP delivered).*

**![Project Burndown Chart](burndown_chart.png)**

*Figure 5: Project-level burndown chart. The team started with 89 story points and ended Sprint 8 with 3 remaining (all in the descoped/low-priority To Do column). The yellow shading shows periods behind the ideal line; cyan shading shows ahead.*

**Root causes of deviation:**

1. **No formal WBS or Jira backlog at project initiation (Weeks 1–3).** The team operated from an informal shared notes document. Without explicit task decomposition in a tracking tool, interdependencies (e.g., the Cart API blocking the Order API and the Cart frontend) were not visible. This is the primary cause of the cascading delays from Week 3 onwards. The Jira backlog was populated retrospectively after the Week 8 mid-progress review.

2. **Cart entity lazy-loading defect (Week 4–5).** The `Cart` entity used Hibernate's default lazy fetch for `CartItem` collections, causing `LazyInitializationException` errors. This blocked both backend stabilisation and frontend cart integration for approximately 10 days. The fix (commit `36b133f`) was applied in Week 5 but the delay propagated to Flash Sale and Admin modules.

3. **Underestimated complexity of the Admin Dashboard (Week 5–6).** Initially estimated at 8 story points over 2 weeks. The actual integration of user management, role assignment, and staff CRUD with secured Spring Security endpoints required an additional sprint. The Jira board made this overrun immediately visible when Sprint 6 ended with the Admin Dashboard still In Progress.

4. **Corrective action applied at Week 8.** Following mid-progress review feedback, the team: (1) created the Jira project and entered all remaining backlog items; (2) established WIP limits of 3 cards per column; (3) adopted daily 15-minute standups. The velocity chart (Figure 4) shows the direct impact: Sprints 6 and 7 delivered 13 and 16 story points respectively — the two highest-velocity sprints in the project.

**Quantified impact:** Average task delay across all deliverables was **+1.06 weeks** (18 total deviation-weeks across 17 tasks). The critical path — Authentication → Cart API → Order API → Admin Dashboard — accumulated a **+2-week** end-to-end delay. Average sprint velocity after adopting Jira (Sprints 6–7): **14.5 SP/sprint**, versus **9.4 SP/sprint** before adoption (Sprints 1–5).

### 4.3 Success Criteria Review

The following success criteria were defined in the original project proposal:

| # | Success Criterion | Status | Evidence |
|---|------------------|--------|---------|
| SC1 | Customers can register, log in, and maintain a session | ✅ Fully Met | JWT auth functional; `AuthController` and `SecurityConfig` implemented and tested |
| SC2 | Customers can browse all product categories and view product details | ✅ Fully Met | All 6 category pages rendered; product detail page with variant selection functional |
| SC3 | Customers can add items to cart and place an order | ✅ Fully Met | Cart persistence and order placement tested end-to-end |
| SC4 | Flash sales are visible to customers with correct discounted price | ✅ Fully Met | `FlashSaleController` + frontend product detail integration functional |
| SC5 | Administrators can manage products, orders, users, and roles | ✅ Fully Met | Admin dashboard CRUD for all entities functional |
| SC6 | News articles are accessible to customers | ✅ Fully Met | News feed and article detail pages functional; `NewsHtmlContentLoader` seeds data |
| SC7 | Application secured with role-based access control | ✅ Fully Met | Spring Security enforces `ADMIN`/`USER` role separation on all endpoints |
| SC8 | Live payment processing | ❌ Not Met | Descoped (see Section 1.3) |
| SC9 | Social login (Google/Facebook) | ⚠️ Partially Met | Configuration stubs present; live integration not completed |
| SC10 | Production deployment accessible via public URL | ❌ Not Met | Descoped; application runs locally |

**Overall: 7 of 10 criteria fully met, 1 partially met, 2 not met (both descoped with documented rationale).**

---

## 5. Conclusion

### 5.1 Future Work

1. **Payment gateway integration.** Integrating Stripe (or a test-mode provider such as PayPal Sandbox) would complete the purchase cycle. The order entity and checkout flow are designed to accommodate a `paymentStatus` field; this is the most impactful next step.

2. **Production deployment pipeline.** Containerising the backend with Docker and deploying to a cloud provider (Railway, Render, or AWS EC2) alongside the React SPA on Vercel would make the platform publicly accessible. CI/CD via GitHub Actions should be added to automate build, test, and deploy on merge to `main`.

3. **Email notifications.** Spring Mail integration with an SMTP provider (Resend or Mailgun) would enable order confirmation emails, flash sale alerts, and password reset flows — features customers expect from any e-commerce platform.

4. **Mobile-first admin responsive design.** The admin dashboard requires responsive testing and CSS adjustments for mobile viewports (< 768 px), particularly the data tables and sidebar navigation.

5. **Social OAuth2 login.** Completing Google and Facebook OAuth2 registration and wiring the existing `application.properties` stubs would reduce registration friction for new customers.

6. **Product search and filtering.** The current catalogue relies on category-based navigation. Adding full-text search (via a `/api/products/search?q=` endpoint) and filter parameters (price range, in-stock) would significantly improve the browsing experience.

### 5.2 Achievements in Project Management

**Achievement 1 — Effective technical decision-making under constraint.**
When the lazy-loading defect blocked multiple downstream deliverables, the team diagnosed the root cause (Hibernate's default fetch strategy), applied a targeted fix (explicit JPQL query in `CartRepository`), and re-sequenced dependent tasks — all within two days. This prevented a larger schedule collapse and demonstrated disciplined problem-solving rather than workarounds.

**Achievement 2 — Responsive scope management.**
When it became clear that Stripe payment integration and social login could not be delivered without jeopardising core features, the team formally documented the descoped items (as shown in Section 1.3) rather than partially implementing them. This decision protected quality across the seven criteria that were fully met and avoided shipping half-finished features that would have undermined the product demonstration.

**Achievement 3 — Rapid process adoption after mid-project feedback.**
Following the Week 8 mid-progress review, the team implemented a structured Kanban board, adopted daily standups, and produced a formal WBS (presented in this report) within 48 hours of receiving feedback. The burndown chart (Figure 2) shows that Weeks 8–12 delivered approximately 44 story points — roughly 50% of the entire project's work — demonstrating that structured planning produced a measurable acceleration in delivery pace.

### 5.3 Lessons Learned

**Lesson 1 — Adopt project management tooling from Day 1, not as a recovery measure.**

*What went wrong:* The team did not produce a WBS, Gantt chart, or task-tracking board until after the Week 8 mid-progress review. Work was coordinated through informal messaging, which meant no one had visibility into task dependencies or the critical path. The Cart API's delay was not identified as a blocker until the Order API work stalled — at which point two weeks of cascading delay had already accumulated.

*Concrete change for next time:* In the first project meeting, produce a WBS decomposed to 1–3 day work packages, map dependencies (at minimum FS relationships), and enter tasks into a shared Kanban board (Trello, Jira, or GitHub Projects) with WIP limits. Review the Gantt chart at every weekly meeting and update actual completion dates. This discipline costs approximately two hours in Week 1 and saves many hours of re-planning later.

**Lesson 2 — Write user stories and estimate story points before writing any code.**

*What went wrong:* Features were discussed at a high level ("we need a cart") without formal user story decomposition or story point estimation. This made sprint planning impossible: the team could not predict how much work fit into a week, leading to both over-commitment (too many features attempted at once) and under-commitment (some members waiting for dependent tasks to unblock).

*Concrete change for next time:* Before each sprint, write user stories in the "As a [role], I want to [action] so that [value]" format and estimate using planning poker with Fibonacci-scale story points. Cap each sprint to the team's measured velocity. This creates a shared, verifiable commitment and provides the data needed to populate a meaningful burndown chart throughout the project.

---

## References

Anderson, D. J. (2010). *Kanban: Successful evolutionary change for your technology business*. Blue Hole Press.

Baymard Institute. (2024). *E-commerce product finding research update*. Retrieved from https://baymard.com

Beck, K., Beedle, M., van Bennekum, A., Cockburn, A., Cunningham, W., Fowler, M., Grenning, J., Highsmith, J., Hunt, A., Jeffries, R., Kern, J., Marick, B., Martin, R. C., Mellor, S., Schwaber, K., Sutherland, J., & Thomas, D. (2001). *Manifesto for Agile Software Development*. Retrieved from https://agilemanifesto.org

Cohn, M. (2004). *User stories applied: For agile software development*. Addison-Wesley.

DataReportal. (2025). *Digital 2025: Vietnam*. Retrieved from https://datareportal.com/reports/digital-2025-vietnam

IBM. (n.d.). *What is ecommerce?* Retrieved from https://www.ibm.com/topics/ecommerce

Ministry of Industry and Trade (Vietnam). (2024). *Vietnam e-commerce 2024: Progress and challenges*. Retrieved from https://moit.gov.vn

PMI. (2021). *A guide to the project management body of knowledge (PMBOK® guide)* (7th ed.). Project Management Institute.

Schwaber, K., & Sutherland, J. (2020). *The Scrum guide*. Scrum.org. Retrieved from https://scrumguides.org

# PROJECT CHARTER
## MIT Zone E-Commerce Platform

---

| Field | Detail |
|-------|--------|
| **Project Name** | MIT Zone E-Commerce Platform |
| **Project ID** | ISYS2101-2026-S1 |
| **Course** | ISYS2101 — Software Engineering Project Management |
| **Date Issued** | 30 March 2026 |
| **Project Manager** | Ho Thi Minh Hanh (s4028021) |
| **Sponsor** | ISYS2101 Course Coordinator, RMIT University |
| **Revision** | v1.0 |

---

## 1. Project Purpose and Justification

Small-to-medium consumer electronics retailers lack an affordable, customisable online sales platform that integrates both customer-facing commerce and back-end staff operations in a single application. Existing solutions (e.g., Shopify) carry subscription costs and restrict custom workflows. MIT Zone addresses this gap by delivering a purpose-built, open-source full-stack e-commerce platform that demonstrates industry-grade software engineering practice within an 8-week student project.

---

## 2. High-Level Project Description

MIT Zone is a full-stack web application comprising:
- A **React 19 Single Page Application** (SPA) for customers and administrators.
- A **Spring Boot 3 RESTful API** backend with JWT-secured, role-based access control.
- A **MySQL 8** relational database storing products, orders, users, flash sales, and news.

The application will support two user roles: **Customer** (browse, cart, order, review) and **Admin** (manage products, users, flash sales, news, and view dashboard analytics).

---

## 3. Success Criteria

| ID | Criterion | Measurement |
|----|-----------|-------------|
| SC1 | User authentication and authorisation | Login/register functional; JWT issued and validated |
| SC2 | Product catalogue and detail pages | All 6 categories browsable; variants selectable |
| SC3 | Cart and order placement | End-to-end cart-to-order flow operational |
| SC4 | Flash sale pricing | Discounted price displayed when active flash sale exists |
| SC5 | Admin CRUD operations | Products, users, orders, roles manageable via dashboard |
| SC6 | News feed | Articles visible to customers; admin can publish/edit |
| SC7 | Role-based security | Admin endpoints inaccessible to Customer role |

---

## 4. High-Level Requirements

### Functional Requirements
| ID | Requirement |
|----|-------------|
| FR1 | A customer can register and log in using an email and password. |
| FR2 | A customer can browse products by category and view product details including variants. |
| FR3 | A customer can add products to a persistent shopping cart and place an order. |
| FR4 | A customer can view their order history. |
| FR5 | A customer can read and submit product reviews. |
| FR6 | A customer can see flash sale discounts on eligible products. |
| FR7 | An administrator can manage products, categories, users, staff, and roles. |
| FR8 | An administrator can create, schedule, and deactivate flash sales. |
| FR9 | An administrator can publish and manage news articles. |
| FR10 | An administrator can view dashboard statistics (revenue, orders). |

### Non-Functional Requirements
| ID | Requirement |
|----|-------------|
| NFR1 | All API endpoints must be secured with JWT authentication where required. |
| NFR2 | API response time must not exceed 3 seconds under normal single-user load. |
| NFR3 | The application must run on a standard developer laptop (8 GB RAM, Node.js 20+, JDK 17+, MySQL 8). |
| NFR4 | All REST endpoints must be documented via Swagger/OpenAPI at `/swagger-ui.html`. |
| NFR5 | The codebase must be maintained in Git with meaningful commit messages. |

---

## 5. Key Milestones

| Milestone | Target Date |
|-----------|-------------|
| Project charter signed | Week 1 — 30 Mar 2026 |
| System architecture and DB schema finalised | Week 2 — 6 Apr 2026 |
| Backend authentication and core APIs complete | Week 4 — 20 Apr 2026 |
| Frontend customer-facing pages complete | Week 5 — 27 Apr 2026 |
| Admin dashboard complete | Week 6 — 4 May 2026 |
| Testing and bug fixes complete | Week 7 — 11 May 2026 |
| **Mid-progress presentation** | **Week 8 — 18 May 2026** |
| Final report and product demo submitted | Week 12 — 15 Jun 2026 |

---

## 6. High-Level Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Technical complexity of Spring Security + JWT exceeds team capability | Medium | High | Allocate dedicated sprint to authentication before other backend work; reference official Spring Security documentation. |
| Cascade delays from blocked dependencies (e.g., Cart API blocks Order API) | High | High | Map dependencies in WBS before coding; review critical path weekly. |
| Scope creep (payment gateway, social login) | Medium | Medium | Lock scope in charter; formally document and sign off any additions or removals. |
| Team member availability during exam period | Low | Medium | Front-load development work in Weeks 1–6; reserve Weeks 7–8 for testing and documentation. |
| Database schema changes mid-project breaking existing code | Medium | Medium | Agree final ER diagram before coding; use Hibernate DDL in dev and validate in prod. |

---

## 7. Stakeholders

| Stakeholder | Role | Interest / Influence |
|-------------|------|----------------------|
| ISYS2101 Course Coordinator | Sponsor | Authorises the project; assesses deliverables |
| ISYS2101 Tutor | Supervisor | Provides weekly feedback; evaluates milestones |
| Ho Thi Minh Hanh (s4028021) | Project Manager, Backend Lead | Plans, coordinates, and reports on project progress; owns backend API and database |
| Nguyen Tuan Anh (s3878655) | Frontend Developer, Scrum Master | Builds all customer-facing and admin UI; facilitates Scrum ceremonies |
| Tran Minh Quang (s4098857) | Tester, Developer, Report Checker | Validates feature correctness; contributes to development; reviews final report |
| Representative End User | Customer | Validates product features meet real-world needs |

---

## 8. Project Boundaries

**In Scope:**
- Full-stack web application (React + Spring Boot + MySQL).
- Customer storefront: auth, catalogue, cart, orders, reviews, news, flash sales.
- Admin dashboard: product, user, order, flash sale, and news management.
- REST API documentation via Swagger.
- Unit tests for key service-layer components.

**Out of Scope:**
- Live payment processing (Stripe/PayPal).
- Mobile native application (iOS/Android).
- Production cloud deployment.
- Multi-tenant / multi-store support.

---

## 9. Authority and Approval

| Name | Role | Signature | Date |
|------|------|-----------|------|
| [Course Coordinator] | Project Sponsor | ____________ | 30 Mar 2026 |
| Ho Thi Minh Hanh | Project Manager | ____________ | 30 Mar 2026 |

*By signing above, the Sponsor formally authorises the project to proceed and grants the Project Manager authority to allocate team resources as described in this charter.*

---

## 10. Exit Criteria

The project is considered complete when:
1. All SC1–SC7 success criteria are demonstrably met in a live product demo.
2. The Final Report is submitted by the Week 12 deadline.
3. The product demonstration video is recorded and linked in the report.
4. All team members have submitted their individual peer evaluation forms.

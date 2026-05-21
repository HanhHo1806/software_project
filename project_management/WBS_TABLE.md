# Work Breakdown Structure — MIT Zone E-Commerce Platform

> Diagram: see `wbs_diagram.png`
> Rule: All WBS items are **nouns** (deliverables), not verbs.

---

## WBS Hierarchy

| WBS ID | Deliverable | Owner | Est. Effort | Notes |
|--------|-------------|-------|-------------|-------|
| **1.0** | **MIT Zone E-Commerce Platform** | All | 8 weeks | Root deliverable |
| **1.1** | **Project Management** | Hanh | | |
| 1.1.1 | Project Charter | Hanh | 0.5 day | Signed by sponsor |
| 1.1.2 | WBS & Gantt Schedule | Hanh | 1 day | MS Project or equivalent |
| 1.1.3 | Risk Register | Hanh | 0.5 day | Reviewed weekly |
| 1.1.4 | Meeting Minutes | All | Ongoing | Each weekly standup |
| **1.2** | **System Design** | Hanh | | |
| 1.2.1 | System Architecture Diagram | Hanh | 1 day | 3-tier diagram |
| 1.2.2 | Database Schema (ER Diagram) | Hanh | 1 day | MySQL tables |
| 1.2.3 | UI Wireframes | Anh | 2 days | Per major page |
| **1.3** | **Backend Development** | Hanh | | |
| 1.3.1 | Authentication Service | Hanh | 3 days | JWT, Spring Security |
| 1.3.2 | Product & Category API | Hanh | 4 days | CRUD endpoints |
| 1.3.3 | Cart & Order API | Hanh | 4 days | Persistent cart, order placement |
| 1.3.4 | Flash Sale API | Hanh | 2 days | Scheduling, discount calc |
| 1.3.5 | News & Review API | Hanh | 2 days | Paginated news, review CRUD |
| 1.3.6 | User Management API | Hanh | 2 days | Admin user/role endpoints |
| **1.4** | **Frontend Development** | Anh | | |
| 1.4.1 | Authentication Pages | Anh | 2 days | Login, Register |
| 1.4.2 | Product Pages | Anh | 4 days | Category pages, detail page, variants |
| 1.4.3 | Cart & Order Pages | Anh | 3 days | Cart, checkout, order history |
| 1.4.4 | Admin Dashboard | Anh | 5 days | All admin CRUD panels |
| **1.5** | **Testing & Quality Assurance** | Quang | | |
| 1.5.1 | Unit Tests | Quang | 2 days | Service layer (Vitest + JUnit) |
| 1.5.2 | Integration Tests | Quang | 2 days | API end-to-end (MSW, Postman) |
| 1.5.3 | User Acceptance Testing | Quang | 1 day | Walk-through against success criteria |
| **1.6** | **Deployment & Project Closure** | Hanh | | |
| 1.6.1 | Deployment Configuration | Hanh | 1 day | Local run guide / Docker compose |
| 1.6.2 | Final Report | Quang | 3 days | Per course template; report checker role |
| 1.6.3 | Product Demo Video | All | 1 day | 5–10 min walkthrough recording |

---

## Story Points by Feature Area

| Area | User Stories | Story Points |
|------|-------------|-------------|
| Authentication | 3 | 8 |
| Product Catalogue | 5 | 13 |
| Cart & Orders | 4 | 13 |
| Flash Sales | 3 | 8 |
| News & Reviews | 3 | 8 |
| Admin Dashboard | 6 | 21 |
| Testing & QA | 3 | 8 |
| Deployment & Docs | 2 | 5 |
| **TOTAL** | **29** | **89** |

---

## Selected User Stories

| ID | User Story | Story Points |
|----|-----------|-------------|
| US01 | As a customer, I want to register with my email and password so that I can access my account and order history. | 3 |
| US02 | As a customer, I want to log in and remain logged in across pages so that I do not need to authenticate on every visit. | 2 |
| US03 | As a customer, I want to browse products by category so that I can find items relevant to my interests quickly. | 2 |
| US04 | As a customer, I want to view a product's detail page and select a variant (e.g., storage, colour) so that I add the exact item I want to my cart. | 3 |
| US05 | As a customer, I want to add products to my cart so that I can purchase multiple items in one order. | 3 |
| US06 | As a customer, I want to place an order and receive a confirmation so that I know my purchase was successful. | 5 |
| US07 | As a customer, I want to see flash sale prices on eligible products so that I can take advantage of time-limited discounts. | 3 |
| US08 | As a customer, I want to read technology news articles so that I stay informed about the products I purchase. | 2 |
| US09 | As a customer, I want to leave a star rating and written review on a product so that other customers can benefit from my experience. | 3 |
| US10 | As an admin, I want to add, edit, and delete products so that the catalogue stays accurate and up to date. | 5 |
| US11 | As an admin, I want to manage user accounts and assign roles so that I can control who has staff or admin access. | 5 |
| US12 | As an admin, I want to create and schedule flash sale events so that I can run promotional campaigns without manual price changes. | 5 |
| US13 | As an admin, I want to view all orders and update their status so that customers receive accurate fulfilment information. | 3 |
| US14 | As an admin, I want to publish and edit news articles so that customers have fresh content to read on the platform. | 3 |

---

## RAM — Responsibility Assignment Matrix

| WBS Item | Hanh — PM / Backend | Anh — Frontend / SM | Quang — Tester / Dev |
|----------|:-------------------:|:-------------------:|:--------------------:|
| 1.1.1 Project Charter | R/A | I | I |
| 1.1.2 WBS & Schedule | R/A | C | C |
| 1.2.1 Architecture Diagram | R/A | C | I |
| 1.2.2 DB Schema | R/A | I | I |
| 1.2.3 UI Wireframes | A | R | C |
| 1.3.1 Auth Service | R/A | C | I |
| 1.3.2 Product API | R/A | I | C |
| 1.3.3 Cart & Order API | R/A | I | C |
| 1.3.4 Flash Sale API | R/A | I | C |
| 1.3.5 News & Review API | R/A | I | C |
| 1.3.6 User Mgmt API | R/A | I | C |
| 1.4.1 Auth Pages | C | R/A | I |
| 1.4.2 Product Pages | C | R/A | I |
| 1.4.3 Cart & Order Pages | C | R/A | I |
| 1.4.4 Admin Dashboard | C | R/A | I |
| 1.5.1 Unit Tests | C | C | R/A |
| 1.5.2 Integration Tests | C | C | R/A |
| 1.5.3 User Acceptance Testing | A | C | R |
| 1.6.1 Deployment | R/A | C | I |
| 1.6.2 Final Report | A | C | R |
| 1.6.3 Demo Video | A | R | C |

**Key:** R = Responsible, A = Accountable, C = Consulted, I = Informed

**Team:**
- **Hanh** — Ho Thi Minh Hanh (s4028021), Project Manager, Backend Lead, Database
- **Anh** — Nguyen Tuan Anh (s3878655), Frontend Developer, Scrum Master
- **Quang** — Tran Minh Quang (s4098857), Tester, Developer, Report Checker

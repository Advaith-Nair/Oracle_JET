Full Stack Supplier Portal (ERP Extension)
By Advaith Nair

Architecture
Microservices / 3-Tier Distributed System

Summary
This project is a fully functional, containerized Enterprise Resource Planning (ERP) extension designed to manage supplier invoices. It demonstrates a modern "Cloud Native" architecture by decoupling the Frontend (Oracle JET) from the Backend (Java Helidon) and ensuring data persistence via a SQL database. The entire system is orchestrated via Docker Compose for one-click deployment.
Tech Stack
Layer Technology Purpose
Frontend Oracle JET (v15+) Enterprise UI components, Knockout.js binding, Responsive Design.
Backend Helidon MP (Java 21) MicroProfile framework for building RESTful Microservices.
Database H2 Database Embedded SQL database accessed via JPA/Hibernate.
Web Server NGINX Serving static frontend assets in production.
DevOps Docker & Compose Containerization and orchestration.
Build Tools Maven, NPM Dependency management and compilation.

---

System Architecture
The application follows a strict 3-Tier Architecture:

1. Client Layer (Port 8000): An NGINX container serving the Single Page Application (SPA). It communicates asynchronously with the API layer via HTTP Fetch.
2. Application Layer (Port 8080): An OpenJDK container running the Helidon MP server. It handles business logic, validation, and CORS security.
3. Data Layer (Volume Mapped): A file-based SQL database managed by Hibernate ORM, persisting data to the host machine to survive container destruction.

Development Lifecycle
Phase 1: Frontend Engineering (Oracle JET)
• Initialization: Scaffolded the application using the Oracle JET CLI (navdrawer template).
• UI Construction: Built a responsive Dashboard using oj-table for data grids and oj-chart for real-time visualization (Pie Chart).
• Reactivity: Implemented Knockout.js Observables to ensure the Chart updates instantly whenever table data changes.
• Logic: Implemented a client-side "Search Engine" to filter vendors and a computed "Grand Total" footer.
• Challenge Solved: Fixed critical binding context crashes in the Table Templates by implementing "Safe Mode" event listeners (on-click vs on-oj-action) and decoupling data binding.
Phase 2: Backend Engineering (Helidon MP)
• API Design: Created a RESTful Controller (InvoiceResource.java) supporting the full CRUD lifecycle (GET, POST, PUT, DELETE).
• Data Modeling: Designed the Invoice POJO to strictly define data types (Double for currency, String for IDs).
• Security: Implemented a custom CORS Filter (CorsFilter.java) to allow the Frontend (Port 8000) to communicate with the Backend (Port 8080) across domains.
• Challenge Solved: Overcame Maven pathing issues caused by whitespace in the Windows username by utilizing a temporary local repository override (-Dmaven.repo.local).
Phase 3: Integration (The Handshake)
• Network Logic: Replaced local mock data with fetch() API calls.
• Async UI: Implemented "Loading States" (Spinners and Disabled Buttons) to handle network latency gracefully.
• Synchronization: Configured the logic to ensure the UI only updates after the Server returns a 200 OK or 201 Created response.
Phase 4: Persistence (Database)
• ORM Setup: Integrated Hibernate and Jakarta Persistence into the Helidon build.
• Configuration: Configured microprofile-config.properties and persistence.xml to auto-generate SQL tables from Java Classes (@Entity).
• Transactional Logic: Refactored the Controller to use EntityManager, ensuring ACID compliance for Creates and Deletes.
• Result: Data now survives server restarts and crashes.
Phase 5: DevOps & Deployment (Docker)
• Containerization: Wrote multi-stage Dockerfiles for both services.
o Backend: OpenJDK 21 Slim image.
o Frontend: NGINX Alpine image.
• Orchestration: Created docker-compose.yml to define networking (app-network) and storage volumes (./backend-data).
• Challenge Solved: Debugged Docker Desktop "500 Internal Server Error" on Windows via system pruning and hard resets.

Key Features Delivered

1. CRUD Operations: Users can Create, Read, Edit, and Delete invoices.
2. Live Visualization: Spend Summary Pie Chart updates automatically upon data changes.
3. Smart Filtering: Real-time search bar filters both the Table and the Chart simultaneously.
4. Visual Polish:
   o Automatic Currency Formatting (USD).
   o Color-coded Status Badges (Green=Paid, Red=Rejected).
5. Resilience: System automatically recovers data after shutdown via Docker Volumes.

How to Run
Prerequisites: Docker Desktop installed.

1. Navigate to the project root:
2. Launch the entire stack:
   docker-compose up -d
3. Access the Application:
   o Dashboard: http://localhost:8000
   o API Endpoint: http://localhost:8080/invoices

Future Roadmap
• Security: Implement JWT Authentication (Login screen).
• Validation: Server-side input validation (e.g., prevent negative amounts).
• Logging: Integrate SLF4J for production-grade logging.
• Testing: Add JUnit integration tests for the API.

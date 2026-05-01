# Customer Management System (CMS)

This is a comprehensive Customer Management System built as a technical assignment.

## Architecture
The application is structured into two main directories:
- `backend/`: A Spring Boot Java 8 Application providing RESTful APIs.
- `frontend/`: A React + Vite Application styled with Tailwind CSS.

### Backend Architecture
- **Controller Layer:** Handles incoming HTTP requests and routes them.
- **Service Layer:** Contains business logic (e.g. `CustomerService`).
- **Data Access / Repository Layer:** Uses Spring Data JPA for abstracting MariaDB queries.
- **Entity Layer:** Maps to database tables (Customer, Address, Mobile, FamilyMember, City, Country).

### Database Design
- `customer`: Main entity storing NIC, DOB, and Name.
- `customer_address`: 1-to-many relationship with Customer. Links to `city`.
- `customer_mobile`: 1-to-many relationship with Customer.
- `customer_family_member`: Many-to-many self-referencing relationship mapping customers to family members.
- `city` and `country`: Master data tables.

## Requirements
- Java 8
- Node.js & npm
- MariaDB
- Maven

## How to Run

### Database Setup
1. Execute the `database.sql` script located in the root directory to create the `cms_db` and insert master data.

### Backend
1. Open terminal and navigate to `backend/` folder.
2. Ensure your `application.properties` credentials match your MariaDB setup.
3. Run `mvn spring-boot:run` to start the application on `http://localhost:8080`.

### Frontend
1. Open a new terminal and navigate to `frontend/` folder.
2. Run `npm install` to ensure all dependencies are installed.
3. Run `npm run dev` to start the development server.

## Features implemented
- Create, Update, View Customer and List Customers in a Table.
- Bulk Upload using Excel files processing asynchronously to handle timeouts and memory usage.
- Tailwind CSS UI with responsive layout.

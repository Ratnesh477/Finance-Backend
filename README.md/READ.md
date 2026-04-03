# Finance Data Processing & Access Control Backend

## Project Overview

This project is a backend system for a finance dashboard that manages financial records, user roles, and access control. It provides APIs for handling transactions and generating summary insights for dashboard visualization.

The system is designed with a focus on clean architecture, role-based access, and efficient data processing.

## Features

### User & Role Management

* Create and manage users
* Assign roles: **Viewer, Analyst, Admin**
* Control access based on roles
* Active/Inactive user handling

### Financial Records

* Create, update, delete financial records
* Fields include:

  * Amount
  * Type (Income / Expense)
  * Category
  * Date
  * Notes
* Filtering support:

  * By type
  * By category
  * By date range

### Dashboard APIs

* Total Income
* Total Expenses
* Net Balance
* Category-wise totals
* Recent transactions
* Monthly trends (optional enhancement)

### Access Control

* Role-based authorization using middleware
* Admin: Full access
* Analyst: Read + analytics
* Viewer: (restricted or read-only if implemented)

### Validation & Error Handling

* Input validation for requests
* Proper HTTP status codes
* Error handling for invalid operations

---

## Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Authentication:** JWT (JSON Web Tokens)
* **Tools:** VS Code, Thunder Client

---

## Project Structure

```
finance-backend/
│
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   └── app.js
│
├── config/
│   └── db.js
│
├── .env
├── package.json
└── README.md
```

---

## Setup Instructions

### 1. Clone Repository

```
git clone <your-repo-link>
cd finance-backend
```

### 2. Install Dependencies

```
npm install
```

### 3. Configure Environment Variables

Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Run the Server

```
npm run dev
```

Server will start at:

```
http://localhost:5000
```

---

## Authentication

### Register

```
POST /api/auth/register
```

### Login

```
POST /api/auth/login
```

Returns JWT token.

Use token in headers:

```
Authorization: Bearer <token>
```

---

## API Endpoints

### Users

* `POST /api/auth/register`
* `POST /api/auth/login`

---

### Records

* `POST /api/records` (Admin)
* `GET /api/records` (Admin, Analyst)
* `PUT /api/records/:id` (Admin)
* `DELETE /api/records/:id` (Admin)

#### Filters:

```
/api/records?type=income
/api/records?category=food
/api/records?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
```

---

### Dashboard

* `GET /api/dashboard` (Admin, Analyst)

Returns:

* Total income
* Total expenses
* Net balance
* Category totals
* Recent transactions

---

## Role-Based Access

| Role    | Permissions              |
| ------- | ------------------------ |
| Viewer  | View only (optional)     |
| Analyst | Read records + dashboard |
| Admin   | Full access              |

---

## Assumptions

* Authentication is JWT-based
* Only Admin can modify records
* Soft delete is used for records
* Viewer role has limited or no write access

---

## Optional Enhancements

* Pagination for records
* Search functionality
* Monthly analytics
* API documentation (Swagger)
* Unit testing

---

## Design Decisions

* Used MVC structure for separation of concerns
* Middleware-based role authorization for flexibility
* MongoDB aggregation for efficient analytics
* Soft delete to preserve historical data

---

## Submission Notes

This project focuses on:

* Clean backend architecture
* Logical API design
* Role-based access control
* Data aggregation for dashboard insights

The implementation prioritizes clarity, maintainability, and correctness over unnecessary complexity.

---

## Conclusion

This backend demonstrates a scalable and structured approach to building a finance dashboard system with proper access control and data processing capabilities.

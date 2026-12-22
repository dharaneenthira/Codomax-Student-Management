# Student Management REST API

**Codomax Digital Solutions – Week 3 Internship Task**

A production-structured RESTful backend API built with **Node.js**, **Express.js**, and **MySQL (`mysql2/promise`)** to manage student registrations, search, updates, and deletions, integrated with the Week 2 React Student Management Dashboard.

---

## Objectives

- Build a clean, layered REST API following MVC/service-model separation (`routes`, `controllers`, `models`, `config`, `middleware`).
- Use **MySQL connection pooling** with parameterized queries to prevent SQL injection.
- Enforce strict input validation, duplicate checks (`student_id`, `email`), and standard HTTP status codes (`200`, `201`, `400`, `404`, `409`, `500`).
- Provide a health-check endpoint (`GET /api/health`) reporting server and MySQL connectivity.
- Include a complete Postman collection and SQL setup script for reproducible local setup.

---

## Technologies Used

- **Node.js** & **Express.js** (REST API server)
- **MySQL** & **`mysql2/promise`** (Connection pooling + parameterized SQL)
- **CORS** (`cors`) & **Environment Variables** (`dotenv`)
- **Postman** (API testing collection)

---

## Project Architecture & Folder Structure

```text
student-management-api/
├── config/
│   └── db.js                        # MySQL connection pool & health check
├── controllers/
│   └── studentController.js         # Request validation & business logic
├── middleware/
│   └── errorHandler.js              # 404 & centralized error handling
├── models/
│   └── studentModel.js              # Parameterized SQL queries
├── postman/
│   └── student-api-collection.json  # Ready-to-import Postman collection
├── routes/
│   └── studentRoutes.js             # Express route definitions
├── sql/
│   └── schema.sql                   # Database & table creation SQL
├── .env                             # Local environment variables (gitignored)
├── .env.example                     # Sample environment variables template
├── .gitignore
├── package.json
├── README.md
└── server.js                        # Express app entry point
```

---

## MySQL Installation & Database Setup

1. Install **MySQL Server** (8.x recommended) and start the MySQL service.
2. Open MySQL CLI or MySQL Workbench and run `sql/schema.sql`:

```sql
CREATE DATABASE IF NOT EXISTS student_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE student_management;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id VARCHAR(30) NOT NULL UNIQUE,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(15) DEFAULT NULL,
  gender VARCHAR(20) DEFAULT NULL,
  department VARCHAR(100) DEFAULT NULL,
  year_of_study VARCHAR(20) DEFAULT NULL,
  date_of_birth DATE DEFAULT NULL,
  address TEXT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## Environment Variable Configuration

Copy `.env.example` to `.env` and fill in your local MySQL credentials:

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management
DB_CONNECTION_LIMIT=10
```

> Never commit `.env` or real database passwords to GitHub.

---

## Installation & Startup

```bash
cd student-management-api
npm install
npm start
```

For auto-reload during development:

```bash
npm run dev
```

The server starts on `http://localhost:5000` by default.

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server & MySQL connectivity status |
| `GET` | `/api/students` | Retrieve all students |
| `GET` | `/api/students/search?query=value` | Search by name, student_id, email, or department |
| `GET` | `/api/students/:id` | Retrieve a student by numeric `id` |
| `POST` | `/api/students` | Register a new student |
| `PUT` | `/api/students/:id` | Update an existing student |
| `DELETE` | `/api/students/:id` | Delete a student |

### Example Request (`POST /api/students`)

```json
{
  "student_id": "CDX-2026-101",
  "full_name": "Meera Sundaram",
  "email": "meera.sundaram@codomax.edu",
  "phone": "+91 98765 01234",
  "gender": "Female",
  "department": "Computer Science Engineering",
  "year_of_study": "Second Year",
  "date_of_birth": "2006-05-14",
  "address": "12 Lake View Road, Chennai, Tamil Nadu 600001"
}
```

### Example Response (`201 Created`)

```json
{
  "success": true,
  "message": "Student registered successfully.",
  "data": {
    "id": 1,
    "student_id": "CDX-2026-101",
    "full_name": "Meera Sundaram",
    "email": "meera.sundaram@codomax.edu",
    "phone": "+91 98765 01234",
    "gender": "Female",
    "department": "Computer Science Engineering",
    "year_of_study": "Second Year",
    "date_of_birth": "2006-05-14",
    "address": "12 Lake View Road, Chennai, Tamil Nadu 600001",
    "created_at": "2026-12-22T05:30:00.000Z",
    "updated_at": "2026-12-22T05:30:00.000Z"
  }
}
```

---

## Postman Testing Instructions

1. Open Postman and click **Import**.
2. Select `postman/student-api-collection.json`.
3. Verify the `baseUrl` collection variable is set to `http://localhost:5000`.
4. Run **1. Health Check** first to confirm the server and MySQL are connected, then test **Create**, **Get All**, **Get By ID**, **Search**, **Update**, and **Delete**.

---

## Error Handling & Status Codes

- `200 OK` — Successful retrieval, search, update, or deletion
- `201 Created` — Student created successfully
- `400 Bad Request` — Missing required fields, invalid email/phone/date, or malformed JSON
- `404 Not Found` — Student record or route not found
- `409 Conflict` — Duplicate `student_id` or `email`
- `500 Internal Server Error` / `503 Service Unavailable` — Unexpected server or database connection error

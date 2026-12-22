# Codomax Student Registration & Management System

A responsive, modern Student Registration and Management Dashboard built with **React.js**, **Vite**, **CSS3**, and **Browser LocalStorage** as part of the **Codomax Digital Solutions Internship — Week 2 Task**.

---

## Project Overview

The **Codomax Student Registration & Management System** is a client-side academic administration web application designed to streamline student onboarding, record maintenance, and enrollment monitoring. Built with modular functional React components and custom hooks, it delivers real-time analytics, strict form validation, multi-criteria search and filtering, confirmation dialogs, toast notifications, and automatic LocalStorage persistence without requiring a backend server.

---

## Objectives

- Design an intuitive, real-world Student Administration Dashboard with clear visual hierarchy.
- Implement complete CRUD (Create, Read, Update, Delete) workflows for student records.
- Enforce client-side data integrity with field-level validation and unique Student ID checks.
- Support instant combined search and multi-filter queries (Department, Year of Study, and Record Type).
- Persist student data safely in browser `localStorage`, including graceful handling of empty or malformed stored data.
- Clearly distinguish initial demonstration sample data from live user registrations.
- Deliver a responsive layout across desktop, laptop, tablet, and mobile viewports.

---

## Technologies Used

- **React 19** (Functional Components, `useState`, `useEffect`, `useMemo`, Custom Hooks)
- **Vite** (Fast development server and optimized production bundler)
- **JavaScript (ES6+)**
- **HTML5 / JSX**
- **CSS3** (CSS Custom Properties, Flexbox, CSS Grid, Responsive Card-Table Layout)
- **Lucide React** (Crisp UI iconography)
- **Browser LocalStorage** (Automatic client-side persistence)

---

## Main Features

### 1. Dynamic Overview Dashboard
- **Total Registered Students** KPI with breakdown of official vs. sample records.
- **Department-Wise Enrollment** across all 6 engineering departments with percentage bars and click-to-filter navigation.
- **Recent Student Registrations** feed with quick View and Edit shortcuts.
- **Quick Registration** and **Manage Students** action buttons.

### 2. Complete Student Registration & Validation
- Captures all 9 required fields: **Student ID**, **Full Name**, **Email Address**, **Phone Number**, **Gender**, **Department**, **Year of Study**, **Date of Birth**, and **Address**.
- Validates mandatory inputs, email format, 10–15 digit phone numbers, date-of-birth age constraints, dropdown selections, and case-insensitive **Student ID uniqueness**.
- Prevents invalid submissions, highlights field errors inline, clears the form on successful registration, and triggers toast notifications.

### 3. Student Management Directory
- Structured 7-column student table (**Student ID, Student Name, Email, Phone, Department, Year, Actions**) that transforms into readable cards on mobile devices.
- **View Details Modal** displaying all student attributes and registration status.
- **Edit Mode** that pre-populates the registration form, validates updates, prevents Student ID collisions, and updates the table and dashboard immediately.
- **Delete Confirmation Dialog** protecting against accidental deletions.
- Distinct empty states for an empty registry vs. zero search/filter matches.

### 4. Combined Search & Filtering
- Real-time search across **Student ID**, **Student Name**, **Email**, and **Department**.
- Filter by **Department**, **Year of Study**, and **Record Type** (`All Records`, `Official Only`, `Sample Only`).
- One-click **Reset Filters** control.

### 5. Sample Data Separation & LocalStorage Resilience
- Seeds 5 clearly labeled `Sample` records on first load so evaluators can test immediately.
- Users can clear sample records at any time with **Clear Sample Data** or reload them when the directory is empty.
- Safely parses `localStorage` inside `try/catch` blocks so corrupted or unexpected values never crash the application.

---

## Project Folder Structure

```text
Codomax-Student-Management/
├── public/
├── src/
│   ├── components/
│   │   ├── ConfirmDialog.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   ├── StudentDetails.jsx
│   │   ├── StudentForm.jsx
│   │   ├── StudentTable.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── sampleStudents.js
│   ├── hooks/
│   │   └── useStudents.js
│   ├── utils/
│   │   └── validation.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

## Installation Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/dharaneenthira/Codomax-Student-Management.git
   cd Codomax-Student-Management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

---

## How to Run the Project

- **Start the development server**
  ```bash
  npm run dev
  ```
  Open the local URL shown in your terminal (typically `http://localhost:5173`).

- **Run linter**
  ```bash
  npm run lint
  ```

- **Build for production**
  ```bash
  npm run build
  ```

- **Preview production build locally**
  ```bash
  npm run preview
  ```

---

## Application Screenshots

> Add screenshots of your running application in a `docs/screenshots/` folder before publishing if desired:

- **Dashboard Overview:** `docs/screenshots/dashboard.png` — KPI cards, department breakdown, and recent registrations.
- **Student Registration Form:** `docs/screenshots/registration-form.png` — Validated 9-field registration and edit workflow.
- **Student Directory & Search:** `docs/screenshots/student-directory.png` — Searchable and filterable table with View, Edit, and Delete actions.
- **Student Details & Delete Dialog:** `docs/screenshots/modals.png` — Full detail modal and destructive action confirmation dialog.

---

## Future Enhancements

- Export student directory records to CSV / PDF reports.
- Bulk CSV student import with duplicate-ID conflict resolution.
- Dark / Light theme switcher persisted in `localStorage`.
- Sorting by column headers and client-side pagination for large cohorts.
- Role-based authentication (JWT) for admin staff.

---

## Full-Stack Backend & Deployment (Module 3 & 4)

The React frontend is integrated with the **Node.js + Express.js + MySQL** REST API located in `student-management-api/` via `src/services/studentApi.js` (`http://localhost:5000/api`).

### 1. Database Setup (MySQL)
1. Start your local MySQL Server (`3306`).
2. Run `student-management-api/sql/schema.sql` in MySQL Workbench or CLI to create the `student_management` database and `students` table.

### 2. Backend Setup (`student-management-api`)
```bash
cd student-management-api
npm install
```
Configure `student-management-api/.env` (never commit `.env`):
```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management
```
Start the backend:
```bash
npm start
```

### 3. API Endpoints
- `GET /api/health` — Server & MySQL connectivity check
- `GET /api/students` — Retrieve all students
- `GET /api/students/search?query=value` — Search by ID, name, email, or department
- `GET /api/students/:id` — Retrieve a single student
- `POST /api/students` — Register a new student
- `PUT /api/students/:id` — Update a student
- `DELETE /api/students/:id` — Delete a student

### 4. Postman Testing
Import `student-management-api/postman/student-api-collection.json` into Postman with `baseUrl` set to `http://localhost:5000`.

### 5. Deployment Guide
- **MySQL Database:** Provision a managed MySQL instance (e.g., Railway, PlanetScale/Aiven, or AWS RDS), run `student-management-api/sql/schema.sql`, and enable TLS (`DB_SSL=true`).
- **Node.js Backend:** Deploy `student-management-api/` to Render, Railway, or a VPS. Set `PORT`, `CLIENT_ORIGIN` (your deployed frontend URL), `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `DB_SSL=true` in the host's environment variables.
- **React Frontend:** Deploy the root Vite app to Vercel or Netlify. Set `VITE_API_URL=https://your-backend-domain.com/api` in the frontend host's environment variables and run `npm run build` (output: `dist/`).

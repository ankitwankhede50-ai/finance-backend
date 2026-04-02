# Finance Backend API

## Overview

This project is a backend system designed to manage financial data such as income and expenses. It supports different user roles and provides summary APIs for dashboard insights.

The focus of this project is on clean backend design, proper data handling, and role-based access control.

---

## Tech Stack

* Node.js
* Express.js
* MongoDB (Atlas)
* Mongoose

---

## Features

### User Management

* Create users with roles (viewer, analyst, admin)
* Fetch users with optional filtering
* Manage user status

### Financial Records

* Add financial records (income/expense)
* Fetch records with filtering (type, category)
* Delete records

### Dashboard APIs

* Total income
* Total expenses
* Net balance
* Category-wise summary

### Access Control

* Role-based access implemented using middleware
* Only admin can create or delete records
* Viewer and analyst have read-only access

---

## API Endpoints

### User APIs

* POST /api/users/create
* GET /api/users

### Record APIs

* POST /api/records/add
* GET /api/records
* GET /api/records/summary
* GET /api/records/category-summary
* DELETE /api/records/:id

---

## How to Run

1. Clone the repository:
   git clone <your-repo-link>

2. Install dependencies:
   npm install

3. Create a `.env` file and add:
   MONGO_URI=your_mongodb_connection_string

4. Run the server:
   npm run dev

---
## Frontend

A simple React-based UI is included to interact with backend APIs:
- Create users
- Add financial records
- View dashboard summary

Run frontend:
cd frontend
npm install
npm run dev

## Assumptions

* Authentication is simulated using request headers (role passed manually)
* Focus is on backend logic rather than UI
* Basic validation is implemented

---

## Future Improvements

* Add JWT authentication
* Add update record API
* Add pagination
* Add monthly analytics

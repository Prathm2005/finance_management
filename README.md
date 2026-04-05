# 💰 Finance Dashboard Backend

## 📌 Overview

This project is a backend system for a Finance Dashboard that allows users to manage financial records such as income and expenses. It demonstrates backend development concepts including API design, role-based access control, data modeling, and secure authentication.

The system supports multiple user roles and provides summary-level analytics for dashboard usage.

---

## 🚀 Features

* 🔐 User Authentication using JWT
* 👤 Role-Based Access Control (Admin, Analyst, Viewer)
* 💰 CRUD Operations for Financial Records
* 📊 Dashboard Summary APIs (Income, Expense, Balance)
* 🔍 Filtering records by type and category
* ⚠️ Input validation and error handling

---

## 👤 User Roles

| Role    | Permissions                                                |
| ------- | ---------------------------------------------------------- |
| Admin   | Full access (create, update, delete records, manage users) |
| Analyst | View records and access analytics                          |
| Viewer  | Read-only access                                           |



## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT (Authentication)
* bcrypt (Password Hashing)



## 📂 Project Structure

finance-backend/
│── server.js
│── config/
│── models/
│── routes/
│── controllers/
│── middleware/
│── utils/


## 📡 API Endpoints

### 🔹 Authentication

* POST `/api/users/register`
* POST `/api/users/login`

### 🔹 Financial Records

* POST `/api/records` (Admin only)
* GET `/api/records`
* DELETE `/api/records/:id` (Admin only)

### 🔹 Dashboard

* GET `/api/records/summary`



## 📊 Sample Response (Summary API)

{
"totalIncome": 5000,
"totalExpense": 2000,
"balance": 3000
}



## 🔐 Access Control

* Viewer → Can only view data
* Analyst → Can view records and analytics
* Admin → Full control over system



## ⚠️ Validation & Error Handling

* Ensures required fields are provided
* Returns appropriate HTTP status codes
* Handles unauthorized access
* Prevents invalid operations



## 📌 Assumptions

* JWT is used for authentication
* Each user manages their own financial records
* Role-based permissions are enforced at backend level



## ⭐ Future Enhancements

* Pagination for large datasets
* Category-wise analytics
* Monthly/weekly trends
* Frontend dashboard integration (React)
* Deployment on cloud


## 👨‍💻 Author

Prathmesh Malunjkar

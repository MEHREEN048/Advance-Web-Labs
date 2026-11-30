# Securing a Profile Update API

A full-stack authentication and profile update application built with **React**, **Node.js**, **Express**, **MySQL**, and **JWT (JSON Web Tokens)**.

## Features
- **User Registration (`POST /register`):** Hashes passwords securely using `bcryptjs` before storing them in MySQL.
- **User Login (`POST /login`):** Verifies user credentials and issues a signed JWT valid for 1 hour.
- **JWT Verification Middleware (`verifyToken`):** Protects private routes by validating the `Authorization` header.
- **Secure Profile Update (`PUT /update-profile`):** Allows authenticated users to update their `name` and `email` in the database using their decoded JWT user ID.

## Database Setup
```sql
CREATE DATABASE IF NOT EXISTS auth_db;
USE auth_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100),
  email VARCHAR(100)
);
```

## Installation & Running
1. Install dependencies in both backend and frontend folders:
   ```bash
   npm install
   ```
2. Create a `.env` file in the backend root:
   ```env
   JWT_SECRET=your_jwt_secret_key
   DB_PASSWORD=your_mysql_password
   ```
3. Start the backend server:
   ```bash
   node server.js
   ```
4. Start the React frontend:
   ```bash
   npm start
   ```

# Student Registration Full-Stack CRUD App (React + Express + MySQL)

A full-stack web application integrating a **React** frontend, **Express.js** backend API, and **MySQL** database to perform complete Create, Read, Update, and Delete (CRUD) operations with real-time status notifications.

## Features
- **Create:** Add new student records (Name and Email) to MySQL.
- **Read:** Fetch and display registered students from the database.
- **Update:** Edit existing student details inline.
- **Delete:** Remove student records from the database.
- **Status Messages:** Success and error banners after every operation.

## Tech Stack
- **Frontend:** React, Axios, CSS3
- **Backend:** Node.js, Express.js, MySQL2, CORS
- **Database:** MySQL

## How to Run Locally

### 1. MySQL Database Setup
Open MySQL CLI / MySQL Shell (`\sql`) and execute:
- `CREATE DATABASE student_db;`
- `USE student_db;`
- `CREATE TABLE students (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255), email VARCHAR(255));`

### 2. Backend Setup
1. Open terminal in `backend` and run `npm install`
2. Enter your MySQL root password in `backend/index.js`
3. Run `node index.js` (runs on `http://localhost:3001`)

### 3. Frontend Setup
1. Open terminal in `frontend` and run `npm install`
2. Run `npm start` (runs on `http://localhost:3000`)

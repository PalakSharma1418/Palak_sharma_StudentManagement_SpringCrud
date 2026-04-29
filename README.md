# Student Management System (Spring Boot + React + PostgreSQL)

A full-stack CRUD application built using **Spring Boot**, **React.js**, **PostgreSQL**, and **JDBC (JdbcTemplate)**.

## Tech Stack

### Frontend
- React.js
- Axios
- CSS

### Backend
- Spring Boot
- JDBC / JdbcTemplate
- Maven

### Database
- PostgreSQL

---

## Features

✅ Add Student  
✅ View All Students  
✅ View Student by ID  
✅ Update Student  
✅ Delete Student  

---

## Student Entity

The project manages student records with the following fields:

- `id` → Integer (Primary Key)
- `name` → String
- `email` → String
- `course` → String

---

## REST API Endpoints

| Method | Endpoint | Description |
|---------|------------|-------------|
| POST | `/students` | Create student |
| GET | `/students` | Get all students |
| GET | `/students/{id}` | Get student by ID |
| PUT | `/students/{id}` | Update student |
| DELETE | `/students/{id}` | Delete student |

---

## Project Structure

```bash
student-management-project/
│
├── backend/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── model/
│   ├── application.properties
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│
└── README.md
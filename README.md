# COMP3133 Assignment 1 - Employee Management System

**Student ID:** 101491193

## Description

A backend Employee Management System built with NodeJS, Express, GraphQL (Apollo Server), and MongoDB. Features user authentication with JWT and employee CRUD operations with Cloudinary image storage.

## Tech Stack

- Node.js + Express
- Apollo Server (GraphQL)
- MongoDB + Mongoose
- JWT Authentication
- Cloudinary (Image uploads)
- bcryptjs (Password hashing)

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root with the following variables:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   PORT=4000
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open Apollo Sandbox at `http://localhost:4000/graphql`

## GraphQL API

### Queries

- **login(usernameOrEmail, password)** - Authenticate user and receive JWT token
- **getAllEmployees** - Retrieve all employees
- **searchEmployeeById(id)** - Find employee by ID
- **searchEmployeeByDesignationOrDepartment(designation, department)** - Filter employees

### Mutations

- **signup(username, email, password)** - Register a new user
- **addEmployee(...)** - Create a new employee record
- **updateEmployee(id, ...)** - Update an existing employee
- **deleteEmployee(id)** - Remove an employee

## Sample Operations

### Signup
```graphql
mutation {
  signup(username: "admin", email: "admin@example.com", password: "password123") {
    _id
    username
    email
  }
}
```

### Login
```graphql
query {
  login(usernameOrEmail: "admin", password: "password123") {
    token
    user {
      _id
      username
    }
  }
}
```

### Add Employee
```graphql
mutation {
  addEmployee(
    first_name: "John"
    last_name: "Doe"
    email: "john.doe@example.com"
    gender: "Male"
    designation: "Software Engineer"
    salary: 75000
    date_of_joining: "2024-01-15"
    department: "Engineering"
  ) {
    _id
    first_name
    last_name
    email
  }
}
```

### Get All Employees
```graphql
query {
  getAllEmployees {
    _id
    first_name
    last_name
    email
    designation
    department
    salary
  }
}
```

### Search Employee by ID
```graphql
query {
  searchEmployeeById(id: "employee_id_here") {
    first_name
    last_name
    email
    designation
  }
}
```

### Update Employee
```graphql
mutation {
  updateEmployee(id: "employee_id_here", salary: 80000, designation: "Senior Software Engineer") {
    _id
    first_name
    salary
    designation
  }
}
```

### Search by Designation or Department
```graphql
query {
  searchEmployeeByDesignationOrDepartment(department: "Engineering") {
    first_name
    last_name
    designation
    department
  }
}
```

### Delete Employee
```graphql
mutation {
  deleteEmployee(id: "employee_id_here") {
    _id
    first_name
    last_name
  }
}
```

## Sample User for Testing

| Field    | Value          |
|----------|----------------|
| Username | testuser       |
| Email    | test@test.com  |
| Password | 123456         |

## GitHub Repository

[COMP3133_101491193_Assignment1](https://github.com/your-github-username/COMP3133_101491193_Assignment1)

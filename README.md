# Employee Management System - MERN Stack Backend

A simple Employee Management System backend built with Node.js, Express, and MongoDB.

## Features

- Organization registration and management
- Admin authentication (JWT)
- Employee CRUD operations
- Search and filter employees
- Secure API with authentication middleware
- Input validation and error handling

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

3. **Start MongoDB**
   Make sure MongoDB is running on your system

4. **Run the Application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Seed Sample Data (Optional)**
   ```bash
   npm run seed
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register admin & organization
- `POST /api/auth/login` - Login admin
- `GET /api/auth/me` - Get current admin

### Organizations
- `GET /api/organizations/me` - Get organization details
- `PUT /api/organizations/me` - Update organization

### Employees
- `GET /api/employees` - Get all employees (with pagination & filters)
- `GET /api/employees/:id` - Get single employee
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Sample Request

### Register Organization & Admin
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@company.com",
    "password": "password123",
    "organizationName": "My Company",
    "organizationEmail": "info@company.com"
  }'
```

### Create Employee
```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "employeeId": "EMP001",
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@company.com",
    "position": "Developer",
    "department": "Engineering",
    "salary": 75000
  }'
```

The server will run on `http://localhost:5000`

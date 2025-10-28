# 🏥 Diagnostic Center Appointment System

A full-stack web application for managing diagnostic center appointments, built with **Spring Boot** (Backend) and **React** (Frontend).

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Project Structure](#project-structure)


## 🌟 Overview

The Diagnostic Center Appointment System is a comprehensive healthcare management platform that enables patients to book diagnostic test appointments online and allows administrators to manage centers, tests, and approve appointments efficiently.


## ✨ Features

### 👤 Customer Features
- ✅ User Registration & Authentication (Role-based: Customer/Admin)
- ✅ Create and manage patient profiles
- ✅ Browse available diagnostic centers and tests
- ✅ Book appointments with multiple tests
- ✅ View appointment status (Pending/Approved/Rejected)
- ✅ View detailed appointment information
- ✅ Download test results

### 👨‍💼 Admin Features
- ✅ Dashboard with real-time statistics
- ✅ Add/Edit/Delete diagnostic centers
- ✅ Add/Edit/Delete diagnostic tests
- ✅ Approve or reject appointment requests
- ✅ View all patients and appointments
- ✅ Filter appointments by status
- ✅ Manage test results

### 🎨 UI/UX Features
- ✅ Modern glassmorphism design
- ✅ Responsive layout (mobile, tablet, desktop)
- ✅ Dark theme with gradient backgrounds
- ✅ Smooth animations and transitions
- ✅ Interactive hover effects
- ✅ Real-time status updates

## 🛠️ Technology Stack

### Backend
- **Framework**: Spring Boot 3.2.0
- **Language**: Java 17
- **Database**: H2 (Development), MySQL (Production)
- **ORM**: Hibernate/JPA
- **Build Tool**: Maven
- **Dependencies**: 
  - Spring Web
  - Spring Data JPA
  - Lombok
  - H2/MySQL Driver

### Frontend
- **Framework**: React 18.2.0
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    React Frontend                        │
│  (Port 3000)                                            │
│  - Customer Dashboard                                    │
│  - Admin Dashboard                                       │
│  - Appointment Booking                                   │
│  - Authentication                                        │
└──────────────────┬──────────────────────────────────────┘
                   │ REST API (Axios)
                   │ http://localhost:8080/api
                   ▼
┌─────────────────────────────────────────────────────────┐
│              Spring Boot Backend                         │
│  (Port 8080)                                            │
│  - REST Controllers                                      │
│  - Service Layer                                         │
│  - Repository Layer                                      │
│  - Security & CORS                                       │
└──────────────────┬──────────────────────────────────────┘
                   │ JPA/Hibernate
                   ▼
┌─────────────────────────────────────────────────────────┐
│                 H2/MySQL Database                        │
│  - Users                                                │
│  - Patients                                             │
│  - Appointments                                         │
│  - Diagnostic Centers                                    │
│  - Diagnostic Tests                                      │
│  - Test Results                                         │
└─────────────────────────────────────────────────────────┘
```

## 📦 Prerequisites

Before running this application, make sure you have:

- **Java 17** or higher - [Download](https://adoptium.net/)
- **Node.js 16+** and npm - [Download](https://nodejs.org/)
- **Maven 3.6+** - [Download](https://maven.apache.org/download.cgi)
- **Git** - [Download](https://git-scm.com/downloads)
- **IDE**: IntelliJ IDEA / Eclipse / VS Code (optional)

Verify installations:
```bash
java -version    # Should show Java 17+
node -version    # Should show v16+
npm -version     # Should show 8+
mvn -version     # Should show 3.6+
```

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/diagnostic-center-system.git
cd diagnostic-center-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies and build
mvn clean install

# Configure database (optional - for MySQL)
# Edit src/main/resources/application.properties
```

**application.properties** (H2 - Default):
```properties
server.port=8080
spring.datasource.url=jdbc:h2:mem:diagnosticdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.jpa.hibernate.ddl-auto=update
spring.h2.console.enabled=true
```

**application.properties** (MySQL - Production):
```properties
server.port=8080
spring.datasource.url=jdbc:mysql://localhost:3306/diagnostic_db
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Configure API endpoint (if needed)
# Edit src/services/api.js
```

## ▶️ Running the Application

### Start Backend (Terminal 1)

```bash
cd backend
mvn spring-boot:run
```

Backend will start at: `http://localhost:8080`

### Start Frontend (Terminal 2)

```bash
cd frontend
npm start
```

Frontend will start at: `http://localhost:3000`

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **H2 Console**: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:diagnosticdb`
  - Username: `sa`
  - Password: (leave empty)

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register new user |
| POST | `/api/users/login` | User login |
| GET | `/api/users` | Get all users (Admin) |

### Patients
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/patients` | Create patient profile |
| GET | `/api/patients` | Get all patients |
| GET | `/api/patients/user/{userId}` | Get patients by user |
| GET | `/api/patients/{id}` | Get patient by ID |
| PUT | `/api/patients/{id}` | Update patient |
| DELETE | `/api/patients/{id}` | Delete patient |

### Diagnostic Centers
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/centers` | Add center (Admin) |
| GET | `/api/centers` | Get all centers |
| GET | `/api/centers/{id}` | Get center by ID |
| PUT | `/api/centers/{id}` | Update center (Admin) |
| DELETE | `/api/centers/{id}` | Delete center (Admin) |

### Diagnostic Tests
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tests` | Add test (Admin) |
| GET | `/api/tests` | Get all tests |
| GET | `/api/tests/{id}` | Get test by ID |
| PUT | `/api/tests/{id}` | Update test (Admin) |
| DELETE | `/api/tests/{id}` | Delete test (Admin) |

### Appointments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/appointments` | Book appointment |
| GET | `/api/appointments` | Get all appointments |
| GET | `/api/appointments/{id}` | Get appointment by ID |
| PUT | `/api/appointments/{id}/status` | Update status (Admin) |
| GET | `/api/appointments/patient/{patientId}` | Get by patient |
| GET | `/api/appointments/status/{status}` | Get by status |

### Test Results
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/test-results` | Add test result (Admin) |
| GET | `/api/test-results` | Get all results |
| GET | `/api/test-results/{id}` | Get result by ID |
| GET | `/api/test-results/appointment/{id}` | Get by appointment |


## 🗄️ Database Schema

### Main Tables

**users**
- id (PK)
- username (Unique)
- password
- role (ADMIN/CUSTOMER)

**patient**
- patient_id (PK)
- name
- phone_no
- age
- gender
- user_id (FK)

**diagnostic_center**
- id (PK)
- name
- contact_no
- address
- contact_email
- services_offered

**diagnostic_test**
- id (PK)
- test_name
- test_price
- normal_value
- units

**appointment**
- id (PK)
- appointment_date
- approval_status (PENDING/APPROVED/REJECTED)
- patient_id (FK)
- center_id (FK)

**test_result**
- id (PK)
- test_reading
- condition
- appointment_id (FK)

### Relationships
- User → Patient (One-to-Many)
- Patient → Appointment (One-to-Many)
- DiagnosticCenter → Appointment (One-to-Many)
- Appointment → DiagnosticTest (Many-to-Many)
- Appointment → TestResult (One-to-Many)
- DiagnosticCenter → DiagnosticTest (Many-to-Many)

## 📁 Project Structure

```
diagnostic-center-system/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/demo/
│   │   │   │   ├── config/          # CORS configuration
│   │   │   │   ├── controller/      # REST controllers
│   │   │   │   ├── dto/             # Data Transfer Objects
│   │   │   │   ├── exception/       # Exception handlers
│   │   │   │   ├── model/           # Entity classes
│   │   │   │   ├── repository/      # JPA repositories
│   │   │   │   ├── service/         # Business logic
│   │   │   │   └── DemoApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── pom.xml
│   └── README.md
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/               # Page components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── CustomerDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── BookAppointment.jsx
│   │   │   └── TestResults.jsx
│   │   ├── context/             # Context API
│   │   │   └── AuthContext.jsx
│   │   ├── services/            # API services
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── README.md
│
├── screenshots/
└── README.md
```

## 🧪 Testing

### Backend Testing

```bash
cd backend
mvn test
```

### Manual API Testing

Use Postman or any API client:

1. Import the Postman collection (if provided)
2. Test endpoints sequentially:
   - Register user
   - Login
   - Create patient
   - Add center (admin)
   - Add test (admin)
   - Book appointment
   - Approve appointment (admin)
   - View results

### Frontend Testing

```bash
cd frontend
npm test
```

## 🐛 Troubleshooting

### Backend Issues

**Port 8080 already in use**
```bash
# Find process using port 8080
netstat -ano | findstr :8080
# Kill the process or change port in application.properties
server.port=8081
```

**Database connection failed**
- Check MySQL is running
- Verify credentials in application.properties
- For H2, check console at http://localhost:8080/h2-console

**Maven build failed**
```bash
mvn clean install -U
```

### Frontend Issues

**Port 3000 already in use**
```bash
# Use different port
PORT=3001 npm start
```

**Module not found**
```bash
rm -rf node_modules package-lock.json
npm install
```

**API connection refused**
- Ensure backend is running on port 8080
- Check API_BASE_URL in src/services/api.js

## 🚀 Deployment

### Backend Deployment (Heroku Example)

```bash
cd backend
heroku create your-app-name
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)

```bash
cd frontend
npm run build
# Deploy 'build' folder to Vercel/Netlify
```

### Environment Variables

**Backend (.env)**
```
DB_URL=your_database_url
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

**Frontend (.env)**
```
REACT_APP_API_URL=your_backend_url
```

## 📝 Sample Data

### Register Admin
```json
POST /api/users/register
{
  "username": "admin",
  "password": "admin123",
  "role": "ADMIN"
}
```

### Add Diagnostic Center
```json
POST /api/centers
{
  "name": "HealthCare Diagnostics",
  "contactNo": "9876543210",
  "address": "123 Main St, City",
  "contactEmail": "info@healthcare.com",
  "servicesOffered": ["Blood Test", "X-Ray", "MRI"]
}
```

### Add Diagnostic Test
```json
POST /api/tests
{
  "testName": "Blood Sugar",
  "testPrice": 150.00,
  "normalValue": "70-100",
  "units": "mg/dL"
}
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

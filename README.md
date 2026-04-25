# 🏥 Hospital Management System (HMS)

A full-stack Hospital Management System built with **Spring Boot 3** (Java 17) + **React 18** + **PostgreSQL**.

## Tech Stack

| Layer      | Technology                              |
|------------|------------------------------------------|
| Backend    | Spring Boot 3.2, Java 17, Maven          |
| Security   | Spring Security + JWT + BCrypt           |
| Database   | PostgreSQL + Spring Data JPA (Hibernate) |
| Frontend   | React 18, Vite 5, Redux Toolkit          |
| HTTP       | Axios with interceptors                  |
| UI         | Custom CSS, Recharts                     |
| Email      | JavaMailSender (Gmail SMTP)              |
| Scheduler  | Spring @Scheduled (daily reminders)      |

## Features

- **3 Roles**: Admin, Doctor, Patient
- **JWT Authentication** with BCrypt password hashing
- **Appointment Booking** with slot conflict prevention
- **Automated Email Reminders** (runs daily at 9 AM via @Scheduled)
- **Doctor Prescription Writing** after appointments
- **Medical Records** management
- **Admin Dashboard** with analytics (Recharts)
- **Soft Delete** for doctors (active/inactive)

## Project Structure

```
HospitalManagementSystem/
├── backend/                          ← Spring Boot project
│   ├── pom.xml
│   └── src/main/java/com/hms/
│       ├── HospitalManagementApplication.java
│       ├── controller/               ← REST API endpoints
│       ├── service/impl/             ← Business logic
│       ├── repository/               ← Spring Data JPA
│       ├── entity/                   ← Database tables
│       ├── security/                 ← JWT + Spring Security
│       ├── dto/request/              ← Request DTOs
│       └── exception/                ← Global error handling
│
└── frontend/                         ← React + Vite project
    ├── package.json
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── App.jsx                   ← All routes
        ├── main.jsx                  ← Entry point
        ├── api/axios.js              ← Axios + interceptors
        ├── app/store.js              ← Redux store
        └── features/
            ├── auth/                 ← Login, Register, authSlice
            ├── appointment/          ← Book, MyAppointments
            ├── doctor/               ← Dashboard, Schedule, Prescription
            ├── admin/                ← Dashboard, Doctors, Departments
            ├── patient/              ← Profile, MedicalHistory
            └── search/               ← Home, DoctorList
```

## How to Run

### Step 1 — PostgreSQL Setup
```sql
CREATE DATABASE hms_db;
```

### Step 2 — Backend Configuration
Create file: `backend/src/main/resources/application.properties`
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/hms_db
spring.datasource.username=postgres
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=8080

jwt.secret=your_base64_256bit_secret_here
jwt.expiry_time=86400000

spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your_email@gmail.com
spring.mail.password=your_gmail_app_password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true

app.cors.allowed-origins=http://localhost:5173
```

### Step 3 — Run Backend
```bash
cd backend
mvn clean install -DskipTests
mvn spring-boot:run
```
Backend: http://localhost:8080  
Swagger: http://localhost:8080/swagger-ui/index.html

### Step 4 — Run Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

### Step 5 — Create First Admin
POST http://localhost:8080/api/auth/register
```json
{
  "fullName": "Hospital Admin",
  "email": "admin@hms.com",
  "password": "admin123",
  "phone": "9999999999",
  "role": "ADMIN"
}
```

## API Endpoints

| Method | Endpoint                                  | Access  | Description            |
|--------|-------------------------------------------|---------|------------------------|
| POST   | /api/auth/register                        | Public  | Register user          |
| POST   | /api/auth/login                           | Public  | Login - get JWT        |
| GET    | /api/doctors                              | Public  | List active doctors    |
| GET    | /api/doctors/departments                  | Public  | List departments       |
| POST   | /api/patient/appointments/book            | PATIENT | Book appointment       |
| GET    | /api/patient/appointments/my              | PATIENT | My appointments        |
| PUT    | /api/patient/appointments/{id}/cancel     | PATIENT | Cancel appointment     |
| GET    | /api/patient/medical-records              | PATIENT | Medical history        |
| GET    | /api/doctor/appointments/my              | DOCTOR  | Doctor's schedule      |
| PUT    | /api/doctor/appointments/{id}/status     | DOCTOR  | Update status          |
| POST   | /api/doctor/prescriptions/write          | DOCTOR  | Write prescription     |
| POST   | /api/admin/departments                    | ADMIN   | Create department      |
| POST   | /api/admin/doctors                        | ADMIN   | Add doctor             |
| PUT    | /api/admin/doctors/{id}/deactivate        | ADMIN   | Deactivate doctor      |
| GET    | /api/admin/appointments                   | ADMIN   | All appointments       |
| GET    | /api/admin/analytics                      | ADMIN   | Dashboard stats        |

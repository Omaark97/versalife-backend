# VersaLife — Healthcare Web Application (Backend)

Backend REST API for **VersaLife**, a healthcare web application that connects Admins, Doctors, and Patients through a unified platform with role-based access control. Built as my senior project at Beirut Arab University.

> **My role:** Solo backend developer. Designed and implemented the entire backend including database models, REST APIs, authentication, and role-based access control.

---

## Features

- 🔐 **JWT-based authentication** with secure password hashing (bcrypt)
- 👥 **Role-based access control (RBAC)** for three user types: Admin, Doctor, Patient
- 🏥 **Patient record management** — controlled access to sensitive medical data
- 📋 **Doctor-patient relationship handling** with appropriate permission boundaries
- 📁 **File upload support** for medical documents and reports (Multer)
- 🔍 **OCR pipeline** for extracting structured data from blood test images (Tesseract + OpenCV, AI-assisted Python script)
- ✅ **Input validation and error handling** across all endpoints

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js (v5)
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JSON Web Tokens (JWT) + bcrypt
- **File Uploads:** Multer
- **OCR (Python script):** Tesseract, OpenCV, PIL
- **API Testing:** Thunder Client

---

## Project Structure
versalife-backend/
├── ai/                    # Python OCR script for medical document processing
├── config/
│   ├── database.js        # MongoDB 
│   └── .env.example       # Environment variable template
├── controllers/           # Request handlers (business logic)
├── middleware/            # Authentication & authorization middleware
├── models/                # Mongoose schemas (User, Patient, Doctor, etc.)
├── routes/                # API route definitions
├── utils.js               # Shared utility functions
├── index.js               # Application entry point
└── package.json


---

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- MongoDB running locally on port 27017
- npm

### Installation

1. **Clone the repository**
```bash
   git clone https://github.com/Omaark97/versalife-backend.git
   cd versalife-backend
```

2. **Install dependencies**
```bash
   npm install
```

3. **Set up environment variables**

   Copy `.env.example` to `.env` inside the `config/` folder and fill in your values:
```bash
   cp config/.env.example config/.env
```

   Then edit `config/.env` and set your `JWT_SECRET` to a strong random string.

4. **Make sure MongoDB is running locally**

   The app connects to `mongodb://127.0.0.1:27017/test` by default.

5. **Start the server**
```bash
   npm start
```

   Server runs on `http://localhost:3000` by default.

---

## API Overview

The API supports three user roles, each with different permissions:

- **Admin** — full system access, user management
- **Doctor** — access to assigned patients' records
- **Patient** — access to their own records only

Authentication is handled via JWT tokens passed in the `Authorization` header. All protected routes go through middleware that verifies the token and checks role permissions.

---

## What I Learned

- Designing role-based authorization systems and protecting sensitive data
- Structuring a Node.js/Express project with clear separation of concerns (routes → controllers → models)
- Implementing JWT authentication and password hashing securely
- Working with MongoDB schemas and relationships using Mongoose
- Handling file uploads and integrating with external processing pipelines
- API testing and debugging with Thunder Client

---

## Acknowledgments

- The Python OCR script (`ai/extract_blood_data.py`) was developed with AI assistance to integrate medical image processing into the backend.
- Built as part of the senior project requirement at **Beirut Arab University**, 2025.

---

## Author

**Omar Khaled** — Computer Science graduate from Beirut Arab University.

- 🔗 [LinkedIn](https://www.linkedin.com/in/omar-khaled-b2b351311)
- 💻 [GitHub](https://github.com/Omaark97)


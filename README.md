# 🧾 KYC Web Application — Frontend (React + Redux Toolkit)

A complete **Know Your Customer (KYC)** web application frontend built with **React**, **Redux Toolkit**, **Formik**, and **Yup**, designed for seamless user registration, login, and multi-step KYC data submission.

This is the **frontend** part of the full-stack MERN + MySQL KYC project.

---

## 🚀 Features

### 🔐 Authentication
- User **Registration** and **Login** using JWT (stored securely in `localStorage`).
- Protected routes for authenticated users only.
- Logout and auto-token refresh.

### 📋 KYC Form Management
- 4-step form process:
  1. Personal Information
  2. Address Details
  3. Identity Proof (with file upload)
  4. Financial Details
- Form validation with **Formik + Yup**.
- Photo / Document upload feature for KYC proof.

### 🧠 State Management
- Managed using **Redux Toolkit** and **Async Thunks**.
- Handles user authentication, API requests, and global app state.

### 📊 Dashboard
- Displays list of users who completed KYC.
- Shows Name, Email, and Submission Status.
- Accessible only to authenticated users.

### 🎨 UI/UX
- Built with **Material UI (MUI)** and responsive design.
- Real-time form validation and error messages.
- Clean and intuitive layout (based on provided Figma design).

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend Framework | React.js (v18+) |
| State Management | Redux Toolkit |
| Form Handling | Formik + Yup |
| UI Components | Material UI (MUI) |
| API Requests | Axios |
| Routing | React Router DOM (v6) |
| Authentication | JWT via HTTP Headers |
| File Upload | HTML5 / Axios multipart |

---

## 📂 Folder Structure


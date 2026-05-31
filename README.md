# Smart Expense Tracker Web App

## Overview

Smart Expense Tracker is a full-stack MERN application that helps users manage income and expenses, track budgets, monitor spending patterns, and visualize financial data through interactive charts. The application provides a simple and secure way to manage personal finances.

## Features

- User Registration and Login
- JWT Authentication
- Add Income and Expense Transactions
- Update and Delete Transactions
- Budget Management
- Dashboard Analytics
- Expense Breakdown Pie Chart
- Monthly Overview Chart
- Budget Alerts
- Protected Routes
- Responsive User Interface
- MongoDB Database Integration

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Bootstrap
- Chart.js
- React Chartjs 2

### Backend
- Node.js
- Express.js
- JWT Authentication
- Bcrypt.js

### Database
- MongoDB
- Mongoose

## Project Structure

```text
Smart-Expense-Tracker-Web-App
│
├── client
│   │
│   ├── public
│   │
│   ├── src
│   │   │
│   │   ├── components
│   │   │   ├── Navbar.jsx
│   │   │   ├── SummaryCards.jsx
│   │   │   ├── TransactionForm.jsx
│   │   │   ├── TransactionList.jsx
│   │   │   ├── ExpensePieChart.jsx
│   │   │   └── MonthlyChart.jsx
│   │   │
│   │   ├── pages
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── services
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── server
│   │
│   ├── config
│   │   └── db.js
│   │
│   ├── controllers
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   ├── budgetController.js
│   │   └── dashboardController.js
│   │
│   ├── middleware
│   │   └── authMiddleware.js
│   │
│   ├── models
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   └── Budget.js
│   │
│   ├── routes
│   │   ├── authRoutes.js
│   │   ├── transactionRoutes.js
│   │   ├── budgetRoutes.js
│   │   └── dashboardRoutes.js
│   │
│   ├── server.js
│   └── package.json
│
├── images
│   ├── screenshot1.png
│   ├── screenshot2.png
│   ├── screenshot3.png
│   └── screenshot4.png
│
├── README.md
├── .gitignore
└── .env.example
```

## Installation

### Backend Setup

```bash
cd server
npm install
npm run dev
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### Transactions

```http
GET    /api/transactions
POST   /api/transactions
PUT    /api/transactions/:id
DELETE /api/transactions/:id
```

### Budgets

```http
GET  /api/budgets
POST /api/budgets
```

### Dashboard

```http
GET /api/dashboard
```

## Learning Outcomes

- MERN Stack Development
- REST API Design
- JWT Authentication
- MongoDB CRUD Operations
- React State Management
- Data Visualization using Chart.js
- Full Stack Application Architecture
- Git and GitHub Workflow

## Author

Archana
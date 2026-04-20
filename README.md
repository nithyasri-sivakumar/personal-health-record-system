# Personal Health Record Management System

A full-stack web application for managing personal medical records.

## Features

- User authentication (register/login)
- Dashboard with health overview
- Medical records management
- Report upload and storage
- Medicine tracker
- Appointment scheduling
- Vaccination tracking
- Health metrics monitoring

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose
- Frontend: React, Axios, Chart.js
- Authentication: JWT

## Setup

1. Install dependencies for backend: `cd backend && npm install`
2. Install dependencies for frontend: `cd frontend && npm install`
3. Set up MongoDB and update `.env` in backend
4. Start backend: `cd backend && npm start`
5. Start frontend: `cd frontend && npm start`

## API Endpoints

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile
- DELETE /api/auth
- GET /api/records
- POST /api/records
- PUT /api/records/:id
- DELETE /api/records/:id
- And more for reports, medicines, etc.
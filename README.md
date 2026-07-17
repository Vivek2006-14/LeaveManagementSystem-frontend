# Employee Leave Management Portal — Frontend

React 18 SPA (Create React App, plain JavaScript) with role-based routing for
Employee, Manager, and Admin, and a rich, colorful gradient-based UI.

## Setup

```bash
npm install
cp .env.example .env   # adjust REACT_APP_API_BASE_URL if the backend isn't on localhost:8080
npm start
```

Runs on `http://localhost:3000` and expects the Spring Boot backend at
`http://localhost:8080/api` (configurable via `REACT_APP_API_BASE_URL`).

## Structure

```
src/
  components/       Navbar, PrivateRoute, StatusBadge
  context/          AuthContext (login/register/logout, stores JWT + user in localStorage)
  pages/
    Login.js        Username + password sign in
    Register.js     Self-service sign up (choose Employee / Manager / Admin)
    employee/       ApplyLeave, LeaveHistory (covers Apply/Cancel/History)
    manager/        ApproveReject (Approve + Reject), TeamCalendar
    admin/          EmployeeManagement (User Management), LeavePolicyPage, Reports
  services/api.js   Axios instance, attaches JWT, redirects to /login on 401
  App.js            Route table, role-gated via PrivateRoute
```

## Login & registration

Anyone can self-register at `/register` and pick a role — Employee, Manager, or
Admin — which calls `POST /api/auth/register` on the backend. Admins can also add
users directly from the "User Management" page.

Login is by **username + password** (not email) at `/login`, and users are then
routed to their role's home page.

A default admin account is auto-seeded by the backend on first run:

| Field    | Value       |
|----------|-------------|
| username | `admin`     |
| password | `admin@123` |

## Roles → default landing page

| Role     | Landing page              |
|----------|----------------------------|
| EMPLOYEE | Apply Leave                |
| MANAGER  | Approve / Reject requests  |
| ADMIN    | User Management            |

# Prescripto

Prescripto is a medical appointment management platform with separate React/Vite frontends for patients and admins, backed by an Express/MongoDB API server.

## Project structure

- `admin/` - React + Vite admin dashboard for managing doctors, appointments, and availability.
- `client/` - React + Vite patient-facing frontend for browsing doctors, booking appointments, and managing profiles.
- `server/` - Express API server using MongoDB, JWT auth, and file uploads.

## Features

### Admin

- Admin login using environment credentials
- Add doctors with image upload
- List doctors
- View and cancel appointments
- Change doctor availability
- Dashboard endpoints for admin statistics

### Doctor

- Doctor login
- View doctor profile and dashboard data
- List assigned appointments
- Mark appointments complete or cancel
- Update profile information

### Patient / User

- User registration and login
- Profile management with image upload
- Book appointments
- View, cancel, and pay for appointments

## Prerequisites

- Node.js 18+ installed
- MongoDB running locally at `mongodb://localhost:27017/prescripto`
- Optional: `nodemon` globally installed for backend auto-restart

## Setup

### 1. Backend

```bash
cd server
npm install
```

Create a `.env` file in `server/` with the following values:

```env
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=StrongAdminPassword
PORT=4000
```

Then start the backend server:

```bash
npm install
node server.js
```

If you prefer `nodemon`:

```bash
npx nodemon server.js
```

### 2. Admin frontend

```bash
cd ../admin
npm install
npm run dev
```

### 3. Client frontend

```bash
cd ../client
npm install
npm run dev
```

## API endpoints

The backend exposes these endpoint groups:

- `GET /` - Basic health check
- `POST /api/admin/login`
- `POST /api/admin/add-doctor`
- `POST /api/admin/all-doctors`
- `POST /api/admin/change-availability`
- `GET /api/admin/appointments`
- `POST /api/admin/cancel-appointment`
- `GET /api/admin/dashboard`
- `POST /api/doctor/login`
- `GET /api/doctor/list`
- `GET /api/doctor/appointments`
- `POST /api/doctor/complete-appointment`
- `POST /api/doctor/cancel-appointment`
- `GET /api/doctor/dashboard`
- `GET /api/doctor/profile`
- `POST /api/doctor/update-profile`
- `POST /api/user/register`
- `POST /api/user/login`
- `GET /api/user/get-profile`
- `POST /api/user/update-profile`
- `POST /api/user/book-appointment`
- `GET /api/user/list-appointments`
- `POST /api/user/cancel-appointment`
- `POST /api/user/pay-appointment-fees`

Also static uploads are served from:

- `GET /images/{filename}`

## Notes

- The backend currently connects to a local MongoDB instance by default.
- Admin authentication is based on credentials stored in environment variables.
- Both frontend apps use Axios and React Router.
- For production deployment, update the database URI and environment variables accordingly.

## Useful commands

From `admin/` or `client/`:

- `npm run dev` - Start the Vite development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build

From `server/`:

- `node server.js` - Run the backend server

## Contact

If you need help or want to extend this project, review the code in `server/controllers`, `server/routes`, and the React page components under `client/src/pages` and `admin/src/pages`.

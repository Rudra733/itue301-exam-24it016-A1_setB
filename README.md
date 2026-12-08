# MediSlot — Clinic Appointment Booking System (SET B)

ITUE301 Open-Book Practical Examination · CSPIT, CHARUSAT  
Repository: `itue301-exam-24it016-A1_setB`

## Project Structure
- `/frontend` — React (Vite) frontend application (Task 1 implemented)
- `/backend` — Express.js + MongoDB (Mongoose) API server *(to be added in upcoming tasks)*
- `.env.example` — Environment variable template (`PORT`, `MONGO_URI`, `JWT_SECRET`)

## Running the Frontend
```bash
cd frontend
npm install
npm run dev
```

To create a production build:
```bash
cd frontend
npm run build
```

## Task 1 Implemented Features
- React (Vite) application with React Router (`/` LoginPage, `/book` BookAppointmentPage, `/my-appointments` MyAppointmentsPage, `/doctor` lazy-loaded DoctorPanel)
- `AuthContext` (`{ user, token, role }`, `login()`, `logout()`) and `ProtectedRoute`
- `NavBar` using React Router `<Link>` (no full-page reload)
- Presentational `AppointmentCard` with `DD/MM/YYYY` date formatting, status pill colour-map (`booked`, `checked-in`, `in-consultation`, `completed`, `cancelled`), conditional `VIDEO` tag, and `Cancel` button
- `BookAppointmentPage` with controlled inputs and render-derived `Payable fee` (`80%` rounded to nearest rupee for `video` visits)
- `MyAppointmentsPage` with Status and Visit Type filters

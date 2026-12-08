# MediSlot — Clinic Appointment Booking System (SET B)

ITUE301 Open-Book Practical Examination · CSPIT, CHARUSAT  
Repository: `itue301-exam-24it016-A1_setB`

## Project Structure
- `/frontend` — React (Vite) frontend application (Tasks 1 & 2)
- `/backend` — Express.js + MongoDB (Mongoose) API server (Task 3)
- `.env.example` — Backend environment variable template (`PORT`, `MONGO_URI`, `JWT_SECRET`)
- `frontend/.env.example` — Frontend environment variable template (`VITE_API_URL`)

## MongoDB & Environment Setup
1. Ensure MongoDB is running locally (`mongodb://127.0.0.1:27017/medislot`) or use a MongoDB Atlas connection string.
2. Create `backend/.env` (or root `.env`) based on `.env.example`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/medislot
   JWT_SECRET=replace_with_a_strong_jwt_secret
   ```
3. Create `frontend/.env` based on `frontend/.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

## Running the Backend
```bash
cd backend
npm install
npm start
# or: node server.js
```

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

## Task 2: Lazy Loading Bundle-Size Measurement (`npm run build`)

| Build Configuration | Main JS Bundle (`index-*.js`) | Separate `DoctorPanel` Chunk |
| --- | --- | --- |
| **Before lazy loading** (static import) | `275.89 kB` (`87.13 kB` gzip) | None (bundled in main JS) |
| **After lazy loading** (`React.lazy` + `Suspense`) | `276.60 kB` (`87.48 kB` gzip) | `DoctorPanel-Cg1xeE7b.js` — `0.57 kB` (`0.34 kB` gzip) |

- `DoctorPanel` is split into its own chunk (`dist/assets/DoctorPanel-Cg1xeE7b.js`) and downloaded on demand only when a user with role `doctor` navigates to `/doctor`.
- Note: the main bundle increases slightly (`+0.71 kB`) due to Vite's async chunk loader helper, while `DoctorPanel`'s code is excluded from the initial bundle.

## Task 3: Richardson Maturity Model Assessment
**Level Reached: Level 2 (HTTP Verbs & Status Codes over Resource URIs)**  
The MediSlot API models distinct domain resources (`/api/v1/doctors`, `/api/v1/appointments`, `/api/v1/auth`) and uses semantic HTTP methods (`GET`, `POST`, `PATCH`) paired with standard HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`).  
It does not reach Level 3 because JSON responses do not embed HATEOAS hypermedia `_links` for state transitions.

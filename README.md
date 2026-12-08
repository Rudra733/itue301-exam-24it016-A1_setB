# MediSlot — Clinic Appointment Booking System (SET B)

ITUE301 Open-Book Practical Examination · CSPIT, CHARUSAT  
Repository: `itue301-exam-24it016-A1_setB`

## Project Structure
- `/frontend` — React (Vite) frontend application (Tasks 1 & 2)
- `/backend` — Express.js + MongoDB (Mongoose) API server (Tasks 3 & 4)
- `backend/seed.js` — Seeds 3 sample doctors (including one with `isAvailable: false`)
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
npm run seed   # seeds 3 sample doctors into MongoDB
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

## Task 4: MongoDB + Mongoose Schema Design, Validation & Business Rules
- **Schemas (`{ timestamps: true }`):** `User`, `Doctor` (`consultationFee` min `100`, max `5000`), and `Appointment` (`date` stored at midnight UTC as `Date`, `visitType` default `'in-person'`).
- **Compound Indexes on `Appointment`:** `{ doctorId: 1, date: 1, timeSlot: 1 }` and `{ patientId: 1, date: -1 }`.
- **Business Rules:**
  - `POST /api/v1/appointments`: returns `400` if doctor is missing/unavailable, `409` on active slot clash (`status !== 'cancelled'`), computes `fee` server-side (`20%` discount for `video`), generates unique `appointmentNo`, and returns `201`.
  - `PATCH /api/v1/appointments/:id/cancel`: allowed only when `status === 'booked'` (else `400`), freeing the slot for re-booking.
  - `PATCH /api/v1/appointments/:id/status`: advances strictly forward (`booked` → `checked-in` → `in-consultation` → `completed`); backward/skipped transitions return `400`.
  - `GET /api/v1/appointments/my`: filters by `req.user.id`, sorts by `date: -1` (newest first), and populates `doctorId` (`name specialization`).
- **Database Error Mapping:** `ValidationError` → `400` (list of messages), duplicate key `11000` → `409`, and `CastError` → `400`.

## Task 5: Caching, Event-Driven Asynchronous Processing & Scaling Analysis

### (a–b) `GET /api/v1/doctors` Response-Time Evidence (`node-cache`, 60s TTL)

| Run | `X-Cache: MISS` (MongoDB) | `X-Cache: HIT` (`node-cache`) |
| --- | --- | --- |
| Run 1 | `83 ms` | `3 ms` |
| Run 2 | `42 ms` | `1 ms` |
| Run 3 | `59 ms` | `2 ms` |
| **Average** | **`61.3 ms`** | **`2.0 ms`** |

Cache hits eliminate the MongoDB Atlas network round-trip and query execution, cutting average response time from `61.3 ms` to `2.0 ms` (~30× faster).

### (c) Event-Driven Background Work (`EventEmitter` + Async Reminder)

Console log showing `POST /api/v1/appointments` returning `201` in `308.58 ms` before `[REMINDER] done` completes 2 seconds later:

```text
[REMINDER] start 2026-12-08T09:28:51.827Z | MS-131700-94 | Dr. Aarav Mehta | 2026-12-11 11:00
[POST] [/api/v1/appointments] [201] [308.58 ms]
[REMINDER] done 2026-12-08T09:28:53.837Z | SMS reminder sent for MS-131700-94
```

### (d) Scaling Analysis (3 Instances Behind a Load Balancer)

With 3 instances, `node-cache` becomes inconsistent because `PATCH /doctors/:id` only invalidates the cache on the instance that received the write, leaving the other 2 instances serving stale availability until TTL expiry — replace it with a shared **Redis** cache. The in-process `EventEmitter` only notifies listeners in the emitting instance and loses pending 2-second reminders if that instance restarts — replace it with a durable external queue/broker (**BullMQ/Redis**, **RabbitMQ**, or **SQS**) consumed by background workers. The `findOne` + `create` slot-clash check has a TOCTOU race condition when two instances check the same slot simultaneously — enforce atomicity with a MongoDB **partial unique index** on `{ doctorId: 1, date: 1, timeSlot: 1 }` (`partialFilterExpression: { status: { $ne: 'cancelled' } }`). Together, these follow **stateless service design**, keeping all shared cache, async job state, and concurrency locks in external stores so any instance can serve any request interchangeably.

# CareerBridge Backend

This backend powers the recruitment platform frontend with authentication, job management, and application tracking.

## Setup

```bash
npm install
```

## Environment variables

Create a `.env` file in this folder:

```env
MONGODB_URI=
PORT=5000
JWT_SECRET=
CLIENT_URL=http://localhost:5173
```

## Run in development

```bash
npm run dev
```

## Run in production

```bash
npm start
```

## API endpoints

### Auth

- POST /api/auth/register
  - Purpose: Register a new applicant account
  - Auth: No
  - Body: `{ firstName, lastName, email, phone, password }`

- POST /api/auth/login
  - Purpose: Sign in and receive a JWT
  - Auth: No
  - Body: `{ email, password }`

- GET /api/auth/me
  - Purpose: Get current logged-in user
  - Auth: Required

### Jobs

- GET /api/jobs
  - Purpose: Fetch all published jobs
  - Auth: No
  - Query: `search`, `category`, `type`, `status`, `page`, `limit`

- GET /api/jobs/:id
  - Purpose: Fetch a single job
  - Auth: No

- POST /api/jobs
  - Purpose: Create a job
  - Auth: Admin
  - Body: `{ title, company, location, category, type, experience, salary, description }`

- PUT /api/jobs/:id
  - Purpose: Update a job
  - Auth: Admin

- DELETE /api/jobs/:id
  - Purpose: Delete a job and its related applications
  - Auth: Admin

- PATCH /api/jobs/:id/toggle-status
  - Purpose: Toggle job active/inactive status
  - Auth: Admin

### Applications

- GET /api/applications
  - Purpose: Get all applications
  - Auth: Admin

- GET /api/applications/me
  - Purpose: Get logged-in applicant's applications
  - Auth: Applicant

- GET /api/applications/:id
  - Purpose: Fetch a single application
  - Auth: Admin

- POST /api/applications
  - Purpose: Submit a job application
  - Auth: Applicant or any valid logged-in user
  - Body: `{ jobId, applicantName, email, phone, location, coverLetter, experience, education, resume }`

- PATCH /api/applications/:id/status
  - Purpose: Update application status
  - Auth: Admin

## Notes

- MongoDB Atlas connection string is provided via `MONGODB_URI`.
- JWT secret is provided via `JWT_SECRET`.
- The frontend should use `VITE_API_URL=http://localhost:5000/api`.

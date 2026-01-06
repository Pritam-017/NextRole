# 🚀 NextRole - Job Portal MERN Stack

A modern job portal connecting job seekers with recruiters, built with MERN stack.

---

## ⚡ Quick Start

### Prerequisites
- Node.js v14+
- MongoDB running locally

### Setup (5 minutes)

**Backend:**
```bash
cd server
npm install
npm run dev  # runs on http://localhost:5000
```

**Frontend:**
```bash
cd client
npm install
npm run dev  # runs on http://localhost:3000
```

---

## 🌟 Features

**Job Seekers:** Search jobs, apply, track applications, manage profile
**Recruiters:** Post jobs, manage company, view applications, update status
**Admins:** Verify accounts, moderate content

---

## 🛠️ Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, Redux Toolkit, React Router v6
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, Bcryptjs

---

## 📋 Project Structure

```
client/          # React frontend
├── src/
│   ├── components/    # Navbar, Footer, JobSearch, JobCard
│   ├── pages/         # Home, Login, Register, Jobs, JobDetail, Profile, Dashboards
│   ├── redux/         # Auth, Jobs, Applications slices
│   └── services/      # API service layer
└── index.html

server/          # Express backend
├── controllers/  # Business logic
├── models/       # User, Company, Job, Application schemas
├── routes/       # API endpoints
├── middleware/   # Auth, role checking
└── server.js
```

---

## 🗄️ Database Models

- **User:** name, email, password, role (jobseeker/recruiter/admin), phone, location, resume, skills
- **Company:** name, description, location, website, recruiterId
- **Job:** title, description, requirements, salary, jobType, experienceLevel, location, companyId
- **Application:** jobId, userId, status (Applied/Rejected/Accepted), appliedAt

---

## 🔐 Authentication

- JWT token-based
- Passwords hashed with bcryptjs
- Role-based access control (Job Seeker, Recruiter, Admin)

---

## 🔧 Environment Setup

**Backend (.env):**
```
MONGODB_URI=mongodb://localhost:27017/nextrole
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

**Frontend (.env.local):**
```
VITE_API_URL=http://localhost:5000/api
```

---

## 🎯 How to Use

1. **Sign up** as Job Seeker or Recruiter
2. **Job Seeker:** Browse jobs, apply, track applications
3. **Recruiter:** Create company, post jobs, review applicants, update status
4. **Admin:** Access admin dashboard for moderation

---

## 🚀 Deployment

- **Frontend:** Build with `npm run build`, deploy `dist/` to Vercel/Netlify
- **Backend:** Deploy to Heroku/Railway with MongoDB Atlas
- Update environment variables in production

---

## 🐛 Troubleshooting

- **Port in use:** `netstat -ano | findstr :5000` (Windows) to find and kill process
- **MongoDB error:** Ensure MongoDB is running on port 27017
- **CORS errors:** Check FRONTEND_URL in .env matches your frontend URL
- **Modules issue:** Delete node_modules and package-lock.json, run `npm install`

---

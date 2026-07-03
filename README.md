# Smart Recruitment Applicant Tracking System (ATS)

A full-stack Applicant Tracking System that lets companies post jobs, candidates apply, and recruiters/interviewers manage the hiring pipeline — from application to interview to feedback.

Built with a **Django REST Framework** backend and a **React (Vite)** frontend, using JWT authentication and role-based access control.

## Features

- **Role-based accounts** — Admin, Recruiter, Candidate, and Interviewer roles with permission-scoped API access
- **JWT authentication** — register, login, token refresh, and profile endpoints
- **Job postings** — create, list, update, and close job listings with salary range, location, and deadline
- **Applications** — candidates apply with a resume upload and cover letter; recruiters track application status (applied → screening → interview → offered → rejected → hired)
- **Interview scheduling** — schedule interviews for applications and track their status
- **Feedback** — interviewers leave ratings and comments after interviews
- **Public enquiry form** — for general inbound enquiries
- **Media handling** — resume/profile picture uploads served via Django media storage

## Tech Stack

**Backend**
- Django 6 + Django REST Framework
- Simple JWT for authentication
- SQLite (default, dev database)
- django-cors-headers

**Frontend**
- React 19 + Vite
- React Router
- Axios
- Tailwind CSS
- Font Awesome, React CountUp

## Project Structure

```
├── ats/                  # Django project settings, root URLs, WSGI/ASGI
├── recruitment/          # Main Django app: models, views, serializers, permissions
│   └── migrations/
├── frontend/              # React + Vite single-page app
│   └── src/
│       ├── pages/         # Landing, Login, Register, Dashboard, JobList, ApplyJob, ApplicationList, CreateJob
│       └── components/
├── media/                 # Uploaded resumes / profile pictures (dev only)
├── manage.py
└── db.sqlite3              # Dev database
```

## Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+ and npm

### Backend setup

```bash
# from the project root
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

pip install -r frontend/requirements.txt   # backend dependencies

python manage.py migrate
python manage.py createsuperuser            # optional, for /admin access
python manage.py runserver
```

The API will be available at `http://127.0.0.1:8000/api/`.

### Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://127.0.0.1:5173/`.

> The frontend expects the Django API to be running on `http://127.0.0.1:8000`. Update the base URL in the frontend Axios config if your backend runs elsewhere.

## API Overview

| Endpoint | Description |
|---|---|
| `POST /api/auth/register/` | Register a new user |
| `POST /api/auth/login/` | Obtain JWT access/refresh tokens |
| `POST /api/auth/token/refresh/` | Refresh access token |
| `GET/PUT /api/auth/profile/` | View/update the logged-in user's profile |
| `GET/POST /api/jobs/` | List or create job postings |
| `GET/PUT/DELETE /api/jobs/<id>/` | Retrieve, update, or delete a job |
| `GET/POST /api/applications/` | List or submit applications |
| `GET/PUT/DELETE /api/applications/<id>/` | Manage a specific application |
| `GET/POST /api/interviews/` | List or schedule interviews |
| `GET/PUT/DELETE /api/interviews/<id>/` | Manage a specific interview |
| `GET/POST /api/feedback/` | List or submit interview feedback |
| `GET/PUT/DELETE /api/feedback/<id>/` | Manage specific feedback |
| `POST /api/enquiry/` | Submit a general enquiry |

## Environment Notes

- `DEBUG = True` and a hardcoded `SECRET_KEY` are set for local development in `ats/settings.py`. **Before deploying, move the secret key and debug flag to environment variables and set `ALLOWED_HOSTS`.**
- `CORS_ALLOW_ALL_ORIGINS = True` is enabled for development convenience; restrict this in production.
- SQLite is used by default; swap in PostgreSQL/MySQL for production via `DATABASES` in `ats/settings.py`.

## License

This project currently has no license specified. Add a `LICENSE` file if you intend to open-source it.


#GITIGNORE
# Python
__pycache__/
*.py[cod]
*$py.class
venv/
env/
.venv/
*.egg-info/

# Django
db.sqlite3
db.sqlite3-journal
media/
staticfiles/
*.log

# Node / frontend
frontend/node_modules/
frontend/dist/
frontend/.vite/
npm-debug.log*

# Environment variables
.env
.env.local

# Editor/OS
.vscode/
.idea/
.DS_Store
Thumbs.db

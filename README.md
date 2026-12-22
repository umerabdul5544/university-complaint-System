# CampusCare – Campus Complaint & Maintenance Management System

SPM (CSE-494) final-term project. Students submit complaints about campus facilities
(classrooms, labs, furniture, electricity, internet). The admin views them, updates their
status and prints a complaint summary report.

## How to run

1. Install Node.js (version 18 or newer). Nothing else is needed, there are no npm packages.
2. Open a terminal in the project folder (`SPM FINAL`) and run:

   ```
   npm start
   ```

   (same as `node backend/server.js`)

3. Open **http://localhost:3000** in Chrome or Edge.

| Role    | Email                     | Password |
|---------|---------------------------|----------|
| Admin   | Adminpanel@gmail.com      | Admin123 |

Students create their own account from the sign-in page. Only complaints that students submit are stored and shown.

## Folder structure

```
SPM FINAL/
├── frontend/                 what the user sees (HTML, CSS, JavaScript)
│   ├── index.html            sign in / create account
│   ├── student.html          student dashboard
│   ├── admin.html            admin dashboard + summary report
│   ├── css/style.css         all styles
│   └── js/
│       ├── common.js         shared helpers: icons, API calls, toasts, drawer
│       ├── auth.js           sign in / register page
│       ├── student.js        student dashboard
│       └── admin.js          admin dashboard + summary report
├── backend/                  Node.js server (no npm packages)
│   ├── server.js             starts the server, serves the frontend, passes /api calls on
│   ├── routes.js             the API: login/register, complaints, status updates
│   └── db.js                 reads and writes the database file
├── database/
│   └── db.json               local database (users, complaints, status_updates)
├── report/
│   ├── SPM_Project_Report.pdf   Project Management Report
│   ├── report.html              source of the report (open in Chrome → Ctrl+P to re-export)
│   └── screenshots/
├── package.json
└── README.md
```

## Modules (max 3)

1. **User & Authentication**: register, login, logout (2 roles: Student, Admin)
2. **Complaint Management**: submit complaint, track status, view details & history
3. **Admin Management & Summary**: view all, filter, update status with remark, printable summary

## API

| Method | URL                    | Who      | What it does                      |
|--------|------------------------|----------|-----------------------------------|
| POST   | /api/register          | anyone   | create a student account          |
| POST   | /api/login             | anyone   | sign in, returns a session token  |
| POST   | /api/logout            | anyone   | end the session                   |
| GET    | /api/complaints        | both     | admin: all, student: own only     |
| POST   | /api/complaints        | student  | submit a new complaint            |
| PATCH  | /api/complaints/:id    | admin    | change status and add a remark    |

## Database

All data is saved in `database/db.json`, a plain text file you can open in Notepad.
Delete this file to start with an empty database; it is created again with the admin
account the next time the server starts.

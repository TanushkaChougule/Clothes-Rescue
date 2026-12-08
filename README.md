# Clothes Rescue - Local Development

This project is configured to run completely on your laptop for your submission.

## Requirements

- Node.js installed
- Internet connection for MongoDB Atlas and Cloudinary (the project uses the credentials in `backend/.env`)

## Run the project

Open a terminal in the project folder and run:

```bash
cd backend
npm install
npm start
```

Then open:

```text
http://localhost:5000
```

You do NOT need Netlify, Vercel, or Render.

## Important

- Keep `backend/.env` on your laptop and never upload it publicly.
- Do not open the HTML files by double-clicking them. Use `http://localhost:5000` after starting the backend.
- The frontend now uses the local API at `/api` instead of the old Render URL.
- Uploaded donation images continue to use Cloudinary.
- User and donation data continue to use MongoDB configured in `backend/.env`.

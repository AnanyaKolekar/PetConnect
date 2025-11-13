# PetConnect

PetConnect is a full-stack MERN application that helps people discover, adopt, and list pets for sale. The project includes a Node/Express API, MongoDB models, React frontend, and Tailwind-powered UI styling.

## Project Structure

```
petconnect/
├── backend/
│   ├── config/
│   ├── data/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── src/
    ├── index.html
    └── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- MongoDB instance (local or MongoDB Atlas)

### Backend Setup (`petconnect/backend`)

```bash
cd backend
npm install
```

Create a `.env` file based on the defaults:

```
MONGO_URI=mongodb://localhost:27017/petconnect
JWT_SECRET=supersecretkey
PORT=5000
```

Run the development server:

```bash
npm run dev
```

Seed the database with dummy users and pets:

```bash
npm run seed        # import data
npm run seed -- -d  # destroy data
```

### Frontend Setup (`petconnect/frontend`)

```bash
cd frontend
npm install
```

Create an optional `.env` to override API defaults:

```
VITE_API_URL=http://localhost:5000/api
VITE_ASSET_URL=http://localhost:5000
```

Start the React app:

```bash
npm run dev
```

The frontend runs on [http://localhost:3000](http://localhost:3000) and proxies requests to the backend running on port `5000`.

## API Overview

Base URL: `http://localhost:5000/api`

- `POST /users/register` – create a new user (returns JWT)
- `POST /users/login` – authenticate user (returns JWT)
- `GET /users/profile` – fetch current user (requires `Authorization: Bearer <token>`)
- `GET /pets` – list all pets
- `POST /pets` – create a new pet listing (multipart form, requires auth)
- `GET /pets/:id` – fetch a single pet record
- `DELETE /pets/:id` – remove a pet (owner or admin only)

Uploaded images are served from `/uploads/<filename>`.

## Frontend Highlights

- React Router for client-side navigation
- Framer Motion toggle between login/register views
- Axios instance with JWT-aware requests
- Tailwind CSS for the modern sky-blue theme, gradients, and utility classes
- Role-aware dashboards for adopters and sellers with protected routing
- Components: Navbar with profile menu, animated auth toggle, Pet Card, Add Pet Form, Login/Register Form

## Dummy Credentials

After seeding the database you can log in using:

- `admin@petconnect.com` / `password123`
- `alice@petconnect.com` / `password123`
- `sam@petconnect.com` / `password123`

## Next Steps

- Replace the sample `.env` secrets for production use.
- Configure persistent image storage (S3, Cloudinary, etc.) before deploying.
- Add validation, pagination, and real-time chat as future enhancements.

Enjoy building with PetConnect! 🐾


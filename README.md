# Full-Stack Personal Portfolio Website

A modern, fully responsive full-stack personal portfolio built with React.js, Node.js, Express, and MongoDB.

## Features
- Modern UI with Tailwind CSS and Framer Motion animations.
- Dark / Light mode toggle.
- Admin dashboard to manage projects and certifications.
- Contact form that stores messages in the database.
- Fully responsive design.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, React Router.
- **Backend**: Node.js, Express, Mongoose, JWT authentication.
- **Database**: MongoDB.

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB running locally or a MongoDB Atlas URI

### Installation & Setup

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd portfolio-website
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   ```
   - Create a `.env` file in the `backend` directory (already created if generated via tool) with the following:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
     JWT_SECRET=super_secret_jwt_key_for_portfolio
     ADMIN_USERNAME=admin
     ADMIN_PASSWORD=password123
     ```
   - Run the backend:
     ```bash
     npm run dev
     ```

3. **Frontend Setup**:
   ```bash
   cd ../frontend
   npm install
   ```
   - Run the frontend:
     ```bash
     npm run dev
     ```
   - Open your browser and navigate to `http://localhost:5173`.

## Deployment

### 1. Database (MongoDB Atlas)
- Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
- Get your connection string and replace `MONGODB_URI` in your backend deployment environment variables.

### 2. Backend (Render)
- Push your code to GitHub.
- Create a new Web Service on [Render](https://render.com/).
- Connect your GitHub repository and select the `backend` folder as the root directory.
- Set the Build Command to `npm install` and the Start Command to `node server.js`.
- Add all environment variables (PORT, MONGODB_URI, JWT_SECRET, ADMIN_USERNAME, ADMIN_PASSWORD).

### 3. Frontend (Vercel)
- Create a new project on [Vercel](https://vercel.com/).
- Connect your GitHub repository and select the `frontend` folder as the root directory.
- Vercel will automatically detect Vite and configure the build settings.
- Click Deploy.
- Make sure to update the backend API URL in your frontend code (`axios` calls) from `http://localhost:5000` to your deployed backend URL.

## Usage
- View the portfolio at the root URL `/`.
- Access the Admin Dashboard at `/admin` using the `ADMIN_USERNAME` and `ADMIN_PASSWORD` you set in the `.env` file. From there, you can add/delete projects and certifications, and view contact messages.

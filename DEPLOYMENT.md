# Placement Prep Platform - Deployment Guide

## 🚀 Deploy Backend to Render

### Prerequisites
1. Push your code to a GitHub repository
2. Create a MongoDB Atlas account and get your connection string

### Steps for Render Deployment

1. **Create a Web Service on Render:**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name:** `placement-prep-backend`
     - **Runtime:** `Node`
     - **Build Command:** `npm install`
     - **Start Command:** `npm start`

2. **Add Environment Variables:**
   - `MONGODB_URI`: Your MongoDB Atlas connection string (e.g., `mongodb+srv://<username>:<password>@cluster.mongodb.net/placementprep`)
   - `JWT_SECRET`: A secure random string (use a generator)
   - `PORT`: `5000`

3. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Your backend will be available at something like: `https://placement-prep-backend.onrender.com`

---

## 🌐 Deploy Frontend to Vercel

### Prerequisites
- Your backend must be deployed first

### Steps for Vercel Deployment

1. **Deploy via Vercel CLI (recommended):**
   ```bash
   cd frontend
   npm i -g vercel
   vercel login
   vercel
   ```

   Or deploy via GitHub:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset:** `Create React App`
     - **Build Command:** `npm run build` (or leave empty)
     - **Output Directory:** `build` (or leave empty)

2. **Add Environment Variables:**
   - `REACT_APP_API_URL`: Your Render backend URL (e.g., `https://placement-prep-backend.onrender.com/api`)

3. **Deploy:**
   - Click "Deploy"
   - Your frontend will be available at something like: `https://placement-prep-frontend.vercel.app`

---

## ⚠️ Important Notes

1. **CORS Configuration:**
   - The backend is already configured with CORS. If you need to restrict domains, update `backend/server.js`:
     ```javascript
     app.use(cors({
       origin: 'https://your-frontend.vercel.app'
     }));
     ```

2. **MongoDB Atlas:**
   - Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Network Access: Allow IP `0.0.0.0/0` for deployment

3. **Testing Locally First:**
   - Backend: `cd backend && npm run dev`
   - Frontend: `cd frontend && npm start`
   - Update `REACT_APP_API_URL` to your local backend URL for testing

---

## 📁 Project Structure
```
placement-prep-platform/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── vercel.json
└── README.md
```

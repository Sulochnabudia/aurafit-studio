# AuraFit Studio — Wellness & Fitness Web Application

A responsive React web application for a modern yoga, movement, and strength studio featuring full **Firebase Authentication**, protected member routes, and dynamic user states.

## Live Links
- **Live Website (Vercel):** [https://vercel.app](https://vercel.app) *(Replace with your exact Vercel URL after deployment)*
- **GitHub Repository:** (https://github.com/Sulochnabudia/aurafit-studio)

---

## Features Implemented
- **Authentication System (Firebase Auth):**
  - Email & Password Sign Up with automatic profile display name setup.
  - Email & Password Login with user-friendly error messages.
  - One-click **Google Sign-In** popup integration.
  - Password Reset flow via email (`/forgot-password`).
- **Protected Routing (`react-router-dom`):**
  - `/dashboard` is wrapped in a `ProtectedRoute` guard that redirects unauthenticated users to `/login` and returns them after login.
  - Logged-in users visiting `/login` or `/signup` are automatically redirected to `/dashboard`.
- **Dynamic UI & Navigation:**
  - Navbar updates dynamically based on auth state (shows user avatar initial, display name, Dashboard link, and Logout button when signed in).
  - Contact form on the Home page auto-fills the logged-in user's name and email.
  - Responsive mobile navigation menu and smooth hash-link scrolling across routes.

---

## Tech Stack
- **Frontend:** React (Vite), React Router DOM
- **Authentication:** Firebase Authentication (Email/Password & Google Provider)
- **Styling:** Custom CSS3 (Responsive Grid/Flexbox, CSS Variables)
- **Deployment:** Vercel (SPA rewrite configured via `vercel.json`)

---

## Project Structure
```text
aurafit-studio/
├── .env.example          # Environment variable template
├── vercel.json           # SPA routing configuration for Vercel
├── src/
│   ├── firebase.js       # Firebase app & auth initialization
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   └── ForgotPassword.jsx
│   ├── App.jsx
│   └── index.css
```

---

## Local Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd aurafit-studio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Fill in your Firebase project credentials inside `.env`.

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   - Open your browser and visit: **  ➜  http://localhost:5173/   **

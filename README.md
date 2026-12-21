# SKB Portfolio - Futuristic 3D Embedded & IoT Portfolio

A production-ready, futuristic personal portfolio website for **Sarathkumar Balaji (SKB)** - Embedded Systems & IoT Engineer.

## 🚀 Features

- **Interactive 3D Hero** - PCB motherboard with animated components, circuit traces, and floating particles
- **Glassmorphism UI** - Premium glass design system with neon accents
- **Smooth Animations** - GSAP, Framer Motion, and Three.js powered animations
- **Full-Stack Architecture** - React + Vite frontend, Node.js + Express backend
- **Supabase Database** - PostgreSQL with Row Level Security
- **Supabase Storage** - Image upload and management
- **Firebase Authentication** - Secure admin authentication
- **SMTP Email** - Contact form notifications via Gmail
- **Admin Dashboard** - Complete CRUD for skills, projects, services, messages

## 🛠 Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS
- Three.js + React Three Fiber + Drei
- GSAP + ScrollTrigger
- Framer Motion
- Lucide React

### Backend
- Node.js + Express
- Firebase Admin SDK
- Supabase JavaScript SDK
- Nodemailer (Gmail SMTP)

### Database & Storage
- Supabase PostgreSQL
- Supabase Storage

### Deployment
- Netlify (Frontend)
- Render (Backend)

## 📦 Project Structure

```
skb-portfolio/
├── frontend/                 # React + Vite application
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/          # Glassmorphism UI components
│   │   │   ├── 3d/          # Three.js components
│   │   │   └── sections/    # Page sections
│   │   ├── pages/
│   │   │   └── admin/       # Admin dashboard pages
│   │   ├── layouts/         # Page layouts
│   │   ├── context/         # React contexts (Auth, Toast)
│   │   ├── services/        # API services
│   │   ├── hooks/           # Custom hooks
│   │   └── styles/          # Global styles
│   └── ...
├── backend/                  # Express.js API
│   ├── src/
│   │   ├── config/          # Database, Firebase, Storage
│   │   ├── controllers/     # Route controllers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth middleware
│   │   ├── services/        # Business logic
│   │   └── utils/           # Validation utilities
│   └── ...
└── database/                 # SQL schemas and seeds
    ├── schema.sql
    └── seed.sql
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Supabase account
- Firebase project
- Gmail account with App Password

### 1. Clone and Setup

```bash
# Frontend
cd frontend
npm install
cp .env.example .env
# Edit .env with your values

# Backend
cd ../backend
npm install
cp .env.example .env
# Edit .env with your values
```

### 2. Database Setup

1. Create a new Supabase project
2. Run `database/schema.sql` in Supabase SQL Editor
3. Run `database/seed.sql` to populate initial data
4. Create a Storage bucket named `project-images` (public)

### 3. Firebase Setup

1. Create Firebase project
2. Enable Authentication (Email/Password)
3. Generate Service Account key
4. Add authorized admin emails to `ADMIN_EMAILS`

### 4. Environment Variables

**Backend (.env):**
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
ADMIN_EMAILS=admin@skb.com,your-email@example.com
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-gmail-app-password
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:5000/api
VITE_ADMIN_EMAILS=admin@skb.com,your-email@example.com
```

### 5. Run Development

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Visit `http://localhost:5173`

## 🌐 Deployment

### Frontend (Netlify)
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables
5. Update `netlify.toml` with your backend URL

### Backend (Render)
1. Create new Web Service
2. Connect GitHub repository
3. Build command: `npm install`
4. Start command: `npm start`
4. Add environment variables from `.env.example`
5. Update `render.yaml` with your frontend URL

## 📚 API Endpoints

### Public
- `GET /api/skills` - List all skills
- `GET /api/projects` - List all projects
- `GET /api/services` - List all services
- `POST /api/messages` - Submit contact form

### Admin (Requires Firebase Auth)
- `GET /api/admin/dashboard` - Dashboard metrics
- `POST/PUT/DELETE /api/admin/skills` - Skills CRUD
- `POST/PUT/DELETE /api/admin/projects` - Projects CRUD
- `POST /api/admin/projects/upload-image` - Upload project image
- `POST/PUT/DELETE /api/admin/services` - Services CRUD
- `GET/PUT/DELETE /api/admin/messages` - Messages management
- `GET/PUT /api/admin/settings` - Portfolio settings

## 🔒 Security

- Firebase ID token verification on all admin routes
- Admin email allowlist authorization
- Helmet.js security headers
- CORS configuration
- Rate limiting
- Input validation
- Secure environment variables

## 🎨 Customization

### Colors (tailwind.config.js)
```js
colors: {
  primary: { DEFAULT: '#00e5ff', ... },
  secondary: { DEFAULT: '#10b981', ... },
  accent: { DEFAULT: '#fbbf24', ... },
  dark: { DEFAULT: '#0a0a1a', ... }
}
```

### 3D Scene
Modify `frontend/src/components/3d/PCBMotherboard.jsx` to customize the PCB scene.

## 📝 License

MIT License - feel free to use for your own portfolio!

## 👨‍💻 Author

**Sarathkumar Balaji (SKB)**
- Embedded Systems & IoT Engineer
- GitHub: [@skb](https://github.com/skb)
- LinkedIn: [@skb](https://linkedin.com/in/skb)
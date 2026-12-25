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
- **Email** - Contact notifications and sender confirmations via EmailJS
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
- EmailJS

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
- EmailJS account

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
3. Create an Authentication user for each admin who should sign in
4. Copy the Firebase Web API key into `VITE_FIREBASE_API_KEY` in the frontend and `FIREBASE_API_KEY` in the backend
5. Set the same authorized admin emails in frontend `VITE_ADMIN_EMAILS` and backend `ADMIN_EMAILS`
6. Configure Firebase project ID in `FIREBASE_PROJECT_ID`

### 4. Environment Variables

**Backend (.env):**
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
ADMIN_EMAILS=admin@skb.com,your-email@example.com
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:5000/api
VITE_ADMIN_EMAILS=admin@skb.com,your-email@example.com
VITE_FIREBASE_API_KEY=your-firebase-web-api-key
VITE_EMAILJS_SERVICE_ID=your-emailjs-service-id
VITE_EMAILJS_PUBLIC_KEY=your-emailjs-public-key
VITE_EMAILJS_NOTIFICATION_TEMPLATE_ID=your-notification-template-id
VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID=your-auto-reply-template-id
```

### 5. Configure EmailJS

EmailJS sends the two emails from the browser after the backend saves the submission. Follow these steps:

1. **Connect your inbox.** Sign up at [EmailJS](https://www.emailjs.com/), open **Email Services**, choose **Add New Service**, select your email provider, and connect the account that should send the messages. Verify the sender if your provider requires it. Copy the resulting **Service ID**.
   See [EmailJS: Adding an email service](https://www.emailjs.com/docs/tutorial/adding-email-service/).
2. **Create the inbox notification template.** Open **Email Templates** and create a template. Set **To Email** to your own inbox address (type it directly; do not use a form-supplied recipient). Set **Reply-To** to `{{reply_to}}` and, if available, **From Name** to `{{from_name}}`. A sample subject and body:
   ```text
   Subject: New portfolio message from {{from_name}}

   Name: {{from_name}}
   Email: {{reply_to}}
   Phone: {{phone}}
   Service: {{service}}
   Project idea: {{project_idea}}
   Message: {{message}}
   Submitted: {{submitted_at}}
   ```
   Save the template and copy its **Template ID**.
3. **Create the submitter confirmation template.** Create another template. Set **To Email** to `{{to_email}}`, **From Name** to your portfolio name, and use this subject and body so the sender knows their message was received:
   ```text
   Subject: Thanks for reaching out, {{to_name}}

   Hi {{to_name}},

   Thank you for contacting me through my portfolio. I have received your message and will get back to you as soon as possible.

   Your message:
   Service: {{service}}
   Project idea: {{project_idea}}
   Message: {{message}}

   Best regards,
   Sarathkumar Balaji
   ```
   Save it and copy this template's **Template ID**. The form sends this confirmation to the email address the sender entered.
4. **Copy the public key.** In the EmailJS dashboard, open your account's API keys and copy the **Public Key**. The frontend needs the public key; it must not contain an EmailJS private key.
5. **Set frontend variables.** In `frontend/.env` (create it from `frontend/.env.example`), replace the placeholders:
   ```env
   VITE_EMAILJS_SERVICE_ID=service_id_from_step_1
   VITE_EMAILJS_PUBLIC_KEY=public_key_from_step_4
   VITE_EMAILJS_NOTIFICATION_TEMPLATE_ID=template_id_from_step_2
   VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID=template_id_from_step_3
   ```
6. **Allow your website origins.** In EmailJS **Domains**, add `http://localhost:5173` for local testing and your deployed site origin (for example, `https://your-site.netlify.app`). Use the origin only—no page path or trailing slash. See [EmailJS: Domain allowlist](https://www.emailjs.com/docs/faq/can-i-add-my-domain-to-allowlist/).
7. **Restart and test.** Restart `npm run dev` after changing `.env`, submit the contact form, and verify that the message appears in Admin → Messages, the notification reaches your inbox, and the sender receives the thank-you/received confirmation above. In production, set the same four `VITE_EMAILJS_*` values in Netlify and redeploy.

The service ID, template IDs, and public key are intentionally visible to the browser. Keep the notification recipient fixed in its template, allowlist only your website origins, and never put an EmailJS private key or email-provider password in frontend variables. If EmailJS is not configured or an email fails, the submission is still saved and the form reports that email delivery did not complete.

### 6. Run Development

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
4. Add `VITE_API_URL`, `VITE_ADMIN_EMAILS`, `VITE_FIREBASE_API_KEY`, and the four `VITE_EMAILJS_*` values from `frontend/.env.example` in Netlify environment variables, then redeploy
5. Add the deployed frontend origin to EmailJS allowed origins
6. Update `netlify.toml` with your backend URL

### Backend (Render)
1. Create new Web Service
2. Connect GitHub repository
3. Set the service root directory to `backend` (already set in `backend/render.yaml`)
4. Build command: `npm install`
5. Start command: `npm start`
6. Set the backend Supabase and Firebase environment variables; in particular, `FIREBASE_API_KEY` must be set for admin-token verification. No mail-provider credentials are needed on the backend.
7. Set `FRONTEND_URL` to the deployed frontend origin and keep `VITE_API_URL` set to `https://portfolio-4wy1.onrender.com/api` (or the actual active Render URL) in the frontend deployment. The free Render plan may sleep when idle, so its first request can take up to about 90 seconds; the frontend now allows that startup delay.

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
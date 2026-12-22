import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

dotenv.config();

// Load application modules after dotenv so database.js sees the configured
// Supabase URL and key when it creates the client.
const [{ connectDB }, { initializeFirebase }, { default: apiRoutes }] = await Promise.all([
  import('./src/config/database.js'),
  import('./src/config/firebase.js'),
  import('./src/routes/index.js')
]);

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map(origin => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

// Initialize services
initializeFirebase();
connectDB();

// Middleware
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));
app.use(cors({
  origin: allowedOrigins.length === 1 ? allowedOrigins[0] : allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: 'Too many requests, please try again later.' }
});
app.use('/api/', limiter);

// Health check
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Server is running', timestamp: new Date().toISOString() });
});

// API index for direct browser checks
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Portfolio API is running',
    endpoints: {
      health: '/health',
      skills: '/api/skills',
      projects: '/api/projects',
      services: '/api/services',
      messages: 'POST/api/messages'
    }
  });
});

// Explain the contact endpoint when someone opens its URL in a browser (GET).
app.get('/api/messages', (req, res) => {
  res.json({
    success: true,
    message: 'The messages endpoint is available. Submit a POST request from the contact form.',
    method: 'POST',
    endpoint: '/api/messages',
    requiredFields: ['name', 'email', 'message']
  });
});

// API routes
app.use('/api', apiRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 SKB Portfolio Backend running on http://localhost:${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
});

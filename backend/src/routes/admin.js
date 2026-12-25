import { Router } from 'express';
import fileUpload from 'express-fileupload';
import { authenticateAdmin } from '../middleware/auth.js';
import {
  getDashboard,
  getAdminSkills, getAdminProjects, getAdminServices,
  createSkill, updateSkill, deleteSkill,
  createProject, updateProject, deleteProject,
  createService, updateService, deleteService,
  getMessages, getMessage, updateMessage, deleteMessage,
  getSettings, updateSettings,
  uploadProjectImage
} from '../controllers/adminController.js';

const router = Router();

// Validate a newly issued Firebase token before the client opens the dashboard.
router.post('/session', authenticateAdmin, (req, res) => {
  res.json({ success: true, user: { email: req.user.email, uid: req.user.uid } });
});

// All admin routes require authentication
router.use(authenticateAdmin);

// Dashboard
router.get('/dashboard', getDashboard);
router.get('/skills', getAdminSkills);
router.get('/projects', getAdminProjects);
router.get('/services', getAdminServices);

// Skills
router.post('/skills', createSkill);
router.put('/skills/:id', updateSkill);
router.delete('/skills/:id', deleteSkill);

// Projects
router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);
router.post('/projects/upload-image', fileUpload({
  limits: { fileSize: 5 * 1024 * 1024 }
}), uploadProjectImage);

// Services
router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);

// Messages
router.get('/messages', getMessages);
router.get('/messages/:id', getMessage);
router.put('/messages/:id', updateMessage);
router.delete('/messages/:id', deleteMessage);

// Settings
router.get('/settings', getSettings);
router.put('/settings', updateSettings);

export default router;

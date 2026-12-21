import { Router } from 'express';
import {
  getSkills,
  getProjects,
  getServices,
  submitMessage
} from '../controllers/publicController.js';

const router = Router();

router.get('/skills', getSkills);
router.get('/projects', getProjects);
router.get('/services', getServices);
router.post('/messages', submitMessage);

export default router;
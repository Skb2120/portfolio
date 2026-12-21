import { verifyIdToken } from '../config/firebase.js';
import supabase from '../config/database.js';

export async function authenticateAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const result = await verifyIdToken(token);

    if (!result.success) {
      return res.status(401).json({ success: false, message: result.message });
    }

    const { decodedToken } = result;
    const adminEmails = (process.env.ADMIN_EMAILS || 'admin@skb.com')
      .split(',')
      .map(email => email.trim().toLowerCase())
      .filter(Boolean);

    if (!decodedToken.email || !adminEmails.includes(decodedToken.email.toLowerCase())) {
      return res.status(403).json({ success: false, message: 'Admin access required' });
    }

    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(500).json({ success: false, message: 'Authentication failed' });
  }
}

export async function optionalAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const result = await verifyIdToken(token);
      if (result.success) {
        req.user = result.decodedToken;
      }
    }
    next();
  } catch (error) {
    next();
  }
}

export default { authenticateAdmin, optionalAuth };

import { Router } from 'express';
import controller from '../controllers/userController';
import { authenticate, requireAdmin } from '../middleware/auth';

const router = Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'User Service API (TS)', availableRoutes: ['POST /api/users/login'] });
});

router.post('/login', controller.login);
router.post('/register', controller.register);

router.get('/profile', authenticate, controller.getProfile);
router.put('/profile', authenticate, controller.updateProfile);
router.put('/change-password', authenticate, controller.changePassword);

router.get('/users', authenticate, requireAdmin, controller.getAllUsers);
router.get('/users/:id', authenticate, requireAdmin, controller.getUserById);
router.put('/users/:id', authenticate, requireAdmin, controller.updateUser);
router.delete('/users/:id', authenticate, requireAdmin, controller.deleteUser);

export default router;




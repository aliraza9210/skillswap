import { Router } from 'express';
import * as adminController from '../controllers/admin.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';

const router = Router();

// All admin routes require admin role
router.use(verifyJWT, requireRole('admin'));

router.get('/stats', adminController.getStats);
router.get('/users', adminController.getUsers);
router.patch('/users/:id/suspend', adminController.suspendUser);
router.patch('/users/:id/unsuspend', adminController.unsuspendUser);
router.patch('/users/:id/verify', adminController.verifyUserManually);
router.delete('/users/:id', adminController.deleteUser);
router.get('/reports', adminController.getReports);
router.patch('/reports/:id/resolve', adminController.resolveReport);
router.get('/analytics', adminController.getAnalytics);

export default router;

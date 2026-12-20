import { Router } from 'express';
import * as skillController from '../controllers/skill.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';

const router = Router();

// Public routes
router.get('/', skillController.getSkills);
router.get('/search', skillController.searchSkills);
router.get('/categories', skillController.getCategories);

// Admin-only routes
router.post('/categories', verifyJWT, requireRole('admin'), skillController.createCategory);
router.patch('/categories/:id', verifyJWT, requireRole('admin'), skillController.updateCategory);
router.post('/', verifyJWT, requireRole('admin'), skillController.createSkill);
router.patch('/:id', verifyJWT, requireRole('admin'), skillController.updateSkill);
router.delete('/:id', verifyJWT, requireRole('admin'), skillController.deleteSkill);

export default router;

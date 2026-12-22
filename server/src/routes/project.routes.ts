import { Router } from 'express';
import { createProjectSchema, updateProjectSchema } from '../validators/project.validator';
import validate from '../middleware/validate';
import * as projectController from '../controllers/project.controller';

const router = Router();

router.get('/', projectController.getProjects);
router.get('/:slug', projectController.getProjectBySlug);
router.post('/', validate(createProjectSchema), projectController.createProject);
router.put('/:id', validate(updateProjectSchema), projectController.updateProject);
router.delete('/:id', projectController.deleteProject);

export default router;
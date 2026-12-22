import { Router } from 'express';
import { createSkillSchema, updateSkillSchema } from '../validators/skill.validator';
import validate from '../middleware/validate';
import * as skillController from '../controllers/skill.controller';

const router = Router();

router.get('/', skillController.getSkills);
router.post('/', validate(createSkillSchema), skillController.createSkill);
router.put('/:id', validate(updateSkillSchema), skillController.updateSkill);
router.delete('/:id', skillController.deleteSkill);

export default router;
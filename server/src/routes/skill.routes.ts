import { Router } from "express";
import {
  createSkillSchema,
  updateSkillSchema,
} from "../validators/skill.validator";
import validate from "../middleware/validate";
import * as skillController from "../controllers/skill.controller";
import { protect } from "../middleware/auth";

const router = Router();

router.get("/", skillController.getSkills);
router.post(
  "/",
  protect,
  validate(createSkillSchema),
  skillController.createSkill,
);
router.put(
  "/:id",
  protect,
  validate(updateSkillSchema),
  skillController.updateSkill,
);
router.delete("/:id", protect, skillController.deleteSkill);

export default router;

import { Request, Response } from "express";
import * as skillService from "../services/skill.service";

export const getSkills = async (req: Request, res: Response) => {
  try {
    const skills = await skillService.getSkills(req.query);
    res.json({
      success: true,
      message: "Skills retrieved successfully",
      data: skills,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error retrieving skills", data: null });
  }
};

export const createSkill = async (req: Request, res: Response) => {
  try {
    const skill = await skillService.createSkill(req.body);
    res.status(201).json({
      success: true,
      message: "Skill created successfully",
      data: skill,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error creating skill", data: null });
  }
};

export const updateSkill = async (req: Request, res: Response) => {
  try {
    const skill = await skillService.updateSkill(req.params.id, req.body);
    if (!skill) {
      return res
        .status(404)
        .json({ success: false, message: "Skill not found", data: null });
    }
    res.json({
      success: true,
      message: "Skill updated successfully",
      data: skill,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error updating skill", data: null });
  }
};

export const deleteSkill = async (req: Request, res: Response) => {
  try {
    const skill = await skillService.deleteSkill(req.params.id);
    if (!skill) {
      return res
        .status(404)
        .json({ success: false, message: "Skill not found", data: null });
    }
    res.json({
      success: true,
      message: "Skill deleted successfully",
      data: skill,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error deleting skill", data: null });
  }
};

import { Request, Response } from "express";
import * as projectService from "../services/project.service";

export const getProjects = async (req: Request, res: Response) => {
  try {
    const projects = await projectService.getProjects(req.query);
    res.json({
      success: true,
      message: "Projects retrieved successfully",
      data: projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving projects",
      data: null,
    });
  }
};

export const getProjectBySlug = async (req: Request, res: Response) => {
  try {
    const project = await projectService.getProjectBySlug(req.params.slug);
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found", data: null });
    }
    res.json({
      success: true,
      message: "Project retrieved successfully",
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving project",
      data: null,
    });
  }
};

export const createProject = async (req: Request, res: Response) => {
  try {
    const project = await projectService.createProject(req.body);
    res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error creating project", data: null });
  }
};

export const updateProject = async (req: Request, res: Response) => {
  try {
    const project = await projectService.updateProject(req.params.id, req.body);
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found", data: null });
    }
    res.json({
      success: true,
      message: "Project updated successfully",
      data: project,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error updating project", data: null });
  }
};

export const deleteProject = async (req: Request, res: Response) => {
  try {
    const project = await projectService.deleteProject(req.params.id);
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found", data: null });
    }
    res.json({
      success: true,
      message: "Project deleted successfully",
      data: project,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error deleting project", data: null });
  }
};

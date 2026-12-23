import { Request, Response } from "express";
import * as certificateService from "../services/certificate.service";

export const getCertificates = async (req: Request, res: Response) => {
  try {
    const certificates = await certificateService.getCertificates(req.query);
    res.json({
      success: true,
      message: "Certificates retrieved successfully",
      data: certificates,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving certificates",
      data: null,
    });
  }
};

export const createCertificate = async (req: Request, res: Response) => {
  try {
    const certificate = await certificateService.createCertificate(req.body);
    res.status(201).json({
      success: true,
      message: "Certificate created successfully",
      data: certificate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating certificate",
      data: null,
    });
  }
};

export const updateCertificate = async (req: Request, res: Response) => {
  try {
    const certificate = await certificateService.updateCertificate(
      req.params.id,
      req.body,
    );
    if (!certificate) {
      return res
        .status(404)
        .json({ success: false, message: "Certificate not found", data: null });
    }
    res.json({
      success: true,
      message: "Certificate updated successfully",
      data: certificate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating certificate",
      data: null,
    });
  }
};

export const deleteCertificate = async (req: Request, res: Response) => {
  try {
    const certificate = await certificateService.deleteCertificate(
      req.params.id,
    );
    if (!certificate) {
      return res
        .status(404)
        .json({ success: false, message: "Certificate not found", data: null });
    }
    res.json({
      success: true,
      message: "Certificate deleted successfully",
      data: certificate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting certificate",
      data: null,
    });
  }
};

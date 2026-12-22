import { Request, Response } from 'express';
import * as miscService from './misc.service';
import { sendEmail } from '../utils/mailer';

export const submitContactForm = async (req: Request, res: Response) => {
  try {
    const message = await miscService.saveContactMessage(req.body);
    await sendEmail({
      to: process.env.CONTACT_EMAIL,
      subject: `New message from ${req.body.name}: ${req.body.subject}`,
      text: req.body.message,
    });
    res.status(201).json({ success: true, message: 'Message sent successfully', data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error sending message', data: null });
  }
};

export const getMessages = async (req: Request, res: Response) => {
  try {
    const messages = await miscService.getContactMessages();
    res.json({ success: true, message: 'Messages retrieved successfully', data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error retrieving messages', data: null });
  }
};

export const login = async (req: Request, res: Response) => {
  // Will be implemented later
  res.json({ message: 'Admin login' });
};

export const logout = async (req: Request, res: Response) => {
  // Will be implemented later
  res.json({ message: 'Admin logout' });
};

export const healthCheck = (req: Request, res: Response) => {
  res.json({ message: 'Health check OK' });
};
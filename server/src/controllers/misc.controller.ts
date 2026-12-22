import { Request, Response } from 'express';
import * as miscService from '../services/misc.service';
import * as authService from '../services/auth.service';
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
  try {
    const { username, password } = req.body;
    const token = await authService.login(username, password);

    res.cookie(process.env.COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.json({ success: true, message: 'Logged in successfully', data: null });
  } catch (error) {
    res.status(401).json({ success: false, message: error.message, data: null });
  }
};

export const logout = async (req: Request, res: Response) => {
  res.clearCookie(process.env.COOKIE_NAME);
  res.json({ success: true, message: 'Logged out successfully', data: null });
};

export const healthCheck = (req: Request, res: Response) => {
  res.json({ message: 'Health check OK' });
};
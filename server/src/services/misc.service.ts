import ContactMessage, { IContactMessage } from "../models/ContactMessage";
import Project from "../models/Project";
import Skill from "../models/Skill";
import Certificate from "../models/Certificate";

export const saveContactMessage = async (
  messageData: Partial<IContactMessage>,
): Promise<IContactMessage> => {
  const message = new ContactMessage(messageData);
  return await message.save();
};

export const getContactMessages = async (): Promise<IContactMessage[]> => {
  return await ContactMessage.find();
};

export const getDashboardStats = async () => {
  const totalProjects = await Project.countDocuments();
  const publishedProjects = await Project.countDocuments({ published: true });
  const totalSkills = await Skill.countDocuments();
  const totalCertificates = await Certificate.countDocuments();
  const totalMessages = await ContactMessage.countDocuments();
  const unreadMessages = await ContactMessage.countDocuments({ read: false });

  return {
    totalProjects,
    publishedProjects,
    totalSkills,
    totalCertificates,
    totalMessages,
    unreadMessages,
  };
};
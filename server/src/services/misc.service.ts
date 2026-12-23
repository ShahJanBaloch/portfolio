import ContactMessage, { IContactMessage } from "../models/ContactMessage";

export const saveContactMessage = async (
  messageData: Partial<IContactMessage>,
): Promise<IContactMessage> => {
  const message = new ContactMessage(messageData);
  return await message.save();
};

export const getContactMessages = async (): Promise<IContactMessage[]> => {
  return await ContactMessage.find();
};

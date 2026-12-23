import { Schema, model, Document } from "mongoose";
import { ContactMessage as ContactMessageType } from "shared";

export interface IContactMessage extends ContactMessageType, Document {}

const contactMessageSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    date: { type: String, required: true },
  },
  { timestamps: true },
);

const ContactMessage = model<IContactMessage>(
  "ContactMessage",
  contactMessageSchema,
);

export default ContactMessage;

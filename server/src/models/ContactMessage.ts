import { Schema, model, Document } from "mongoose";
import { ContactMessage as ContactMessageType } from "../../shared/src/types";

export interface IContactMessage extends ContactMessageType, Document {}

const contactMessageSchema = new Schema<IContactMessage>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const ContactMessage = model<IContactMessage>(
  "ContactMessage",
  contactMessageSchema
);

export default ContactMessage;
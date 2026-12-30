import { Schema, model, Document } from "mongoose";

export interface IContactMessage extends Document {
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}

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
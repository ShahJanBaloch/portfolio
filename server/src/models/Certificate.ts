import { Schema, model, Document } from "mongoose";

export interface ICertificate extends Document {
  title: string;
  issuer: string;
  issueDate: string;
  imageUrl?: string;
  verificationUrl?: string;
  description?: string;
  category?: string;
}

const certificateSchema = new Schema(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    issueDate: { type: String, required: true },
    imageUrl: { type: String },
    verificationUrl: { type: String },
    description: { type: String },
    category: { type: String },
  },
  { timestamps: true },
);

const Certificate = model<ICertificate>("Certificate", certificateSchema);

export default Certificate;
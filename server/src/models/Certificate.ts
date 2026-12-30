import { Schema, model, Document } from "mongoose";

export interface ICertificate extends Document {
  title: string;
  issuer: string;
  date: string;
  url: string;
}

const certificateSchema = new Schema(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    date: { type: String, required: true },
    url: { type: String, required: true },
  },
  { timestamps: true },
);

const Certificate = model<ICertificate>("Certificate", certificateSchema);

export default Certificate;
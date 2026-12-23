import { Schema, model, Document } from "mongoose";
import { Certificate as CertificateType } from "../../shared/src/types";

export interface ICertificate extends CertificateType, Document {}

const certificateSchema = new Schema<ICertificate>(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    issueDate: { type: Date, required: true },
    category: { type: String },
    imageUrl: { type: String },
    verificationUrl: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

const Certificate = model<ICertificate>("Certificate", certificateSchema);

export default Certificate;
import { Schema, model, Document } from "mongoose";
import { Certificate as CertificateType } from "shared";

export interface ICertificate extends CertificateType, Document {}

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

import { Schema, model, Document } from "mongoose";
import { Certificate as CertificateType } from "shared";

export interface ICertificate extends CertificateType, Document {}

const certificateSchema = new Schema<ICertificate>(
  {},
  { timestamps: true }
);

const Certificate = model<ICertificate>("Certificate", certificateSchema);

export default Certificate;
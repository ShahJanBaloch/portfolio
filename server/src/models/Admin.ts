import { Schema, model, Document } from "mongoose";
import { Admin as AdminType } from "shared";

export interface IAdmin extends AdminType, Document {}

const adminSchema = new Schema<IAdmin>(
  {},
  { timestamps: true }
);

const Admin = model<IAdmin>("Admin", adminSchema);

export default Admin;
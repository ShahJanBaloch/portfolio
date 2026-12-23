import { Schema, model, Document } from "mongoose";
import { Admin as AdminType } from "../../shared/src/types";

export interface IAdmin extends AdminType, Document {}

const adminSchema = new Schema<IAdmin>(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

const Admin = model<IAdmin>("Admin", adminSchema);

export default Admin;
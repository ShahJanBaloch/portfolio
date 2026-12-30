import { Schema, model, Document } from "mongoose";

export interface IAdmin extends Document {
  username: string;
  password: string;
}

const adminSchema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true },
);

const Admin = model<IAdmin>("Admin", adminSchema);

export default Admin;
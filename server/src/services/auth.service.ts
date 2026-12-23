import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Admin, { IAdmin } from "@/models/Admin";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  console.error("Please define the JWT_SECRET environment variable");
  process.exit(1);
}

export const createInitialAdmin = async () => {
  const adminExists = await Admin.findOne();
  if (!adminExists) {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;

    if (!username || !password) {
      console.error(
        "Please define ADMIN_USERNAME and ADMIN_PASSWORD environment variables"
      );
      process.exit(1);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = new Admin({ username, password: hashedPassword });
    await admin.save();
    console.log("Initial admin user created");
  }
};

export const login = async (username: string, password: string): Promise<string> => {
  const admin = await Admin.findOne({ username });
  if (!admin) {
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign({ id: admin._id }, JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });

  return token;
};
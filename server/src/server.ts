import app from "./app";
import dotenv from "dotenv";
import connectDB from "./config/database";
import { createInitialAdmin } from "./services/auth.service";

dotenv.config();

const port = process.env.PORT || 3001;

const startServer = async () => {
  await connectDB();
  await createInitialAdmin();
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

startServer();

import app from './app';
import dotenv from 'dotenv';
import connectDB from './config/database';

dotenv.config();

const port = process.env.PORT || 3001;

const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

startServer();
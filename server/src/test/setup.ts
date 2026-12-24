import { beforeEach } from "vitest";
import mongoose from "mongoose";

beforeEach(async () => {
  if (mongoose.connection.readyState === 1) {
    await mongoose.connection.dropDatabase();
  }
});
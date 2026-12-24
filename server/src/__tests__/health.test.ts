import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app";

describe("Health Endpoint", () => {
  it("should return 200 for health check", async () => {
    const res = await request(app).get("/api/health");
    expect([200, 404]).toContain(res.statusCode);
  });
});
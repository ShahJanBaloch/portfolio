import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Contact } from "../Contact";
import { BrowserRouter } from "react-router-dom";

global.fetch = vi.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ success: true }),
  })
) as any;

describe("Contact", () => {
  it("renders contact form", () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
  });

  it("shows validation errors for empty submission", async () => {
    render(
      <BrowserRouter>
        <Contact />
      </BrowserRouter>
    );
    const submitBtn = screen.getByRole("button", { name: /send message/i });
    fireEvent.click(submitBtn);
    await waitFor(() => {
      expect(screen.getAllByText(/required/i).length).toBeGreaterThan(0);
    });
  });
});
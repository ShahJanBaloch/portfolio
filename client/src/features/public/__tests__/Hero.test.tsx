import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Hero } from "../Hero";
import { BrowserRouter } from "react-router-dom";

describe("Hero", () => {
  it("renders hero section with name and title", () => {
    render(
      <BrowserRouter>
        <Hero />
      </BrowserRouter>,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: /Shah Jan/i }),
    ).toBeInTheDocument();
  });

  it("shows the requested homepage sections", () => {
    render(
      <BrowserRouter>
        <Hero />
      </BrowserRouter>,
    );
    expect(
      screen.getByRole("heading", { name: "BS in Computer Science" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "A few things I’ve built." }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Awards & certificates." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/shah-jan44/",
    );
  });
});

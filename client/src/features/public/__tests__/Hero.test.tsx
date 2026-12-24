import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Hero } from "../Hero";
import { BrowserRouter } from "react-router-dom";

describe("Hero", () => {
  it("renders hero section with name and title", () => {
    render(
      <BrowserRouter>
        <Hero />
      </BrowserRouter>
    );
    expect(screen.getByText(/Shah Jan/i)).toBeInTheDocument();
  });

  it("has navigation links", () => {
    render(
      <BrowserRouter>
        <Hero />
      </BrowserRouter>
    );
    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
  });
});
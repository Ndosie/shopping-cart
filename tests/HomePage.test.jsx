import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "../src/pages/HomePage";

describe("Home page", () => {
  it("it renders correct description", () => {
    render(<HomePage />);
    expect(screen.getByRole("paragraph").textContent).toMatch(
      /Welcome to our shop/i,
    );
  });
});

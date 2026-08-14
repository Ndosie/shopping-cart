import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ShopPage from "../src/pages/ShopPage";

describe("Shop page", () => {
  it("it renders correct heading", () => {
    render(<ShopPage />);
    expect(screen.getByRole("heading").textContent).toMatch(/Our Products/i);
  });
});

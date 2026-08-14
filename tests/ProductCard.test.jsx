import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductCard from "../src/components/ProductCard";

describe("Product Card component", () => {
  it("renders zero", () => {
    render(
      <ProductCard
        product={{
          id: 3,
          title: "Nokia Phone",
          image: "https://image",
          price: 2.45,
        }}
      />,
    );
    expect(screen.getByRole("textbox").textContent).toMatch(0);
  });

  it("it increase input value by one", async () => {
    const user = userEvent.setup();

    render(
      <ProductCard
        product={{
          id: 3,
          title: "Nokia Phone",
          image: "https://image",
          price: 2.45,
        }}
      />,
    );

    const plusButton = screen.getByRole("button", { name: "+" });
    const currentValue = screen.getByDisplayValue(0);

    await user.click(plusButton);
    expect(screen.getByDisplayValue(currentValue + 1)).toMatch(
      currentValue + 1,
    );
  });
});

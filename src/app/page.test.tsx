import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("renders company name", () => {
    render(<Home />);
    expect(screen.getByText("Sylwester Corporation")).toBeInTheDocument();
  });

  it("shows staging live indicator", () => {
    render(<Home />);
    expect(screen.getByText(/Staging environment is live/)).toBeInTheDocument();
  });
});

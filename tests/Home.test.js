import { render, screen } from "@testing-library/react";
import Home from "../app/page";
import { ThemeProvider } from "../app/context/ThemeContext";

describe("Home Page", () => {
  test("renders the main heading text (case-insensitive)", () => {
    render(
      <ThemeProvider>
        <Home />
      </ThemeProvider>
    );

    const heading = screen.getByText(/sally's next\.js portfolio/i);
    expect(heading).toBeInTheDocument();
  });
});

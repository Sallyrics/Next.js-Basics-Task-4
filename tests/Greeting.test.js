import { render, screen } from "@testing-library/react";
import Greeting from "../app/components/Greeting";

describe("Greeting component", () => {
  test("renders default greeting text", () => {
    render(<Greeting />);
    const heading = screen.getByText("Hello, World!");
    expect(heading).toBeInTheDocument();
  });

  test("renders personalized greeting when name prop is passed", () => {
    render(<Greeting name="Sally" />);
    const heading = screen.getByText("Hello, Sally!");
    expect(heading).toBeInTheDocument();
  });
});

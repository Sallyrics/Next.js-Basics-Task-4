import { render, screen } from "@testing-library/react";
import UserData from "../app/components/UserData";

describe("UserData component (with mocked API)", () => {
  beforeEach(() => {
    // Mock the global fetch function so no real API call is made
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            name: "Mocked User",
            email: "mocked@example.com",
          }),
      })
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders mocked user data without calling the real API", async () => {
    render(<UserData />);

    // Wait for the mocked data to appear on screen
    const userName = await screen.findByText("Mocked User");
    const userEmail = await screen.findByText("mocked@example.com");

    expect(userName).toBeInTheDocument();
    expect(userEmail).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });
});

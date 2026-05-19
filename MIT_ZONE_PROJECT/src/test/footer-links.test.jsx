import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithApp } from "./test-utils.jsx";

describe("footer links", () => {
  it("navigates to the linked footer content page", async () => {
    const user = userEvent.setup();
    renderWithApp("/login");

    await user.click(screen.getByRole("link", { name: /warranty and return policy/i }));

    expect(
      await screen.findByRole("heading", { name: /warranty and return policy/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/eligible products/i)).toBeInTheDocument();
  });
});

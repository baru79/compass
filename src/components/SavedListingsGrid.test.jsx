import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SavedListingsGrid from "./SavedListingsGrid";

describe("SavedListingsGrid", () => {
  it("renders listing address, city+state-zip, and price", () => {
    render(
      <SavedListingsGrid
        listings={[
          {
            id: "1",
            address: "0 Main St",
            city: "New York City",
            state: "NY",
            zipCode: "10001",
            price: 1266000,
            isFavorited: true,
          },
        ]}
      />,
    );

    expect(screen.getByText("0 Main St")).toBeInTheDocument();
    expect(screen.getByText("New York City NY-10001")).toBeInTheDocument();
    expect(screen.getByText("$1,266,000")).toBeInTheDocument();
  });

  it("shows empty star when isFavorited is false and calls onToggleFavourite on click", async () => {
    const user = userEvent.setup();
    const onToggleFavourite = vi.fn();

    render(
      <SavedListingsGrid
        listings={[
          {
            id: "2",
            address: "100 Park Ave",
            city: "New York City",
            state: "NY",
            zipCode: "10003",
            price: 999000,
            isFavorited: false,
          },
        ]}
        onToggleFavourite={onToggleFavourite}
      />,
    );

    const starButton = screen.getByRole("button", {
      name: /Favourite listing/i,
    });

    expect(starButton).toHaveAttribute("aria-pressed", "false");

    await user.click(starButton);
    expect(onToggleFavourite).toHaveBeenCalledTimes(1);
    expect(onToggleFavourite.mock.calls[0][0].id).toBe("2");
  });
});

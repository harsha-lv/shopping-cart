import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import App from "./App";
import { CartProvider } from "./CartContext";
import Shop from "./Shop";

function setup(jsx) {
  return {
    user: userEvent.setup(),
    ...render(jsx),
  }
}

const shopProducts = [
  {
    id: 1,
    title: "Fjallraven Backpack",
    image: "https://example.com/1.jpg",
    price: 109.95,
    description: "A backpack",
  },
  {
    id: 2,
    title: "Mens Casual T-Shirt",
    image: "https://example.com/2.jpg",
    price: 22.3,
    description: "A shirt",
  },
];

describe("App", () => {
  it("renders the home page", () => {
    render(
      <MemoryRouter>
        <CartProvider>
          <App />
        </CartProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Welcome to the store" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cart, 0 items" })).toBeInTheDocument();
  });
});

describe("Shop", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          json: () => Promise.resolve(shopProducts),
        })
      )
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function renderShop() {
    return setup(
      <MemoryRouter>
        <CartProvider>
          <Shop />
        </CartProvider>
      </MemoryRouter>
    );
  }

  it("renders product cards with add-to-cart buttons", async () => {
    renderShop();

    expect(await screen.findByRole("heading", { name: "Fjallraven Backpack" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Mens Casual T-Shirt" })).toBeInTheDocument();
    expect(screen.getByText("$109.95")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add to cart" })).toHaveLength(2);
  });

  it("keeps quantity on the card that was added", async () => {
    const { user } = renderShop();

    await user.click((await screen.findAllByRole("button", { name: "Add to cart" }))[0]);
    await user.click(screen.getByRole("button", { name: /increase quantity of fjallraven backpack/i }));

    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add to cart" })).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Cart, 2 items" })).toBeInTheDocument();
  });

  it("updates the navbar cart count for each item added", async () => {
    const { user } = renderShop();

    expect(await screen.findByRole("link", { name: "Cart, 0 items" })).toBeInTheDocument();

    await user.click(screen.getAllByRole("button", { name: "Add to cart" })[0]);
    expect(screen.getByRole("link", { name: "Cart, 1 item" })).toBeInTheDocument();

    await user.click(screen.getAllByRole("button", { name: "Add to cart" })[0]);
    expect(screen.getByRole("link", { name: "Cart, 2 items" })).toBeInTheDocument();
  });
});


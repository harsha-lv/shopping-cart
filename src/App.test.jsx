import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { CartProvider } from "./CartContext";
import routes from "./routes";

function setup(jsx) {
  return {
    user: userEvent.setup(),
    ...render(jsx),
  }
}

function renderAt(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return setup(
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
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

function stubProducts() {
  vi.stubGlobal(
    "fetch",
    vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(shopProducts),
      })
    )
  );
}

describe("Home", () => {
  beforeEach(() => {
    stubProducts();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the home page", () => {
    renderAt("/");

    expect(screen.getByRole("heading", { name: "Welcome to the store" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cart, 0 items" })).toBeInTheDocument();
  });

  it("shows a few featured products from the shared catalog", async () => {
    renderAt("/");

    expect(await screen.findByRole("heading", { name: "Featured" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Fjallraven Backpack" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Mens Casual T-Shirt" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add to cart" })).toHaveLength(2);
  });
});

describe("Shop", () => {
  beforeEach(() => {
    stubProducts();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders product cards with add-to-cart buttons", async () => {
    renderAt("/shop");

    expect(await screen.findByRole("heading", { name: "Fjallraven Backpack" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Mens Casual T-Shirt" })).toBeInTheDocument();
    expect(screen.getByText("$109.95")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add to cart" })).toHaveLength(2);
  });

  it("keeps quantity on the card that was added", async () => {
    const { user } = renderAt("/shop");

    await user.click((await screen.findAllByRole("button", { name: "Add to cart" }))[0]);
    await user.click(screen.getByRole("button", { name: /increase quantity of fjallraven backpack/i }));

    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add to cart" })).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Cart, 2 items" })).toBeInTheDocument();
  });

  it("updates the navbar cart count for each item added", async () => {
    const { user } = renderAt("/shop");

    expect(await screen.findByRole("link", { name: "Cart, 0 items" })).toBeInTheDocument();

    await user.click(screen.getAllByRole("button", { name: "Add to cart" })[0]);
    expect(screen.getByRole("link", { name: "Cart, 1 item" })).toBeInTheDocument();

    await user.click(screen.getAllByRole("button", { name: "Add to cart" })[0]);
    expect(screen.getByRole("link", { name: "Cart, 2 items" })).toBeInTheDocument();
  });
});

describe("Cart", () => {
  beforeEach(() => {
    stubProducts();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows catalog products when the cart is empty", async () => {
    renderAt("/cart");

    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "You might also like" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Fjallraven Backpack" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Mens Casual T-Shirt" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add to cart" })).toHaveLength(2);
  });

  it("adds a suggested product into the cart", async () => {
    const { user } = renderAt("/cart");

    await user.click((await screen.findAllByRole("button", { name: "Add to cart" }))[0]);

    expect(screen.queryByText("Your cart is empty.")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cart, 1 item" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add to cart" })).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "You might also like" })).toBeInTheDocument();
  });

  it("keeps cart items when navigating from shop", async () => {
    const { user } = renderAt("/shop");

    await user.click((await screen.findAllByRole("button", { name: "Add to cart" }))[0]);
    await user.click(screen.getByRole("link", { name: "Cart, 1 item" }));

    expect(screen.getByRole("heading", { name: "Cart" })).toBeInTheDocument();
    expect(screen.queryByText("Your cart is empty.")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Fjallraven Backpack" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /increase quantity of fjallraven backpack/i })).toBeInTheDocument();
  });

  it("totals price times quantity for every cart item", async () => {
    const { user } = renderAt("/cart");

    await user.click((await screen.findAllByRole("button", { name: "Add to cart" }))[0]);
    expect(screen.getByText("Total: $109.95")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /increase quantity of fjallraven backpack/i }));
    expect(screen.getByText("Total: $219.90")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(screen.getByText("Total: $242.20")).toBeInTheDocument();
  });
});

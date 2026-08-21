import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import App from "./App";
import Card from "./components/Card";
import { CartProvider, useCart } from "./CartContext";
import Shop from "./Shop";

function setup(jsx) {
  return {
    user: userEvent.setup(),
    ...render(jsx),
  };
}

const product = {
  title: "Test Product",
  imgUrl: "https://example.com/image.jpg",
  price: 12.99,
  desc: "A product for testing",
};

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
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Welcome to the store" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Shop" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cart" })).toBeInTheDocument();
  });
});

describe("Card cart controls", () => {
  it("shows an add-to-cart button when the item is not in the cart", async () => {
    const onAdd = vi.fn();
    const { user } = setup(<Card {...product} quantity={0} onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: "Add to cart" }));

    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it("shows quantity controls after the item is added", async () => {
    const onIncrement = vi.fn();
    const onDecrement = vi.fn();
    const { user } = setup(
      <Card
        {...product}
        quantity={2}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
      />
    );

    expect(screen.queryByRole("button", { name: "Add to cart" })).not.toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /decrease quantity/i }));
    await user.click(screen.getByRole("button", { name: /increase quantity/i }));

    expect(onDecrement).toHaveBeenCalledTimes(1);
    expect(onIncrement).toHaveBeenCalledTimes(1);
  });
});

describe("CartContext", () => {
  const cartProduct = { id: 1, title: "Bag", price: 20 };

  function CartProbe() {
    const { cart, addToCart, increment, decrement } = useCart();
    const quantity = cart[cartProduct.id]?.quantity ?? 0;

    return (
      <div>
        <span data-testid="quantity">{quantity}</span>
        <button type="button" onClick={() => addToCart(cartProduct)}>
          Add to cart
        </button>
        <button type="button" onClick={() => increment(cartProduct.id)}>
          +
        </button>
        <button type="button" onClick={() => decrement(cartProduct.id)}>
          -
        </button>
      </div>
    );
  }

  it("adds an item, updates quantity, and removes it at zero", async () => {
    const { user } = setup(
      <CartProvider>
        <CartProbe />
      </CartProvider>
    );

    expect(screen.getByTestId("quantity")).toHaveTextContent("0");

    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(screen.getByTestId("quantity")).toHaveTextContent("1");

    await user.click(screen.getByRole("button", { name: "+" }));
    expect(screen.getByTestId("quantity")).toHaveTextContent("2");

    await user.click(screen.getByRole("button", { name: "-" }));
    await user.click(screen.getByRole("button", { name: "-" }));
    expect(screen.getByTestId("quantity")).toHaveTextContent("0");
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

  it("renders a card for each product with an add-to-cart button", async () => {
    renderShop();

    expect(await screen.findByRole("heading", { name: "Fjallraven Backpack" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Mens Casual T-Shirt" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add to cart" })).toHaveLength(2);
  });

  it("switches a card to quantity controls after adding it to the cart", async () => {
    const { user } = renderShop();

    const addButtons = await screen.findAllByRole("button", { name: "Add to cart" });
    await user.click(addButtons[0]);

    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /increase quantity of fjallraven backpack/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /decrease quantity of fjallraven backpack/i })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add to cart" })).toHaveLength(1);
  });

  it("increases and decreases quantity from the card controls", async () => {
    const { user } = renderShop();

    await user.click((await screen.findAllByRole("button", { name: "Add to cart" }))[0]);
    await user.click(screen.getByRole("button", { name: /increase quantity of fjallraven backpack/i }));

    expect(screen.getByText("2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /decrease quantity of fjallraven backpack/i }));
    expect(screen.getByText("1")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /decrease quantity of fjallraven backpack/i }));
    expect(screen.queryByRole("button", { name: /increase quantity of fjallraven backpack/i })).not.toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Add to cart" })).toHaveLength(2);
  });
});

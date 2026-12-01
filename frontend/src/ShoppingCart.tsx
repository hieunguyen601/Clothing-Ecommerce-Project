import { Link } from "react-router";
import { useState, useEffect } from "react";
import api from "./api";

function ShoppingCart() {
  interface CartItem {
    _id: string;
    productId: {
      _id: string;
      title: string;
      price: number;
      images: string[];
      brand?: string;
    } | null;
    quantity: number;
    sizes: string;
    color: string;
  }
  const [shoppingCart, setShoppingCart] = useState<CartItem[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const getCart = async () => {
      try {
        const response = await api.get<CartItem[]>("/fullCart");
        setShoppingCart(response.data);
      } catch {
        setError("Unable to load full cart");
      } finally {
        setLoading(false);
      }
    };
    getCart();
  }, []);

  const cartCount = shoppingCart.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const subtotal = shoppingCart.reduce(
    (total, item) => total + (item.productId?.price ?? 0) * item.quantity,
    0,
  );
  const formatPrice = (amount: number) =>
    amount.toLocaleString("en-US", { style: "currency", currency: "USD" });

  const decreaseItem = async (id: string) => {
    try {
      await api.patch(`/fullCart/${id}/decrease`);
      const response = await api.get<CartItem[]>("/fullCart");
      setShoppingCart(response.data);
      setError("");
    } catch {
      setError("Unable to decrease the item");
    }
  };

  const increaseItem = async (id: string) => {
    try {
      await api.patch(`/fullCart/${id}/increase`);
      const response = await api.get<CartItem[]>("/fullCart");
      setShoppingCart(response.data);
      setError("");
    } catch {
      setError("Unable to increase the item.");
    }
  };

  const removeItem = async (id: string) => {
    try {
      await api.patch(`/fullCart/${id}/remove`);
      const response = await api.get<CartItem[]>("/fullCart");
      setShoppingCart(response.data);
      setError("");
    } catch {
      setError("Unable to remove the item");
    }
  };

  return (
    <>
      <main
        aria-labelledby="cart-heading"
        className="min-h-dvh bg-black font-mono text-white"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-sky-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            <span aria-hidden="true">←</span>
            Continue shopping
          </Link>

          <header className="mt-8 mb-10 border-b border-sky-900/60 pb-8 sm:mb-12 sm:pb-10">
            <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase">
              HHN / Your bag
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <h1
                id="cart-heading"
                className="text-4xl font-bold tracking-tight sm:text-6xl"
              >
                Shopping cart<span className="text-sky-400">.</span>
              </h1>
              <span className="border border-sky-800 bg-sky-950/50 px-3 py-2 text-xs font-semibold text-sky-200">
                {loading
                  ? "Loading…"
                  : `${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              </span>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Your everyday favorites, all in one place.
            </p>
          </header>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
            <section aria-labelledby="cart-items-heading" className="min-w-0">
              <div className="mb-2 flex items-center justify-between border-b border-sky-900/60 pb-4">
                <h2
                  id="cart-items-heading"
                  className="text-sm font-semibold tracking-widest uppercase"
                >
                  In your bag
                </h2>
                <span className="hidden text-xs tracking-widest text-sky-300 uppercase sm:block">
                  Item total
                </span>
              </div>

              {error && (
                <p
                  role="alert"
                  className="my-6 border border-rose-400/30 bg-rose-950/30 p-5 text-sm text-rose-200"
                >
                  {error}
                </p>
              )}
              {loading && (
                <p
                  role="status"
                  className="py-12 text-center text-sm text-sky-200"
                >
                  Loading your cart…
                </p>
              )}
              {!loading && !error && shoppingCart.length === 0 && (
                <div className="my-6 border border-dashed border-sky-900 bg-sky-950/20 px-5 py-14 text-center">
                  <h3 className="text-xl font-semibold">
                    Your bag is ready for a fresh fit.
                  </h3>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                    Your cart is empty. Explore the collection to find your next
                    everyday favorite.
                  </p>
                  <Link
                    to="/"
                    className="mt-6 inline-flex min-h-12 items-center justify-center bg-sky-800 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                  >
                    Explore the collection{" "}
                    <span className="ml-3" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              )}
              <ul className="divide-y divide-sky-900/60" aria-busy={loading}>
                {shoppingCart.map((item) => (
                  <li
                    key={item._id}
                    className="flex gap-4 py-6 sm:gap-6 sm:py-8"
                  >
                    <div className="flex h-32 w-24 shrink-0 items-center justify-center overflow-hidden bg-sky-100 sm:h-44 sm:w-36">
                      {item.productId?.images[0] ? (
                        <img
                          src={item.productId.images[0]}
                          alt={item.productId.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="px-3 text-center text-xs text-sky-900">
                          No image available
                        </span>
                      )}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:gap-4">
                        <div>
                          <p className="text-xs tracking-wide text-sky-400 uppercase">
                            {item.productId?.brand ?? "HHN collection"}
                          </p>
                          <h3 className="mt-2 text-base leading-snug font-semibold sm:text-lg">
                            {item.productId?.title ?? "Product unavailable"}
                          </h3>
                        </div>
                        <p className="shrink-0 text-base font-semibold sm:text-lg">
                          {item.productId
                            ? formatPrice(item.productId.price * item.quantity)
                            : "—"}
                        </p>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
                        <span className="border border-slate-800 px-2 py-1">
                          {item.color}
                        </span>
                        <span className="border border-slate-800 px-2 py-1">
                          Size {item.sizes}
                        </span>
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-auto sm:pt-5">
                        <div
                          role="group"
                          aria-label={`Quantity for ${item.productId?.title ?? "unavailable product"}`}
                          className="inline-flex items-center border border-sky-900 bg-sky-950/30"
                        >
                          <button
                            type="button"
                            onClick={() => decreaseItem(item._id)}
                            aria-label={`Decrease quantity of ${item.productId?.title ?? "unavailable product"}`}
                            className="flex size-11 cursor-pointer items-center justify-center text-lg text-sky-400"
                          >
                            −
                          </button>
                          <span
                            className="min-w-8 text-center text-sm"
                            aria-label={`Quantity: ${item.quantity}`}
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => increaseItem(item._id)}
                            aria-label={`Increase quantity of ${item.productId?.title ?? "unavailable product"}`}
                            className="flex size-11 cursor-pointer items-center justify-center text-lg text-sky-400"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item._id)}
                          aria-label={`Remove ${item.productId?.title ?? "unavailable product"}`}
                          className="min-h-11 cursor-pointer text-xs text-sky-300 underline decoration-sky-700 underline-offset-4"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="border-t border-sky-900/60 pt-5 text-xs leading-relaxed text-slate-500">
                Made for your everyday. Picked by you.
              </p>
            </section>

            <aside
              aria-labelledby="order-summary-heading"
              className="overflow-hidden border border-sky-700 bg-sky-500 p-6 text-sky-950 sm:p-7"
            >
              <p className="text-xs font-semibold tracking-widest uppercase">
                The details
              </p>
              <h2
                id="order-summary-heading"
                className="mt-2 text-2xl font-bold tracking-tight"
              >
                Order summary
              </h2>
              <dl className="mt-7 space-y-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt>Subtotal</dt>
                  <dd className="font-bold">
                    {loading || error ? "—" : formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Shipping</dt>
                  <dd className="text-right text-xs leading-5">
                    Calculated at checkout
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Taxes</dt>
                  <dd className="text-right text-xs leading-5">
                    Calculated at checkout
                  </dd>
                </div>
              </dl>

              <div className="mt-7 border-t border-sky-700/40 pt-6">
                <label
                  htmlFor="promo-code"
                  className="text-xs font-semibold tracking-wide uppercase"
                >
                  Have a promo code?
                </label>
                <div className="mt-3 flex">
                  <input
                    id="promo-code"
                    type="text"
                    placeholder="Enter code"
                    disabled
                    className="min-w-0 flex-1 cursor-not-allowed border border-sky-800/40 bg-sky-100/70 px-3 py-3 text-sm placeholder:text-sky-900/70"
                  />
                  <button
                    type="button"
                    disabled
                    className="cursor-not-allowed bg-sky-900 px-4 text-sm font-semibold text-white"
                  >
                    Apply
                  </button>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-baseline justify-between gap-3 border-t border-sky-700/40 pt-6">
                <p className="text-sm font-semibold">Estimated total</p>
                <p className="text-3xl font-bold tracking-tight">
                  {loading || error ? "—" : formatPrice(subtotal)}
                </p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-sky-950/80">
                Before shipping and taxes.
              </p>
              <button
                type="button"
                disabled
                className="mt-7 flex min-h-12 w-full cursor-not-allowed items-center justify-between gap-3 bg-sky-900 px-5 py-4 text-sm font-semibold text-white"
              >
                Proceed to checkout
                <span aria-hidden="true">→</span>
              </button>
              <Link
                to="/"
                className="mt-4 flex min-h-11 items-center justify-center text-xs font-semibold underline decoration-sky-800/50 underline-offset-4 hover:text-black focus-visible:outline-2 focus-visible:outline-sky-950"
              >
                Keep exploring
              </Link>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}

export default ShoppingCart;

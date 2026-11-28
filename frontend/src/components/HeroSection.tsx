import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import api from "../api";

function HeroSection() {
  interface Product {
    _id: string;
    title: string;
    price: number;
    description: string;
    images: string[];
    category: "men" | "women" | "kids" | "accessories";
    rating: number;
    stock: number;
    brand: string;
    sizes: string[];
    colors: string[];
  }

  const [clothes, setClothes] = useState<Product[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartLoading, setCartLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [cartError, setCartError] = useState("");
  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await api.get<Product[]>("/products");
        setClothes(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    getProducts();

    let active = true;
    const getCartCount = async () => {
      try {
        const response = await api.get<{ cartCount: number }>("/carts");
        if (active) setCartCount(response.data.cartCount);
      } catch {
        if (active) setCartError("Unable to load your cart. Please try again.");
      } finally {
        if (active) setCartLoading(false);
      }
    };
    getCartCount();
    return () => {
      active = false;
    };
  }, []);

  const addToCart = async (id: string) => {
    if (cartLoading || adding) return;
    setAdding(true);
    setCartError("");
    try {
      const response = await api.post<{ cartCount: number }>(`/carts/${id}`, {
        quantity: 1,
      });
      setCartCount(response.data.cartCount);
    } catch (error) {
      console.error(error);
      setCartError("Unable to update your cart. Please try again.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <>
      <Navbar cartCount={cartCount} />
      <section
        aria-labelledby="collection-heading"
        className="min-h-dvh text-sky-900 bg-black font-mono"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-8 max-w-2xl sm:mb-12">
            <p className="text-xs font-semibold tracking-widest text-sky-500 uppercase">
              The HHN collection
            </p>
            <h2
              id="collection-heading"
              className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl text-white"
            >
              Made for your everyday.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-sky-600 sm:text-lg">
              Discover fresh styles and find your next favorite fit.
            </p>
          </div>

          <p role="alert" className="mb-6 text-sm text-rose-300 empty:hidden">
            {cartError}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {clothes.map((item) => (
              <article
                key={item._id}
                className="group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg"
              >
                <div className="aspect-4/5 overflow-hidden bg-gray-100">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 bg-sky-500">
                  <p className="text-xs font-medium tracking-wide text-gray-600 uppercase">
                    {item.brand}
                  </p>
                  <h3 className="mt-2 text-base leading-snug font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-3 mb-5 text-lg font-bold">
                    {item.price.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </p>
                  <button
                    onClick={() => {
                      addToCart(item._id);
                    }}
                    type="button"
                    disabled={cartLoading || adding}
                    className="mt-auto w-full cursor-pointer bg-sky-800 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900 active:bg-black disabled:cursor-wait disabled:opacity-60"
                  >
                    Add to
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default HeroSection;

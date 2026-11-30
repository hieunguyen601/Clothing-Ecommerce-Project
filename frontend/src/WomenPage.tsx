import api from "./api";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";

function WomenPage() {
  interface WomenProduct {
    _id: string;
    title: string;
    price: number;
    images: string[];
    category: "men";
    rating: number;
    brand: string;
    sizes: string[];
    colors: string[];
  }
  const [cartCount, setCartCount] = useState(0);
  const [menProducts, setMenProducts] = useState<WomenProduct[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const getCartCount = async () => {
      try {
        const response = await api.get<{ cartCount: number }>("/carts");
        setCartCount(response.data.cartCount);
      } catch {
        setError("Unable to load your cart.");
      }
    };

    getCartCount();
  }, []);

  useEffect(() => {
    const fetchMenProducts = async () => {
      try {
        const response = await api.get<WomenProduct[]>("/products", {
          params: { category: "women" },
        });

        setMenProducts(response.data);
      } catch {
        setError("Unable to load the products.");
      }
    };

    fetchMenProducts();
  }, []);

  const addToCart = async (id: string) => {
    try {
      const response = await api.post<{ cartCount: number }>(`/carts/${id}`, {
        quantity: 1,
      });
      setCartCount(response.data.cartCount);
    } catch (error) {
      console.error(error);
      setError("Unable to update your cart. Please try again.");
    }
  };

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main
        aria-labelledby="men-heading"
        className="min-h-dvh bg-black font-mono text-sky-950"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-8 max-w-2xl sm:mb-12">
            <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase">
              The HHN collection
            </p>
            <h1
              id="men-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl"
            >
              Women's essentials.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-sky-300 sm:text-lg">
              Everyday styles. Find your next favorite fit.
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="mb-6 border border-rose-400/30 bg-rose-950/40 px-4 py-3 text-sm text-rose-200"
            >
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {menProducts.map((item) => (
              <article
                key={item._id}
                className="group flex h-full flex-col overflow-hidden order border-sky-900/50 bg-sky-500 transition-shadow hover:shadow-lg hover:shadow-sky-500/15"
              >
                <div className="aspect-4/5 overflow-hidden bg-gray-100">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold tracking-widest text-sky-950 uppercase">
                    {item.brand}
                  </p>
                  <h2 className="mt-2 text-lg leading-snug font-semibold wrap-break-words">
                    {item.title}
                  </h2>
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
                    className="mt-auto w-full cursor-pointer bg-sky-800 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900 active:bg-black disabled:cursor-wait disabled:opacity-60"
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

export default WomenPage;

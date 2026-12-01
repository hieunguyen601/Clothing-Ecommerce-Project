import { Link } from "react-router";

interface countProps{
  cartCount: number
}

function Navbar({cartCount}: countProps) {
  return (
    <header className=" bg-sky-500 text-gray-900">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-4 px-4 py-5 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">
          <Link
            to="/"
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
          >
            HHN
          </Link>
        </h1>
        <nav
          aria-label="Main navigation"
          className="order-last flex w-full items-center justify-center gap-6 text-sm font-medium sm:order-0 sm:w-auto sm:gap-8"
        >
          <Link
            to="/newArrivals"
            className="rounded-sm transition-colors hover:text-gray-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
          >
            New Arrivals
          </Link>
          <Link
            to="/women"
            className="rounded-sm transition-colors hover:text-gray-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
          >
            Women
          </Link>
          <Link
            to="/men"
            className="rounded-sm transition-colors hover:text-gray-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
          >
            Men
          </Link>
        </nav>
        <div className="flex shrink-0 items-center gap-5 relative">
          <button className="cursor-pointer">
            <svg
              className="size-5"
              xmlns="http://w3.org"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>
          </button>
          <Link
            to="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
          >
            <svg
              className="size-6"
              xmlns="http://w3.org"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path d="M8 1a2 2 0 0 1 2 2v2H6V3a2 2 0 0 1 2-2m3 4V3a3 3 0 1 0-6 0v2H3.36a1.5 1.5 0 0 0-1.483 1.277L.85 13.13A2.5 2.5 0 0 0 3.322 16h9.355a2.5 2.5 0 0 0 2.473-2.87l-1.028-6.853A1.5 1.5 0 0 0 12.64 5zm-1 1v1.5a.5.5 0 0 0 1 0V6h1.639a.5.5 0 0 1 .494.426l1.028 6.851A1.5 1.5 0 0 1 12.678 15H3.322a1.5 1.5 0 0 1-1.483-1.723l1.028-6.851A.5.5 0 0 1 3.36 6H5v1.5a.5.5 0 1 0 1 0V6z" />
            </svg>
            <span className="absolute top-2 -right-3 text-xl">{cartCount}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
export default Navbar;

import { useEffect, useState } from "react";
import { Link, NavLink, ScrollRestoration, useLocation } from "react-router";
import { useCart } from "react-use-cart";
import useFavourites from "../Favourites/useFavourites";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/Category", label: "Category" },
  { to: "/Shopping", label: "Shop" },
  { to: "/Favourites", label: "Favourites", badge: true },
  { to: "/About", label: "About" },
  { to: "/ContactUs", label: "Contact Us" },
];

function Navbar() {
  const { totalItems } = useCart();
  const { count: favCount } = useFavourites();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // The bar turns solid white after a small scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // While the mobile menu is open: Escape closes it, and so does
  // growing the window to desktop size.
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    let media = null;
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    if (typeof window.matchMedia === "function") {
      media = window.matchMedia("(min-width: 992px)");
      media.addEventListener("change", onChange);
    }

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (media) media.removeEventListener("change", onChange);
    };
  }, [open]);

  // Every page except Home has no dark hero behind the bar, so it stays solid.
  const solid = scrolled || open || pathname !== "/";

  return (
    <>
      {/* Scrolls to the top on every page change and restores the position on Back. */}
      <ScrollRestoration />

      {/* A div (not <header>) on purpose: the old template script
          targets <header> elements and would restyle this bar. */}
      <div
        className={`ps-header ${solid ? "is-solid" : ""} ${open ? "is-open" : ""}`}
        role="banner"
      >
        <div className="container">
          <nav className="ps-nav" aria-label="Main">
            <Link to="/" className="ps-brand" aria-label="Product Store - home">
              <span className="ps-brand-mark" aria-hidden="true">
                P
              </span>
              <span className="ps-brand-name">Product Store</span>
            </Link>

            <ul id="ps-menu" className="ps-menu">
              {links.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `ps-link${isActive ? " is-active" : ""}`
                    }
                  >
                    {item.label}
                    {item.badge && favCount > 0 && (
                      <span className="ps-link-count">
                        {favCount}
                        <span className="ps-visually-hidden"> saved</span>
                      </span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="ps-actions">
              <Link
                to="/Cart"
                className="ps-cart"
                aria-label={`Cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}`}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span className="ps-cart-label">Cart</span>
                {totalItems > 0 && (
                  <span className="ps-cart-count" key={totalItems}>
                    {totalItems}
                  </span>
                )}
              </Link>

              <button
                type="button"
                className="ps-burger"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="ps-menu"
                onClick={() => setOpen((value) => !value)}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Outside .ps-header on purpose: the header uses backdrop-filter,
          which would make a fixed child size itself against the header. */}
      {open && (
        <button
          type="button"
          className="ps-backdrop"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}

export default Navbar;
import { useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { Apivalue } from "../Data/AllData";
import ProductCard from "../Components/ProductCard";
import useFavourites from "./useFavourites";

const Heart = ({ size = 18, filled = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export default function FavouritesView() {
  const products = useContext(Apivalue);
  const { ids, clear } = useFavourites();
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    document.title = "Favourites | Product Store";
    return () => {
      document.title = "React Product Store";
    };
  }, []);

  const loaded = Array.isArray(products) && products.length > 0;

  const list = useMemo(() => {
    if (!loaded) return [];
    const byId = new Map(products.map((p) => [p.id, p]));
    return ids.map((id) => byId.get(id)).filter(Boolean);
  }, [loaded, products, ids]);

  const isEmpty = ids.length === 0 || (loaded && list.length === 0);
  const total = loaded ? list.length : ids.length;

  return (
    <>
      <section className="ps-page-hero">
        <div className="container">
          <span className="ps-eyebrow">Favourites</span>
          <h1>Your <span className="ps-grad">favourites</span></h1>
          <p>The products you saved. They stay on this device, even after you close the page.</p>
        </div>
      </section>

      <section className="ps-favs">
        <div className="container">
          {isEmpty ? (
            <div className="ps-empty">
              <Heart size={44} />
              <h3>No favourites yet</h3>
              <p>Tap the heart on any product and it will be saved here.</p>
              <Link to="/Shopping" className="ps-btn ps-btn-primary">
                Browse the shop
              </Link>
            </div>
          ) : (
            <>
              <div className="ps-favs-bar">
                <p className="ps-favs-count">
                  <Heart size={16} filled />
                  {total} saved {total === 1 ? "product" : "products"}
                </p>

                {!confirm ? (
                  <button type="button" className="ps-link-btn" onClick={() => setConfirm(true)}>
                    Clear all
                  </button>
                ) : (
                  <div className="ps-favs-confirm" role="alertdialog">
                    <span>Remove all favourites?</span>
                    <button
                      type="button"
                      onClick={() => {
                        clear();
                        setConfirm(false);
                      }}
                    >
                      Yes, clear
                    </button>
                    <button type="button" onClick={() => setConfirm(false)}>
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <div className="ps-shop-grid">
                {loaded
                  ? list.map((p) => <ProductCard key={p.id} product={p} />)
                  : [0, 1, 2, 3].map((i) => (
                      <div key={i} className="ps-skeleton ps-skeleton-card"></div>
                    ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
import { useContext, useMemo } from "react";
import { Link } from "react-router";
import { Apivalue } from "../Data/AllData";
import ProductCard from "../Components/ProductCard";
import Reveal from "../Components/Reveal";

function Recent() {
  const api = useContext(Apivalue);

  const topRated = useMemo(() => {
    const list = Array.isArray(api) ? api : [];
    return [...list]
      .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0))
      .slice(0, 8);
  }, [api]);

  return (
    <section className="ps-section ps-section-alt">
      <div className="container">
        <Reveal>
          <div className="ps-heading ps-heading-row">
            <div>
              <span className="ps-kicker">Top rated</span>
              <h2>Customer favourites</h2>
              <p>The highest rated products in the store right now.</p>
            </div>
            <Link to="/Shopping" className="ps-btn ps-btn-outline">
              View all products
            </Link>
          </div>
        </Reveal>

        <div className="ps-product-grid">
          {topRated.length === 0
            ? [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="ps-skeleton ps-skeleton-card"></div>
              ))
            : topRated.map((p, index) => (
                <Reveal key={p.id} delay={(index % 4) * 80}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  );
}

export default Recent;
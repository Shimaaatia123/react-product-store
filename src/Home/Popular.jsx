import { useContext, useMemo } from "react";
import { Link } from "react-router";
import { Apivalue } from "../Data/AllData";
import Reveal from "../Components/Reveal";

function Popular() {
  const api = useContext(Apivalue);

  const categories = useMemo(() => {
    const list = Array.isArray(api) ? api : [];
    const map = new Map();
    list.forEach((p) => {
      if (!p.category) return;
      if (!map.has(p.category)) {
        map.set(p.category, {
          name: p.category,
          count: 0,
          image: p.thumbnail || (p.images && p.images[0]) || "",
        });
      }
      map.get(p.category).count += 1;
    });
    return Array.from(map.values());
  }, [api]);

  return (
    <section className="ps-section">
      <div className="container">
        <Reveal>
          <div className="ps-heading">
            <span className="ps-kicker">Shop by category</span>
          <h2>
            Find what you <span className="ps-grad">need, faster</span>
          </h2>
        <p>Pick a category to start exploring the collection.</p>
          </div>
        </Reveal>

        <div className="ps-cat-grid">
          {categories.length === 0
            ? [0, 1, 2, 3].map((i) => (
                <div key={i} className="ps-skeleton ps-skeleton-cat"></div>
              ))
            : categories.map((c, index) => (
                <Reveal key={c.name} delay={(index % 4) * 80}>
                  <Link
                  to={`/Shopping?category=${encodeURIComponent(c.name)}`}
                  className="ps-cat-card"
                  >
                    <span className="ps-cat-img">
                      {c.image && <img src={c.image} alt="" loading="lazy" />}
                    </span>
                    <span className="ps-cat-info">
                      <strong>{c.name}</strong>
                      <small>
                        {c.count} {c.count === 1 ? "product" : "products"}
                      </small>
                    </span>
                    <span className="ps-cat-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  );
}

export default Popular;
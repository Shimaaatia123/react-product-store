import { useContext, useMemo } from "react";
import { Link } from "react-router";
import { Apivalue } from "../Data/AllData";
import Reveal from "../Components/Reveal";

function Categories() {
  const api = useContext(Apivalue);

  const categories = useMemo(() => {
    const list = Array.isArray(api) ? api : [];
    const map = new Map();

    list.forEach((p) => {
      if (!p.category) return;
      if (!map.has(p.category)) map.set(p.category, []);
      map.get(p.category).push(p);
    });

    return Array.from(map, ([name, products]) => {
      const prices = products.map((p) => Number(p.price)).filter((n) => !Number.isNaN(n));
      const ratings = products.map((p) => Number(p.rating)).filter((n) => !Number.isNaN(n));
      return {
        name,
        count: products.length,
        from: prices.length ? Math.min(...prices) : null,
        rating: ratings.length
          ? ratings.reduce((sum, n) => sum + n, 0) / ratings.length
          : null,
        thumbs: products.map((p) => p.thumbnail).filter(Boolean).slice(0, 3),
      };
    });
  }, [api]);

  return (
    <section className="ps-section ps-cats">
      <div className="container">
        <div className="ps-cats-grid">
          {categories.length === 0
            ? [0, 1, 2, 3].map((i) => (
                <div key={i} className="ps-skeleton ps-cats-skeleton"></div>
              ))
            : categories.map((c, index) => (
                <Reveal key={c.name} delay={(index % 2) * 80}>
                  <Link
                    to={`/Shopping?category=${encodeURIComponent(c.name)}`}
                    className="ps-cats-card"
                  >
                    <span className="ps-cats-thumbs" aria-hidden="true">
                      {c.thumbs.map((src, i) => (
                        <img key={i} src={src} alt="" loading="lazy" />
                      ))}
                    </span>
                    <span className="ps-cats-body">
                      <strong>{c.name}</strong>
                      <span className="ps-cats-meta">
                        {c.count} {c.count === 1 ? "product" : "products"}
                        {c.from !== null && <> · From ${c.from.toFixed(2)}</>}
                        {c.rating !== null && <> · ★ {c.rating.toFixed(1)}</>}
                      </span>
                      <span className="ps-cats-cta">Browse {c.name} →</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
        </div>

        <div className="ps-cats-all">
          <Link to="/Shopping" className="ps-btn ps-btn-outline">
            Browse all products
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Categories;
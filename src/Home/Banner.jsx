import { useContext, useMemo } from "react";
import { Link } from "react-router";
import { Apivalue } from "../Data/AllData";

function Banner() {
  const api = useContext(Apivalue);

  const { picks, categoryCount, avgRating } = useMemo(() => {
    const list = Array.isArray(api) ? api : [];
    const sorted = [...list].sort(
      (a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0)
    );
    const total = list.reduce((sum, p) => sum + (Number(p.rating) || 0), 0);
    return {
      picks: sorted.slice(0, 3),
      categoryCount: new Set(list.map((p) => p.category)).size,
      avgRating: list.length ? total / list.length : 0,
    };
  }, [api]);

  const hasData = Array.isArray(api) && api.length > 0;

  return (
    <section className="ps-hero">
      <span className="ps-blob ps-blob-1" aria-hidden="true"></span>
      <span className="ps-blob ps-blob-2" aria-hidden="true"></span>

      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="ps-hero-copy header-text">
              <span className="ps-eyebrow">React Product Store</span>
              <h1>
                Discover products you&apos;ll <span className="ps-grad">love</span>
              </h1>
              <p>
                Browse the collection by category, open the details of every
                product and add your favourites to the cart in one click.
              </p>

              <div className="ps-hero-actions">
                <Link to="/Shopping" className="ps-btn ps-btn-primary">
                  Shop now
                </Link>
                <Link to="/Shopping?sort=rating" className="ps-btn ps-btn-ghost">
                  Top rated picks
                </Link>
              </div>

              {hasData && (
                <ul className="ps-stats">
                  <li>
                    <strong>{api.length}</strong>
                    <span>Products</span>
                  </li>
                  <li>
                    <strong>{categoryCount}</strong>
                    <span>Categories</span>
                  </li>
                  <li>
                    <strong>{avgRating.toFixed(1)}</strong>
                    <span>Average rating</span>
                  </li>
                </ul>
              )}
            </div>
          </div>

          <div className="col-lg-6">
            {hasData && (
              <div className="ps-hero-visual" aria-hidden="true">
                {picks.map((p) => (
                  <Link
                    key={p.id}
                    to={`/singleproduct/${p.id}`}
                    className="ps-float-card"
                    tabIndex={-1}
                  >
                    <span className="ps-float-img">
                      <img
                        src={p.thumbnail || (p.images && p.images[0]) || ""}
                        alt=""
                      />
                    </span>
                    <span className="ps-float-title">{p.title}</span>
                    <span className="ps-float-price">${p.price}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
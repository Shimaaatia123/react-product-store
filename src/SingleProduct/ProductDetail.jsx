import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useCart } from "react-use-cart";
import { Apivalue } from "../Data/AllData";
import ProductCard from "../Components/ProductCard";

function ProductDetail() {
  const { id } = useParams();
  const products = useContext(Apivalue);
  const { addItem } = useCart();

  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  useEffect(() => {
    if (!product) return;
    document.title = `${product.title} | Product Store`;
    return () => {
      document.title = "React Product Store";
    };
  }, [product]);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(timer);
  }, [added]);

  if (products.length === 0) {
    return (
      <section className="ps-product">
        <div className="container">
          <span className="ps-visually-hidden">Loading product...</span>
          <div className="ps-pd-grid" aria-busy="true">
            <div className="ps-pd-skel ps-pd-skel-media" />
            <div>
              <div className="ps-pd-skel ps-pd-skel-line" style={{ width: "30%" }} />
              <div className="ps-pd-skel ps-pd-skel-line" style={{ width: "80%", height: 34 }} />
              <div className="ps-pd-skel ps-pd-skel-line" style={{ width: "45%" }} />
              <div className="ps-pd-skel ps-pd-skel-line" style={{ width: "35%", height: 40 }} />
              <div className="ps-pd-skel ps-pd-skel-line" style={{ width: "100%" }} />
              <div className="ps-pd-skel ps-pd-skel-line" style={{ width: "90%" }} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="ps-product">
        <div className="container">
          <div className="ps-pd-empty">
            <h1 className="ps-pd-title">Product not found</h1>
            <p>We could not find a product with this link. It may have been removed.</p>
            <Link to="/Shopping" className="ps-btn ps-btn-primary">
              Back to the shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const images = product.images && product.images.length ? product.images : [product.thumbnail];
  const mainImage = images[active] || images[0];
  const stock = product.stock;
  const maxQty = Math.max(stock, 1);
    const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  let stockText = "In stock";
  let stockClass = "is-ok";
  if (stock <= 0) {
    stockText = "Out of stock";
    stockClass = "is-out";
  } else if (stock <= 10) {
    stockText = `Only ${stock} left`;
    stockClass = "is-low";
  }

  const decrease = () => setQty((q) => Math.max(1, q - 1));
  const increase = () => setQty((q) => Math.min(maxQty, q + 1));

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
  };

  return (
    <section className="ps-product">
      <div className="container">
        <nav className="ps-pd-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className="ps-pd-sep" aria-hidden="true">/</span>
          <Link to="/Shopping">Shop</Link>
          <span className="ps-pd-sep" aria-hidden="true">/</span>
          <Link to={`/Shopping?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <span className="ps-pd-sep" aria-hidden="true">/</span>
          <span aria-current="page">{product.title}</span>
        </nav>

        <div className="ps-pd-grid">
          <div className="ps-pd-gallery">
            <div className="ps-pd-main">
              <img src={mainImage} alt={product.title} width="600" height="600" />
            </div>
            {images.length > 1 && (
              <div className="ps-pd-thumbs">
                {images.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    className={`ps-pd-thumb${index === active ? " is-active" : ""}`}
                    onClick={() => setActive(index)}
                    aria-label={`Show image ${index + 1} of ${images.length}`}
                    aria-pressed={index === active}
                  >
                    <img src={src} alt="" width="72" height="72" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="ps-pd-info">
            <Link
              className="ps-pd-cat"
              to={`/Shopping?category=${encodeURIComponent(product.category)}`}
            >
              {product.category}
            </Link>
            <h1 className="ps-pd-title">{product.title}</h1>
            {product.brand && <p className="ps-pd-brand">by {product.brand}</p>}

            <div className="ps-pd-rating">
              <span
                className="ps-pd-stars"
                style={{ "--rating": product.rating }}
                aria-hidden="true"
              >
                ★★★★★
              </span>
              <span>{Number(product.rating).toFixed(1)} out of 5</span>
            </div>

            <p className="ps-pd-price">${product.price.toFixed(2)}</p>
            <span className={`ps-pd-stock ${stockClass}`}>{stockText}</span>

            <p className="ps-pd-desc">{product.description}</p>

            {product.tags && product.tags.length > 0 && (
              <ul className="ps-pd-tags">
                {product.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}

            <div className="ps-pd-buy">
              <div className="ps-qty" role="group" aria-label="Quantity">
                <button type="button" onClick={decrease} aria-label="Decrease quantity" disabled={qty <= 1}>
                  −
                </button>
                <output aria-live="polite">{qty}</output>
                <button type="button" onClick={increase} aria-label="Increase quantity" disabled={qty >= maxQty}>
                  +
                </button>
              </div>

              <button
                type="button"
                className={`ps-btn ps-btn-primary${added ? " is-added" : ""}`}
                onClick={handleAdd}
                disabled={stock <= 0}
              >
                {stock <= 0 ? "Out of stock" : added ? "Added ✓" : "Add to cart"}
              </button>
            </div>

            <Link to="/Shopping" className="ps-pd-back">
              ← Back to the shop
            </Link>
          </div>
                </div>

        {related.length > 0 && (
          <section className="ps-related" aria-labelledby="ps-related-title">
            <div className="ps-related-head">
              <h2 id="ps-related-title">You may also like</h2>
              <Link to={`/Shopping?category=${encodeURIComponent(product.category)}`}>
                See more in {product.category} →
              </Link>
            </div>
            <div className="ps-related-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}

export default ProductDetail;
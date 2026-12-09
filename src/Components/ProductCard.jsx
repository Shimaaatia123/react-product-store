import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useCart } from "react-use-cart";
import useFavourites from "../Favourites/useFavourites";

function ProductCard({ product }) {
  const { addItem } = useCart();
  const { isFavourite, toggle } = useFavourites();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return undefined;
    const timer = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(timer);
  }, [added]);

  const image =
    product.thumbnail || (product.images && product.images[0]) || "";
  const rating = Number(product.rating) || 0;
  const lowStock =
    typeof product.stock === "number" && product.stock > 0 && product.stock <= 10;
  const link = `/singleproduct/${product.id}`;
  const fav = isFavourite(product.id);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
  };

  return (
    <article className="ps-card">
      <Link to={link} className="ps-card-media" aria-label={product.title}>
        {lowStock && (
          <span className="ps-badge">Only {product.stock} left</span>
        )}
        {image && <img src={image} alt={product.title} loading="lazy" />}
      </Link>

      <div className="ps-card-body">
        <div className="ps-card-top">
          <span className="ps-card-cat">{product.category}</span>
          <button
            type="button"
            className={`ps-fav${fav ? " is-on" : ""}`}
            aria-pressed={fav}
            aria-label={
              fav
                ? `Remove ${product.title} from favourites`
                : `Add ${product.title} to favourites`
            }
            onClick={() => toggle(product.id)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={fav ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        <h3 className="ps-card-title">
          <Link to={link}>{product.title}</Link>
        </h3>

        <div className="ps-rating" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
          <span className="ps-stars" style={{ "--rating": rating }} aria-hidden="true"></span>
          <span className="ps-rating-num">{rating.toFixed(1)}</span>
        </div>

        <div className="ps-card-foot">
          <span className="ps-price">${Number(product.price).toFixed(2)}</span>
          <button
            type="button"
            className={`ps-btn ps-btn-primary ps-btn-sm ${added ? "is-added" : ""}`}
            onClick={handleAdd}
          >
            {added ? "Added ✓" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { Apivalue } from "../Data/AllData";
import ProductCard from "../Components/ProductCard";

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

// replace + preventScrollReset: typing or filtering never adds history
// entries and never makes the page jump.
const NAVIGATE_OPTIONS = { replace: true, preventScrollReset: true };

// How long to wait after the last key press before writing ?q= to the URL.
const SEARCH_DELAY = 250;

const byNumber = (field, direction) => (a, b) =>
  direction * ((Number(a[field]) || 0) - (Number(b[field]) || 0));

function sortProducts(list, sort) {
  const copy = [...list];
  switch (sort) {
    case "rating":
      return copy.sort(byNumber("rating", -1));
    case "price-asc":
      return copy.sort(byNumber("price", 1));
    case "price-desc":
      return copy.sort(byNumber("price", -1));
    case "name":
      return copy.sort((a, b) => String(a.title).localeCompare(String(b.title)));
    default:
      return copy;
  }
}

function ProductExplorer() {
  const products = useContext(Apivalue);
  const [params, setParams] = useSearchParams();
  const list = useMemo(() => (Array.isArray(products) ? products : []), [products]);

  // The URL keeps the filters (?q=...&category=...&sort=...) so links can be
  // shared. The text box has its own state so typing is instant and never
  // loses a letter while the URL catches up.
  const query = params.get("q") || "";
  const [text, setText] = useState(query);
  const lastPushed = useRef(query);
  const category = params.get("category") || "";
  const sortParam = params.get("sort") || "";
  const sort = SORTS.some((item) => item.value === sortParam)
    ? sortParam
    : "featured";

  const categories = useMemo(() => {
    const counts = new Map();
    list.forEach((product) => {
      if (!product.category) return;
      counts.set(product.category, (counts.get(product.category) || 0) + 1);
    });
    return Array.from(counts, ([name, count]) => ({ name, count }));
  }, [list]);

  // text box -> URL, after a short pause in typing
  useEffect(() => {
    if (text === lastPushed.current) return undefined;
    const timer = setTimeout(() => {
      lastPushed.current = text;
      setParams((previous) => {
        const next = new URLSearchParams(previous);
        if (text) next.set("q", text);
        else next.delete("q");
        return next;
      }, NAVIGATE_OPTIONS);
    }, SEARCH_DELAY);
    return () => clearTimeout(timer);
  }, [text, setParams]);

  // URL -> text box, only for changes we did not make ourselves
  // (Clear filters, a shared link, the Shop link in the navbar)
  useEffect(() => {
    if (query !== lastPushed.current) {
      lastPushed.current = query;
      setText(query);
    }
  }, [query]);

  const visible = useMemo(() => {
    const needle = text.trim().toLowerCase();
    const filtered = list.filter((product) => {
      if (category && product.category !== category) return false;
      if (!needle) return true;
      const haystack = [
        product.title,
        product.category,
        product.brand,
        ...(Array.isArray(product.tags) ? product.tags : []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
    return sortProducts(filtered, sort);
  }, [list, text, category, sort]);

  // category and sort go straight to the URL
  const update = (key, value, fallback = "") => {
    const next = new URLSearchParams(params);
    if (value && value !== fallback) next.set(key, value);
    else next.delete(key);
    setParams(next, NAVIGATE_OPTIONS);
  };

  const clearFilters = () => {
    lastPushed.current = "";
    setText("");
    setParams({}, NAVIGATE_OPTIONS);
  };
  const hasFilters = Boolean(text || category || sort !== "featured");
  const loading = list.length === 0;

  return (
    <section className="ps-shop">
      <div className="container">
        <div className="ps-toolbar">
          <div className="ps-toolbar-row">
            <label className="ps-search">
              <span className="ps-visually-hidden">Search products</span>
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
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                id="ps-search"
                name="q"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Search products"
                autoComplete="off"
              />
            </label>

            <label className="ps-sort">
              <span className="ps-visually-hidden">Sort products</span>
              <select
                id="ps-sort"
                name="sort"
                value={sort}
                onChange={(event) => update("sort", event.target.value, "featured")}
              >
                {SORTS.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="ps-chips" role="group" aria-label="Filter by category">
            <button
              type="button"
              className={`ps-chip${category ? "" : " is-active"}`}
              aria-pressed={!category}
              onClick={() => update("category", "")}
            >
              All <span>{list.length}</span>
            </button>
            {categories.map((item) => (
              <button
                key={item.name}
                type="button"
                className={`ps-chip${category === item.name ? " is-active" : ""}`}
                aria-pressed={category === item.name}
                onClick={() => update("category", item.name)}
              >
                {item.name} <span>{item.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="ps-results-bar" aria-live="polite">
          <p>
            {loading
              ? "Loading products..."
              : `Showing ${visible.length} of ${list.length} products`}
          </p>
          {hasFilters && (
            <button type="button" className="ps-link-btn" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>

        {loading ? (
          <div className="ps-shop-grid">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="ps-skeleton ps-skeleton-card"></div>
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="ps-empty">
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <h3>No products found</h3>
            <p>Try a different search or remove a filter.</p>
            <button type="button" className="ps-btn ps-btn-primary" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="ps-shop-grid">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductExplorer;
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useCart } from "react-use-cart";

const Ico = ({ children }) => (
  <svg
    className="ps-ico"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const BagIcon = () => (
  <Ico>
    <path d="M6 7h12l-1 13H7L6 7z" />
    <path d="M9 7a3 3 0 0 1 6 0" />
  </Ico>
);
const TrashIcon = () => (
  <Ico>
    <path d="M4 7h16" />
    <path d="M10 11v6M14 11v6" />
    <path d="M6 7l1 13h10l1-13" />
    <path d="M9 7V4h6v3" />
  </Ico>
);
const InfoIcon = () => (
  <Ico>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </Ico>
);

export default function CartView() {
  const {
    isEmpty,
    items,
    totalItems,
    cartTotal,
    updateItemQuantity,
    removeItem,
    emptyCart,
  } = useCart();

  const [confirmClear, setConfirmClear] = useState(false);
  const [demoMsg, setDemoMsg] = useState(false);

  useEffect(() => {
    document.title = "Your cart | Product Store";
    return () => {
      document.title = "React Product Store";
    };
  }, []);

  if (isEmpty) {
    return (
      <section className="ps-cartpage">
        <div className="container">
          <div className="ps-cart-empty">
            <h1>Your cart is empty</h1>
            <p>Add a few products and they will show up here.</p>
            <Link to="/Shopping" className="ps-btn ps-btn-primary">
              Browse the shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="ps-cartpage">
      <div className="container">
        <div className="ps-cart-head">
          <h1>Your cart</h1>
          <p className="ps-cartpage-count">
            <BagIcon />
            {totalItems} {totalItems === 1 ? "item" : "items"}
          </p>
        </div>

        <div className="ps-cart-layout">
          <ul className="ps-cart-list">
            {items.map((item) => {
              const max = item.stock || 99;
              const img = item.thumbnail || (item.images && item.images[0]);
              return (
                <li className="ps-cart-item" key={item.id}>
                  <Link to={`/singleproduct/${item.id}`} className="ps-cart-img">
                    <img src={img} alt={item.title} loading="lazy" />
                  </Link>

                  <div className="ps-cart-info">
                    <span className="ps-cart-cat">{item.category}</span>
                    <Link
                      to={`/singleproduct/${item.id}`}
                      className="ps-cart-title"
                    >
                      {item.title}
                    </Link>
                    <span className="ps-cart-unit">
                      ${item.price.toFixed(2)} each
                    </span>
                  </div>

                  <div className="ps-cart-ctrl">
                    <div className="ps-cart-qty">
                      <button
                        type="button"
                        className="is-minus"
                        aria-label={`Decrease quantity of ${item.title}`}
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateItemQuantity(item.id, item.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button
                        type="button"
                        className="is-plus"
                        aria-label={`Increase quantity of ${item.title}`}
                        disabled={item.quantity >= max}
                        onClick={() =>
                          updateItemQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <strong className="ps-cart-line">
                      ${(item.price * item.quantity).toFixed(2)}
                    </strong>

                    <button
                      type="button"
                      className="ps-cart-remove"
                      aria-label={`Remove ${item.title} from cart`}
                      onClick={() => removeItem(item.id)}
                    >
                      <TrashIcon />
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="ps-cart-summary">
            <h2>Order summary</h2>
            <div className="ps-cart-row">
              <span className="ps-cart-lbl">
                <BagIcon />
                Items
              </span>
              <span className="ps-cart-badge">{totalItems}</span>
            </div>
            <div className="ps-cart-row ps-cart-total">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <button
              type="button"
              className="ps-btn ps-btn-primary"
              onClick={() => setDemoMsg(true)}
            >
              Checkout
            </button>
            {demoMsg && (
              <p className="ps-cart-note" role="status">
                <InfoIcon />
                <span>
                  This is a demo store, so there is no real checkout or payment.
                </span>
              </p>
            )}

            <Link to="/Shopping" className="ps-btn ps-btn-outline">
              Continue shopping
            </Link>

            {!confirmClear ? (
              <button
                type="button"
                className="ps-cart-clear"
                onClick={() => setConfirmClear(true)}
              >
                <TrashIcon />
                Clear cart
              </button>
            ) : (
              <div className="ps-cart-confirm" role="alertdialog">
                <span>Remove all items?</span>
                <button
                  type="button"
                  onClick={() => {
                    emptyCart();
                    setConfirmClear(false);
                  }}
                >
                  Yes, clear
                </button>
                <button type="button" onClick={() => setConfirmClear(false)}>
                  Cancel
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
import { Link } from "react-router";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ps-footer">
      <div className="container">
        <section
          className="ps-footer-cta"
          aria-labelledby="ps-footer-cta-title"
        >
          <div className="ps-footer-cta-text">
            <span className="ps-footer-cta-eyebrow">Open source</span>
            <h3 id="ps-footer-cta-title">
              Explore the code <span className="ps-grad">behind this store</span>
            </h3>
            <p>
              Built with React, React Router, Axios and the Context API. The
              source is public: read it, run it, or write to me.
            </p>
          </div>

          <div className="ps-footer-cta-actions">
            <a
              className="ps-footer-gh"
              href="https://github.com/Shimaaatia123/react-product-store"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              View on GitHub
            </a>

            <a className="ps-mail" href="mailto:shaimaa.attia.dev26@gmail.com">
              <span className="ps-mail-icon" aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </span>
              <span className="ps-mail-text">shaimaa.attia.dev26@gmail.com</span>
            </a>
          </div>
        </section>

        <div className="ps-footer-grid">
          <div className="ps-footer-brand">
            <Link to="/" className="ps-footer-logo">
              <span className="ps-footer-mark" aria-hidden="true">
                P
              </span>
              Product Store
            </Link>
            <p>
              A demo online store built with React. Browse categories, check
              the details of every product and manage your cart.
            </p>
          </div>

          <nav className="ps-footer-col" aria-label="Explore">
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/Category">Category</Link>
              </li>
              <li>
                <Link to="/Shopping">Shop</Link>
              </li>
            </ul>
          </nav>

          <nav className="ps-footer-col" aria-label="Support">
            <h4>Support</h4>
            <ul>
              <li>
                <Link to="/ContactUs">Contact Us</Link>
              </li>
              <li>
                <Link to="/Cart">Your Cart</Link>
              </li>
            </ul>
          </nav>

          <div className="ps-footer-col ps-footer-project">
            <h4>About the project</h4>
            <ul className="ps-footer-tags">
              <li>React</li>
              <li>React Router</li>
              <li>Axios</li>
              <li>Context API</li>
              <li>react-use-cart</li>
              <li>Bootstrap</li>
            </ul>
          </div>
        </div>

        <div className="ps-footer-bottom">
          <span>© {year} Product Store. Built by Shaimaa Attia.</span>
          <span>
            Design based on the{" "}
            <a
              href="https://templatemo.com/tm-564-plot-listing"
              target="_blank"
              rel="noreferrer"
            >
              Plot Listing
            </a>{" "}
            template by TemplateMo.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
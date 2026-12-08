import { Link } from "react-router";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ps-footer">
      <div className="container">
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
            <ul className="ps-footer-links">
              <li>
                <a
                  href="https://github.com/Shimaaatia123/react-product-store"
                  target="_blank"
                  rel="noreferrer"
                >
                  View source on GitHub →
                </a>
              </li>
              <li>
              <a className="ps-mail" href="mailto:shaimaa.attia.dev26@gmail.com">
              <span className="ps-mail-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="3" />
              <path d="m4 7 8 6 8-6" />
              </svg>
              </span>
              <span className="ps-mail-text">shaimaa.attia.dev26@gmail.com</span>
              </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ps-footer-bottom">
          <span>
            © {year} Product Store. Built by Shaimaa Attia.
          </span>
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
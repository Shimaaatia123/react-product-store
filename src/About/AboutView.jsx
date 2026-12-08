import { useContext, useEffect, useMemo } from "react";
import { Link } from "react-router";
import { Apivalue } from "../Data/AllData";
import Reveal from "../Components/Reveal";

const GITHUB_REPO = "https://github.com/Shimaaatia123/react-product-store";
const TEMPLATE = "https://templatemo.com/tm-564-plot-listing";

const ICONS = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  bag: (
    <>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </>
  ),
  heart: (
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3 8l9 6 9-6" />
    </>
  ),
  eye: (
    <>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

const FEATURES = [
  {
    icon: "search",
    title: "Search, filter and sort",
    text: "The shop keeps its filters in the page address, so a filtered view can be shared as a link.",
  },
  {
    icon: "bag",
    title: "A cart that remembers",
    text: "Quantities are limited by stock, totals are exact, and the cart survives a page refresh.",
  },
  {
    icon: "heart",
    title: "Favourites",
    text: "Tap the heart on any product. Your list is saved on this device and shown on its own page.",
  },
  {
    icon: "grid",
    title: "Responsive grids",
    text: "Cards reflow from phone to desktop, and the last row of a list always fills the full width.",
  },
  {
    icon: "mail",
    title: "A real contact form",
    text: "It validates your input and sends the message to my inbox through a free form service.",
  },
  {
    icon: "eye",
    title: "Accessibility basics",
    text: "Labelled controls, visible keyboard focus, and animations that switch off for reduced motion.",
  },
];

const STACK = [
  "React 18",
  "React Router",
  "Axios",
  "Context API",
  "react-use-cart",
  "Bootstrap",
  "Custom CSS layer",
  "Web3Forms",
  "Vercel",
];

const CREDIT_STEPS = [
  {
    title: "Checked and fixed",
    text: "I went through the template and fixed what was broken or outdated.",
  },
  {
    title: "Customized the design",
    text: "New colours, new layouts and a design layer of my own on top.",
  },
  {
    title: "Rebuilt in React",
    text: "Every page became components with real data, a cart, filters and favourites.",
  },
];

export default function AboutView() {
  const products = useContext(Apivalue);

  useEffect(() => {
    document.title = "About | Product Store";
    return () => {
      document.title = "React Product Store";
    };
  }, []);

  const stats = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    return {
      products: list.length,
      categories: new Set(list.map((p) => p.category).filter(Boolean)).size,
    };
  }, [products]);

  return (
    <>
      <section className="ps-page-hero">
        <div className="container">
          <span className="ps-eyebrow">About</span>
          <h1>About this <span className="ps-grad">project</span></h1>
          <p>A demo store built with React: what it is, how it was made, and what is real in it.</p>
        </div>
      </section>

      <section className="ps-section">
        <div className="container">
          <Reveal>
            <div className="ps-ab-intro">
              <h2>The story behind the store</h2>
              <p>
                This store is the front-end graduation project of my Full-Stack diploma. I rebuilt a
                ready-made template page by page in React, with reusable components, real data and a
                design layer of my own.
              </p>
              <p>It is a demo, so there is no real checkout or payment.</p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="ps-ab-statrow">
              <div className="ps-ab-stat">
                <strong>{stats.products || "…"}</strong>
                <span>products in the catalogue</span>
              </div>
              <div className="ps-ab-stat">
                <strong>{stats.categories || "…"}</strong>
                <span>categories, grouped from the data</span>
              </div>
              <div className="ps-ab-stat">
                <strong>DummyJSON</strong>
                <span>data source (a local copy of the data)</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="ps-ab-credit">
              <div className="ps-ab-credit-inner">
                <div className="ps-ab-credit-main">
                  <span className="ps-ab-credit-label"><i /> Based on a ready-made template</span>
                  <h3 className="ps-ab-credit-name">
                    <span className="ps-grad">Plot Listing</span>
                  </h3>
                  <p className="ps-ab-credit-by">Template 564 by TemplateMo, built for real estate</p>
                  <p className="ps-ab-credit-desc">
                    I did not design this template. I took it as a starting point and turned it into an
                    online store.
                  </p>
                  <a className="ps-btn ps-btn-light" href={TEMPLATE} target="_blank" rel="noreferrer">
                    View the original template ↗
                  </a>
                </div>

                <ol className="ps-ab-did">
                  {CREDIT_STEPS.map((s, i) => (
                    <li key={s.title}>
                      <span>{i + 1}</span>
                      <div>
                        <strong>{s.title}</strong>
                        <p>{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ps-section ps-section-alt">
        <div className="container">
          <Reveal>
            <div className="ps-heading">
              <span className="ps-kicker">What you can try</span>
              <h2>Features that <span className="ps-grad">really work</span></h2>
              <p>Everything below is built and working in this store.</p>
            </div>
          </Reveal>

          <div className="ps-ab-grid">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 80}>
                <div className="ps-ab-card">
                  <span className="ps-ab-ico"><Icon name={f.icon} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ps-section">
        <div className="container">
          <Reveal>
            <div className="ps-heading">
              <span className="ps-kicker">Built with</span>
              <h2>The tools behind the store</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ul className="ps-ab-stack">
              {STACK.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="ps-section ps-section-alt">
        <div className="container">
          <Reveal>
            <div className="ps-ab-honest">
              <h2>Honest notes</h2>
              <ul className="ps-ab-honest-list">
                <li>This is a demo store: there is no real checkout and no payment.</li>
                <li>Products come from a local copy of the DummyJSON data, loaded with Axios.</li>
                <li>The cart and favourites live in your browser, not on a server.</li>
                <li>The contact form is real: it sends your message to my inbox.</li>
                <li>
                  The base design comes from the Plot Listing template by TemplateMo
                  (<a href={TEMPLATE} target="_blank" rel="noreferrer">credit</a>).
                </li>
              </ul>
              <div className="ps-ab-actions">
                <a className="ps-btn ps-btn-primary" href={GITHUB_REPO} target="_blank" rel="noreferrer">
                  View the code
                </a>
                <Link className="ps-btn ps-btn-ghost" to="/ContactUs">
                  Contact me
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
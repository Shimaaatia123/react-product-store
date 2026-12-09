import { Link } from "react-router";
import Reveal from "../Components/Reveal";

const steps = [
  {
    number: "01",
    title: "Browse",
    text: "Explore products by category and see price, rating and stock at a glance.",
  },
  {
    number: "02",
    title: "Check the details",
    text: "Open any product to read its full description and look at its photos.",
  },
  {
    number: "03",
    title: "Add to cart",
    text: "Add your favourites to the cart and change the quantities any time.",
  },
];

function Highlights() {
  return (
    <section className="ps-section">
      <div className="container">
        <Reveal>
          <div className="ps-heading">
            <span className="ps-kicker">How it works</span>
            <h2>Three simple steps</h2>
          </div>
        </Reveal>

        <div className="ps-steps">
          {steps.map((s, index) => (
            <Reveal key={s.number} delay={index * 100}>
              <div className="ps-step">
                <span className="ps-step-num">{s.number}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="ps-cta">
            <h2>Ready to find your next favourite?</h2>
            <p>Start browsing the full collection now.</p>
            <Link to="/Shopping" className="ps-btn ps-btn-light">
              Explore the shop
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Highlights;
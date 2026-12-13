
import "../styles/Home.css";
import { Link } from "react-router-dom";
import { laptops } from "../data/laptops";

export default function HeroSection() {
  const featured = laptops[4] || laptops[0];

  return (
    <section className="hero-panel">
      <div className="hero-copy">
        <p className="eyebrow">NEXT-GEN SPEC DECK · Q2 2025</p>

        <h1>
          240HZ OLED <span>THIN & LIGHT</span> APEX RIGS
        </h1>

        <p className="hero-description">
          Uncompromised performance, precision displays, and premium
          engineering for competitive play and creative work.
        </p>

        <div className="hero-stats">
          <div>
            <strong>0.2ms</strong>
            <small>RESPONSE RATE</small>
          </div>

          <div>
            <strong>100% DCI-P3</strong>
            <small>COLOR GAMUT</small>
          </div>

          <div>
            <strong>175W TGP</strong>
            <small>MAX GRAPHICS POWER</small>
          </div>
        </div>
      </div>

      {featured && (
        <div className="hero-feature">
          <img src={featured.image} alt={featured.name} />

          <div className="hero-feature-caption">
            <span className="eyebrow">FLAGSHIP TELEMETRY</span>

            <h3>{featured.name}</h3>

            <Link to={`/product/${featured.id}`}>
              Inspect Deck →
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}


import "../styles/Home.css";
import { laptops } from "../data/laptops";

export default function ThermalComparison() {
  const items = [laptops[3], laptops[0], laptops[4]].filter(
    (item) => item !== undefined
  );

  return (
    <section className="thermal-section">
      <p className="eyebrow">
        THERMAL TELEMETRY & SILICON ARCHITECTURE
      </p>

      <h2>CHASSIS THERMAL HEADROOM COMPARISON</h2>

      <p className="muted small">
        Blue: Total system power · Cyan: Sustained clock stability
      </p>

      <div className="thermal-grid">
        {items.map((item, index) => (
          <article className="thermal-card" key={item.id}>
            <h3>
              {index === 0
                ? "TITAN 18 HX"
                : index === 1
                ? "SCAR 18"
                : "ZEPHYRUS G16 OLED"}
            </h3>

            <strong>
              {index === 0
                ? "270W COMBINED"
                : index === 1
                ? "240W COMBINED"
                : "145W COMBINED"}
            </strong>

            <p>
              {item.cooling}. Designed to maintain stable performance
              under demanding workloads.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

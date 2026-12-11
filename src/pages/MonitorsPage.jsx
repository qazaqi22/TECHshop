import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import FilterSidebar from '../components/common/FilterSidebar';
import ProductCard from '../components/common/ProductCard';
import ArchitectureTable from '../components/common/ArchitectureTable';
import { monitors } from '../data/monitors';

export default function MonitorsPage() {
  return (
    <>
      <Header />
      <main className="page-main">
        <div className="content-shell">
          <section className="hero-panel">
            <div className="hero-glow hero-glow-one"></div>
            <div className="hero-glow hero-glow-two"></div>
            <div className="hero-content">
              <div className="hero-copy">
                <div className="hero-kicker">
                  <span><i></i>Optical Telemetry Sync: Online</span>
                  <b>/</b>
                  <span>Tier 1 Tournament Grade</span>
                </div>
                <h1>Competitive Displays &amp; Optics Lab</h1>
                <p>Explore zero-motion-blur QD-OLED panels, hyper-frequency 540Hz esports monitors, and cockpit-grade dual UHD curved engines engineered for sub-millisecond frame pacing.</p>
              </div>
              <div className="hero-stats">
                <HeroStat label="Min Response" value="0.03ms" detail="True Gray-to-Gray" valueClass="tertiary-value" />
                <HeroStat label="Peak Refresh" value="540Hz" detail="Esports Native" valueClass="secondary-value" />
                <HeroStat label="Peak Lumens" value="1,000 Nits" detail="HDR True Black" />
                <HeroStat label="Color Gamut" value="99.3%" detail="DCI-P3 Vector" valueClass="primary-value" />
              </div>
            </div>
          </section>
          <div className="catalog-layout">
            <FilterSidebar />
            <main className="catalog-main" aria-label="Monitor catalog">
              <div className="catalog-toolbar">
                <div className="catalog-count">
                  <span>6 Calibrated Models</span><i></i>
                  <div><b></b><span>All Factory Calibrated (Delta E &lt; 1.0)</span></div>
                </div>
                <div className="sort-control">
                  <span>Sort By:</span>
                  <div>
                    <select defaultValue="refresh">
                      <option value="refresh">Performance: Refresh Rate (High &gt; Low)</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="response">Response Time (Fastest)</option>
                      <option value="curve">Curvature Index</option>
                    </select>
                    <span className="material-symbols-outlined">expand_more</span>
                  </div>
                </div>
              </div>
              <div className="product-grid">
                {monitors.map((monitor) => <ProductCard key={monitor.model} product={monitor} />)}
              </div>
              <div className="pagination">
                <span>Showing 1 to 6 of 6 Verified Tournament Models</span>
                <div><button disabled>Previous</button><span>1</span><button disabled>Next</button></div>
              </div>
            </main>
          </div>
          <ArchitectureTable />
        </div>
      </main>
      <Footer />
    </>
  );
}

function HeroStat({ label, value, detail, valueClass = '' }) {
  return <div className="hero-stat"><span>{label}</span><strong className={valueClass}>{value}</strong><small>{detail}</small></div>;
}

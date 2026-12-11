import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { categories, directoryLetters, directoryPartners, featuredPartners } from '../data/partners';

export default function PartnersPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [letter, setLetter] = useState('ALL');
  const normalizedQuery = query.toLowerCase().trim();

  const matchesCategory = (partner) => category === 'all' || (partner.categories || partner.category).includes(category);
  const visibleFeatured = featuredPartners.filter((partner) => (
    (!normalizedQuery || partner.searchName.includes(normalizedQuery)) && matchesCategory(partner)
  ));
  const visibleDirectory = directoryPartners.filter((partner) => (
    (!normalizedQuery || partner.searchName.includes(normalizedQuery)) &&
    matchesCategory(partner) &&
    (letter === 'ALL' || partner.letter === letter)
  ));

  return (
    <>
      <Header brand="TechZone" activeItem="Brands" />
      <main className="partners-main">
        <div className="partners-ambient">
          <div className="ambient-orb ambient-orb-one"></div>
          <div className="ambient-orb ambient-orb-two"></div>
        </div>
        <div className="partners-shell">
          <section className="partners-breadcrumb">
            <div className="partners-breadcrumb-row">
              <nav aria-label="Breadcrumb"><a href="/"><span className="material-symbols-outlined">home</span><span>Home</span></a><span>/</span><strong>Hardware Brands &amp; Authorized Engineering Partners</strong></nav>
              <div className="partners-meta">
                <div><i></i><span>Direct OEM Crypt-Key: VERIFIED 2025</span></div>
                <span className="allocation-feed"><span className="material-symbols-outlined">sync_alt</span>Live Allocation Feed: 100% Sync</span>
              </div>
            </div>
          </section>

          <section className="partners-hero-section">
            <div className="partners-hero">
              <div className="partners-hero-gradient"></div>
              <svg className="circuit-svg" fill="none" viewBox="0 0 400 300" aria-hidden="true">
                <path className="circuit-tertiary" d="M50 0 V120 L150 220 H400" stroke="currentColor" strokeWidth="2"></path>
                <path className="circuit-secondary" d="M120 0 V80 L220 180 H400" stroke="currentColor" strokeWidth="1.5"></path>
                <circle className="circuit-tertiary" cx="150" cy="220" fill="currentColor" r="4"></circle>
                <circle className="circuit-secondary" cx="220" cy="180" fill="currentColor" r="3"></circle>
              </svg>
              <div className="partners-hero-copy">
                <div className="partner-hero-tag"><span className="material-symbols-outlined">verified</span>Tier-1 Factory Authorized Distribution</div>
                <h1>TECHZONE ECOSYSTEM <span>//</span> TIER-1 PARTNER ALLIANCES</h1>
                <p>Direct tier-1 factory authorized partnerships with the world's foremost gaming hardware manufacturers, micro-architectures, and peripheral innovators.</p>
                <div className="alliance-stats">
                  <AllianceStat label="Alliance Network" value="48 TIER-1 BRANDS" />
                  <AllianceStat label="Direct Coverage" value="100% FACTORY DIRECT" valueClass="stat-tertiary" />
                  <AllianceStat label="Supply Integrity" value="ZERO GREY-MARKET" />
                  <AllianceStat label="Inventory Protocol" value="DIRECT ALLOCATIONS" valueClass="stat-secondary" />
                </div>
              </div>
            </div>
          </section>

          <section className="control-section">
            <div className="control-deck">
              <div className="control-top-row">
                <div className="partner-search">
                  <span className="material-symbols-outlined">filter_alt</span>
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter partner by name or technology..." aria-label="Filter partner by name or technology" />
                </div>
                <div className="category-bar" aria-label="Partner categories">
                  {categories.map((item) => <button key={item.value} className={category === item.value ? 'category-pill active' : 'category-pill'} onClick={() => setCategory(item.value)}>{item.label}</button>)}
                </div>
              </div>
              <div className="alphabet-bar">
                <span className="alphabet-label"><span className="material-symbols-outlined">sort_by_alpha</span>Index:</span>
                <div className="alphabet-buttons">
                  {directoryLetters.map((item) => <button key={item} className={letter === item ? 'alpha-button active' : 'alpha-button'} onClick={() => setLetter(item)}>{item}</button>)}
                </div>
                <span className="jump-label">Jump to Segment</span>
              </div>
            </div>
          </section>

          <section className="featured-section">
            <div className="featured-heading">
              <div><span className="featured-marker"></span><div><span>Tier-1 Core Architects</span><h2>Featured Titan Partners</h2></div></div>
              <div className="enterprise-rma"><span className="material-symbols-outlined">verified_user</span><span>Dedicated Enterprise RMA Pipelines</span></div>
            </div>
            <div className="titan-grid">
              {visibleFeatured.map((partner) => <TitanCard key={partner.searchName} partner={partner} />)}
            </div>
          </section>

          <section className="directory-section">
            <div className="directory-heading">
              <div><div><span className="material-symbols-outlined">layers</span>Hardware Directory Index</div><h2>Complete Partner Directory</h2></div>
              <div className="directory-count"><i></i><span>Showing 16 Tier-1 Certified Engineering Partners</span></div>
            </div>
            <div className="directory-grid">
              {visibleDirectory.map((partner) => <DirectoryCard key={partner.searchName} partner={partner} />)}
            </div>
          </section>

          <ProtocolTable />
          <GuaranteeSection />
        </div>
      </main>
      <Footer brand="TechZone" />
    </>
  );
}

function AllianceStat({ label, value, valueClass = '' }) {
  return <div><span>{label}</span><strong className={valueClass}>{value}</strong></div>;
}

function TitanCard({ partner }) {
  return (
    <article className="titan-card">
      <div className="titan-image">
        <img src={partner.image} alt={partner.alt} />
        <div className="titan-image-gradient"></div>
        <span className="titan-badge"><span className="material-symbols-outlined">{partner.tagIcon}</span>{partner.tag}</span>
        <span className="titan-icon"><span className="material-symbols-outlined">{partner.icon}</span></span>
        <div className="titan-brand-stock"><strong>{partner.brand}</strong><span>{partner.stock}</span></div>
      </div>
      <div className="titan-content">
        <div className="titan-description">
          <h3>{partner.name}</h3>
          <p>{partner.description}</p>
          <div className="titan-specs">{partner.specs.map((spec) => <span key={spec}>{spec}</span>)}</div>
        </div>
        <div className="titan-links">
          <a href="#"><span className="material-symbols-outlined">{partner.assuranceIcon}</span>{partner.assurance}</a>
          <a className="catalog-link" href="#"><span>Catalog</span><span className="material-symbols-outlined">arrow_forward</span></a>
        </div>
      </div>
    </article>
  );
}

function DirectoryCard({ partner }) {
  return (
    <article className="directory-card">
      <div className="directory-card-top">
        <span className="directory-icon"><span className="material-symbols-outlined">{partner.icon}</span></span>
        <span className="authorized-label">Authorized</span>
      </div>
      <div className="directory-card-info">
        <h3>{partner.name}</h3>
        <p>{partner.description}</p>
        <span>{partner.count}</span>
      </div>
      <a href="#"><span>Explore Catalog</span><span className="material-symbols-outlined">chevron_right</span></a>
    </article>
  );
}

function ProtocolTable() {
  const rows = [
    { dot: 'tertiary', name: 'GPU & Silicon Architecture', serial: '100% Cryptographic Hash', rma: '24-48 Hours Express', access: 'Yes // Direct Telemetry' },
    { dot: 'secondary', name: 'Optical & OLED Displays', serial: 'Panel Batch Tracked', rma: 'Zero Bright-Pixel Swap', access: 'Yes // Factory Calibrated' },
    { dot: 'tertiary', name: 'Analog & Mechanical Inputs', serial: 'Sensor Hall Traced', rma: 'Component Over-the-Air', access: 'Yes // Raw Polling Flasher' }
  ];
  return (
    <section className="protocol-section">
      <div className="protocol-panel">
        <div className="protocol-heading">
          <div><span>OEM Partnership Protocol Matrix</span><h2>SLA &amp; Direct Channel Guarantees by Segment</h2></div>
          <span className="protocol-updated">Updated: Daily via Hardware API</span>
        </div>
        <div className="protocol-table-scroll">
          <table>
            <thead><tr><th>Partner Category</th><th>Factory Serial Tracking</th><th>Advance RMA Swap</th><th>Direct VBIOS / Firmware Access</th><th>Alliance Rating</th></tr></thead>
            <tbody>{rows.map((row) => <tr key={row.name}><td className="protocol-category"><i className={row.dot}></i>{row.name}</td><td>{row.serial}</td><td className="protocol-rma">{row.rma}</td><td>{row.access}</td><td className="protocol-rating">Tier-1 Apex</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function GuaranteeSection() {
  const points = [
    ['verified', '100% OEM Stock', 'Straight from certified cleanroom facilities with factory anti-static tape intact.'],
    ['system_update_alt', 'Direct Firmware', 'Validated manufacturer bios, zero bloatware modifications, day-one patch access.'],
    ['policy', 'Untouched Warranties', 'Full North American & Global OEM duration backed by serial ledger cryptography.'],
    ['support_agent', 'Direct RMA Route', 'Skip third-party middle tiers. Fast-tracked diagnostic repair queues at OEM centers.']
  ];
  return (
    <section className="guarantee-section">
      <div className="guarantee-panel">
        <div className="guarantee-glow"></div>
        <div className="guarantee-content">
          <div className="guarantee-kicker"><span className="material-symbols-outlined">security</span>Hardware Integrity Directive</div>
          <h2>THE TECHZONE AUTHORIZED PARTNER GUARANTEE</h2>
          <p>NexusGear does not engage in broker channels or parallel market gray imports. Every GPU, OLED panel, and mechanical switch board in our catalog carries official manufacturer validation, intact multi-year factory coverage, and priority technical RMA turnaround.</p>
          <div className="guarantee-grid">{points.map(([icon, title, text]) => <div key={title}><span className="material-symbols-outlined">{icon}</span><strong>{title}</strong><p>{text}</p></div>)}</div>
          <div className="guarantee-footer"><a href="#"><span className="material-symbols-outlined">verified_user</span><span>Verify Partner Authorization Codes</span></a><span>Protocol: ISO-9001 Factory Direct Logistics</span></div>
        </div>
      </div>
    </section>
  );
}

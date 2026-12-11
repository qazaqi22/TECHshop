import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { aboutImages } from '../data/about';

export default function AboutPage() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Header brand="TechZone" activeItem="About Us" />
      <main className="about-main">
        <div className="about-glow about-glow-left"></div>
        <div className="about-glow about-glow-right"></div>
        <div className="about-shell">
          <section className="about-breadcrumb-section">
            <div className="about-breadcrumb-bar">
              <nav aria-label="Breadcrumb">
                <a href="/">Home</a><span>/</span><a href="/about-us">About NexusGear</a><span>/</span><strong>Company &amp; Engineering Mission</strong>
              </nav>
              <div className="about-status">
                <div><i></i><span>SPEC: PROTOCOL-V15 / ACTIVE</span></div>
                <span>SHA-256 // VERIFIED RECORD</span>
              </div>
            </div>
          </section>

          <section className="about-hero-section">
            <div className="about-hero">
              <div className="about-hero-bg"></div>
              <div className="about-hero-glow"></div>
              <div className="about-hero-grid">
                <div className="about-hero-copy">
                  <div className="about-hero-kicker"><span>ARCHIVAL DISPATCH // SEC-001</span><span>AEROSPACE TOLERANCES</span></div>
                  <h1>FORGING THE UNCOMPROMISED APEX <span>// THE NEXUS ARCHITECTURE</span></h1>
                  <p>Born in underground LAN tournaments, engineered in cleanrooms. We bridge aerospace manufacturing standards with cutting-edge competitive esports hardware to eliminate thermal throttling, latency drift, and component attrition permanently.</p>
                  <div className="about-hero-actions">
                    <button onClick={() => scrollToSection('origin')}><span>INSPECT SYSTEM METHODOLOGY</span><span className="material-symbols-outlined">arrow_downward</span></button>
                    <button onClick={() => scrollToSection('labs')}><span>FACILITY DEPLOYMENTS</span><span className="material-symbols-outlined">biotech</span></button>
                  </div>
                </div>
                <div className="system-certification">
                  <div className="cert-heading"><span>SYSTEM CERTIFICATION</span><span>CLASS 100 ESD</span></div>
                  <p>Every chassis and liquid cooling loop is machined to a ±0.005mm CNC deviation threshold before hand-polishing and helium pressure testing.</p>
                  <div className="cert-stats">
                    <div><span>TDP CAP</span><strong>1,400W</strong></div>
                    <div><span>SOLDER ALLOY</span><strong>Au-Sn 80/20</strong></div>
                  </div>
                </div>
              </div>
              <div className="metric-counters">
                <div><strong>250,000+</strong><span>Rigs Deployed Worldwide</span></div>
                <div><strong>0.00%</strong><span>Scalper Tolerance</span></div>
                <div><strong>14</strong><span>Esports Titles Dominated</span></div>
                <div><strong>99.8%</strong><span>System Runtime Metric</span></div>
              </div>
            </div>
          </section>

          <section className="origin-section about-section" id="origin">
            <div className="origin-grid">
              <div className="origin-copy">
                <div className="origin-kicker"><span className="material-symbols-outlined">terminal</span><span>CHRONICLE 01 // ANTI-COMMODITIZATION</span></div>
                <h2>WHY STOCK CONSUMER PCS THROTTLE &amp; FAIL UNDER FIRE</h2>
                <p>In 2018, mass-market PC manufacturing hit a dismal inflection point. Stamped tin cases, off-the-shelf thermal paste with dry-out rates under 90 days, and cheap aluminium fin stacks saturated the ecosystem. Tournament finals were compromised by micro-stutters and junction thermal spikes exceeding 105°C.</p>
                <p>TechZone was founded on an unapologetic premise: treat competitive gaming rigs not as living room appliances, but as Formula 1 powertrains. Every processor we integrate is unseated, chemically delidded in nitrogen tents, and re-pasted with liquid metal indium-gallium alloys.</p>
                <div className="powertrain">
                  <div><strong>Formula 1 Powertrain Blueprint</strong><span>ISO 14644-1 CERT</span></div>
                  <div className="powertrain-grid">
                    <PowertrainColumn title="THERMAL PASTE" old="Generic Silicone" value="Liquid Ga-In Alloy" />
                    <PowertrainColumn title="WATERBLOCK" old="Cast Acrylic" value="Billet C1100 Copper" />
                    <PowertrainColumn title="DELTA T" old="+32.4°C Ambient" value="+6.8°C Controlled" />
                  </div>
                </div>
              </div>
              <div className="lab-visual">
                <img src={aboutImages.cleanroom} alt="Futuristic cleanroom laboratory with robotic CNC machines cutting precision micro-channels into pure copper cold plates. Neon cyan and cold blue volumetric lighting illuminates engineer dressed in ESD white cleanroom suit calibrating custom PC waterblocks." />
                <div className="lab-visual-overlay"></div>
                <div className="lab-camera-bar"><span>CAM-04 // AUSTIN CNC BAY</span><span>LAT: 30.2672° N</span></div>
                <div className="telemetry-panel">
                  <div><span>Thermal Dissipation Velocity [W/cm²]</span><span>REAL-TIME TELEMETRY</span></div>
                  <svg className="telemetry-chart" fill="none" preserveAspectRatio="none" viewBox="0 0 500 80">
                    <path d="M0,65 Q50,60 100,50 T200,45 T300,20 T400,25 T500,10" fill="none" stroke="currentColor" strokeWidth="2.5"></path>
                    <path d="M0,65 Q50,60 100,50 T200,45 T300,20 T400,25 T500,10 L500,80 L0,80 Z" fill="currentColor" fillOpacity="0.1"></path>
                    <line stroke="#8c90a1" strokeDasharray="3 3" strokeWidth="1" x1="300" x2="300" y1="0" y2="80"></line>
                    <circle cx="300" cy="20" r="4"></circle>
                    <text x="310" y="22">PEAK FLUX 142.6 W/cm²</text>
                  </svg>
                  <div className="telemetry-footer"><span>Direct-Die Cold Plate Microchannel Spacing: 0.08mm</span><strong>STABLE AT 6.2 GHz ALL-CORE</strong></div>
                </div>
              </div>
            </div>
          </section>

          <section className="pillars-section">
            <div className="pillars-inner">
              <div className="pillars-heading"><div><span>THE FOUR TENETS OF SUPREMACY</span><h2>CORE ENGINEERING PILLARS</h2></div><p>Our hardware is not manufactured to an accounting margin. It is synthesized to meet competitive esports survival criteria.</p></div>
              <div className="pillars-grid">
                <Pillar icon="ac_unit" number="01" title="Cryogenic Precision" text="Liquid metal direct-die contact combined with custom aerospace manifold dissipation channels. Eliminates hot spots under multi-hour tournament loads." left="THERMAL DELTA" right="-18.4°C AVG" color="tertiary" />
                <Pillar icon="speed" number="02" title="Microsecond Telemetry" text="Zero input lag Hall-Effect controllers and sub-millisecond magnetic keyboard switches with 8,000Hz polling rate microcontrollers." left="INPUT DISPATCH" right="0.125 MS SCAN" color="primary" />
                <Pillar icon="verified_user" number="03" title="Direct Allocation" text="Fair transparent pricing model engineered to bypass automated scalper networks using cryptographically verified gamer credentials and telemetry IDs." left="BOT REJECTION" right="100% HARDWARE BOUND" color="tertiary" />
                <Pillar icon="flight_takeoff" number="04" title="3-Yr Zero-Downtime RMA" text="Next-business-day swap program shipped in military-grade Pelican flight cases. If hardware faults during season, you never miss a match." left="SWAP LATENCY" right="< 24H DISPATCH" color="secondary-container" />
              </div>
            </div>
          </section>

          <section className="labs-section about-section" id="labs">
            <div className="labs-heading"><div><span className="material-symbols-outlined">domain</span><span>GLOBAL TESTING DECK</span></div><h2>INSIDE THE NEXUS LABS // FACILITY TOUR &amp; STANDARDS</h2><p>We operate specialized testing nodes across three continents, subjecting silicon, acoustics, and power deliveries to extremes well beyond consumer specifications.</p></div>
            <div className="labs-grid">
              <FacilityCard image={aboutImages.austin} alt="An expansive acoustic anechoic chamber lined with giant dark blue and grey foam sound-absorbing wedges. In the center stands an illuminated open-frame gaming rig on an isolated concrete pedestal with precision measurement microphones positioned around it." location="AUSTIN, TEXAS // NODE 01" metric="NOISE FLOOR: -2.4 dBA" title="Wind Tunnel & Anechoic Chamber" text="Full-scale acoustic mapping isolated down to -2.4 dBA. Every radiator fin and impeller blade profile is aerodynamically tuned to eliminate high-frequency motor coil whine and turbulence buzz." profile="PARAMETRIC PROFILE" value="SUB-21 dBA UNDER MAX LOAD" />
              <FacilityCard image={aboutImages.tokyo} alt="Cleanroom technician using an automated wafer probing station in a Tokyo cleanroom facility. Microscopic silicon dies on a golden silicon wafer are inspected under neon blue microscope lights and laser diagnostic beams." location="TOKYO, JAPAN // NODE 02" metric="BINNING YIELD: 0.8%" title="Silicon Binning Facility" text="Automated wafer-level parametric sorting. We analyze V/F curves across tens of thousands of factory silicon dies, isolating only the top 1% capable of sustained 6.2GHz+ overclocking at low voltages." profile="VOLTAGE LEAKAGE" value="VMIN -110mV OFFSET" />
              <FacilityCard image={aboutImages.frankfurt} alt="Heavy industrial environmental stress chamber with thermal glass door showing intense orange and deep blue LED indicators inside. Liquid nitrogen vapors and condensation swirl around a rugged high-frequency test rack in a Frankfurt lab." location="FRANKFURT, GERMANY // NODE 03" metric="DURATION: 72H TORTURE" title="High-Frequency Stress Chamber" text="Continuous 72-hour torture testing under simulated ambient swings from 0°C to 45°C and 90% humidity. VRM power phases undergo 2,000,000 load transient cycles before release clearance." profile="BURN-IN BENCHMARK" value="ZERO MEMORY ERRORS (0 WHEA)" />
            </div>
          </section>

          <Leadership />
          <Accolades />

          <section className="deployment-section">
            <div className="deployment-cta">
              <div><span>JOIN THE PROTOCOL</span><h2>READY TO DEPLOY AN UNCOMPROMISED RIG?</h2><p>Explore our ready-to-ship liquid-chilled rigs or submit custom telemetry specifications directly to our engineering division in Austin.</p></div>
              <div className="deployment-actions"><a href="#"><span>EXPLORE LIQUID RIGS</span><span className="material-symbols-outlined">bolt</span></a><a href="#"><span>CONSULT ENGINEERING</span><span className="material-symbols-outlined">chat</span></a></div>
            </div>
          </section>
        </div>
      </main>
      <Footer brand="TechZone" />
    </>
  );
}

function PowertrainColumn({ title, old, value }) {
  return <div><span>{title}</span><b>{old}</b><strong>{value}</strong></div>;
}

function Pillar({ icon, number, title, text, left, right, color }) {
  return (
    <div className="pillar-card">
      <div>
        <div className="pillar-card-top"><span className={`pillar-icon ${color}`}><span className="material-symbols-outlined">{icon}</span></span><span className={`pillar-number ${color}`}>{number}</span></div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className={`pillar-metric ${color}`}><span>{left}</span><strong>{right}</strong></div>
    </div>
  );
}

function FacilityCard({ image, alt, location, metric, title, text, profile, value }) {
  return (
    <article className="facility-card">
      <div className="facility-image"><img src={image} alt={alt} /><div></div><span>{location}</span><b>{metric}</b></div>
      <div className="facility-body"><div><h3>{title}</h3><p>{text}</p></div><div><span>{profile}</span><strong>{value}</strong></div></div>
    </article>
  );
}

function Leadership() {
  const members = [
    { name: 'Dr. Viktor Vance', image: aboutImages.vance, alt: 'Charismatic tech founder and aerospace computer hardware architect in his late thirties with dark short hair, standing in a sleek dark electronic engineering laboratory with ambient blue server glows in the background.', callsign: 'CALLSIGN: ARCHON', credential: 'M.I.T. / EX-DARPA', role: 'Founder & Chief System Architect', bio: 'Pioneered high-density microchannel cold-plate architecture for autonomous avionics before directing his obsession to solving esports thermal throttling.', icon: 'memory', detail: '18 Patents Granted in Thermal Physics' },
    { name: 'Elena Rostova', image: aboutImages.rostova, alt: 'Intense female thermal dynamics engineer in her early forties reviewing telemetry on translucent glass screens in an aerospace liquid propulsion laboratory with cyan lights reflecting on her glasses.', callsign: 'CALLSIGN: VORTEX', credential: 'CFD SPECIALIST', role: 'Head of Thermal Dynamics & Fluids', bio: 'Oversees multi-phase computational fluid dynamics simulation, liquid metal integration, and custom synthetic coolant molecular chemistry.', icon: 'device_thermostat', detail: 'Sub-Ambient Refrigeration Specialist' },
    { name: 'Marcus "Cipher" Thorne', image: aboutImages.thorne, alt: 'Competitive esports veteran and technical director in modern streetwear jacket holding a high precision custom mechanical gaming keyboard in a neon tournament arena background.', callsign: 'CALLSIGN: NULL_PTR', credential: '2X MAJOR CHAMPION', role: 'Esports Liaison & Firmware Director', bio: 'Former professional FPS captain turned firmware developer. Responsible for microsecond kernel timing optimization and direct pro-team testing integration.', icon: 'sports_esports', detail: '120+ Tier-1 Esports Pro Roster Network' }
  ];
  return (
    <section className="leadership-section">
      <div className="leadership-inner">
        <div className="leadership-heading"><div><span>ARCHITECTS OF PERFORMANCE</span><h2>EXECUTIVE COMMAND &amp; ENGINEERING LEADERSHIP</h2></div><b>DIRECT REPORT HIERARCHY // NEXUS CORP</b></div>
        <div className="leadership-grid">
          {members.map((member) => (
            <article className="leader-card" key={member.name}>
              <div className="leader-image"><img src={member.image} alt={member.alt} /><span>{member.callsign}</span></div>
              <div className="leader-body"><div><h3>{member.name}</h3><span>{member.credential}</span></div><strong>{member.role}</strong><p>{member.bio}</p></div>
              <div className="leader-detail"><span className="material-symbols-outlined">{member.icon}</span><span>{member.detail}</span></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Accolades() {
  const badges = [
    ['military_tech', 'tertiary', 'VCT MASTERS', 'Official Rig Supplier'],
    ['emoji_events', 'primary', 'IEM COLOGNE', 'Main Stage Hardware'],
    ['workspace_premium', 'tertiary', 'ISO 9001', 'Cleanroom Certified'],
    ['speed', 'secondary-container', 'HWBOT RECORD', '6.45GHz World #1'],
    ['shield', 'tertiary', 'ESD CLASS 0', 'Zero Discharge Defect'],
    ['bolt', 'primary', 'TIER-1 LEAGUE', '0 Stutter Incident']
  ];
  return (
    <section className="accolades-section about-section">
      <div className="accolades-panel">
        <div className="accolades-heading"><div><span>FIELD VALIDATION &amp; COMPLIANCE</span><h2>ACCOLADES &amp; TOURNAMENT ENDORSEMENTS</h2></div><div><span className="material-symbols-outlined">verified</span><span>AUDITED FOR COMPETITIVE INTEGRITY 2024-2025</span></div></div>
        <div className="badge-grid">
          {badges.map(([icon, color, title, subtitle]) => <div className="accolade-badge" key={title}><span className={`material-symbols-outlined ${color}`}>{icon}</span><strong>{title}</strong><small>{subtitle}</small></div>)}
        </div>
        <div className="cleanroom-banner">
          <div><div><span className="material-symbols-outlined">policy</span></div><div><h4>The Nexus Cleanroom Standard (NCS-2025)</h4><p>Every assembled unit undergoes particle count inspection (&lt;100 particles/ft³ at 0.5µm) before airtight nitrogen purging and crate sealing.</p></div></div>
          <a href="#"><span>AUDIT DOCUMENTATION</span><span className="material-symbols-outlined">file_download</span></a>
        </div>
      </div>
    </section>
  );
}

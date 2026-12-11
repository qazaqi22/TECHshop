const rows = [
  ['Pixel Switching (GtG)', '0.03ms (True Sub-millisecond)', '0.5ms - 1.0ms (Overdriven)', '1.0ms - 2.0ms (Liquid Crystal)', 'speed'],
  ['Static Contrast Ratio', '1,500,000 : 1 (Per-Pixel True Black)', '1,000 : 1 - 1,200 : 1', '1,000,000 : 1 (Zone Dependent)', 'contrast'],
  ['Sustained 100% Window Nits', '250 - 275 Nits (ABL Controlled)', '400 - 500 Nits', '1,000 - 1,400 Nits (Unrestricted)', 'wb_sunny'],
  ['Motion Clarity / MPRT', 'Instantaneous Sample & Hold Peak', 'Backlight Strobing (DyAc / ELMB)', 'Minor Dimming Transit Blur', 'blur_on'],
  ['Color Gamut Volume', '99.3% DCI-P3 / 80% Rec.2020', '95% DCI-P3 / 99% sRGB', '95% DCI-P3 (High Saturation)', 'palette'],
  ['Thermal & Burn-In Longevity', 'Graphene Cooled + Pixel Clean Cycles', 'Zero Image Retention Risk', 'Immune to Static Burn-in', 'shield'],
  ['Best Used For', 'Cinematic Immersion, Competitive Shooters, Zero Smear', 'High-FPS Esports Arenas, Long Static HUD Sessions', 'Blinding HDR Sunlight Sims, Flight Sim Cockpits', 'verified']
];

export default function ArchitectureTable() {
  return (
    <section className="architecture-section">
      <div className="architecture-heading">
        <div>
          <div className="architecture-kicker"><span className="material-symbols-outlined">science</span><span>Hardware Architecture Lab</span></div>
          <h2>Panel Architecture Breakdown: QD-OLED vs Fast IPS vs Mini-LED</h2>
        </div>
        <p>A definitive engineering assessment of luminous efficiency, pixel switching latency, contrast ratios, and motion persistence across contemporary panel technologies.</p>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr><th>Metric / Architecture</th><th className="tertiary-head">QD-OLED (Quantum Dot)</th><th className="secondary-head">Fast IPS / Super Speed</th><th className="primary-head">Mini-LED Quantum Matrix</th></tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row[0]} className={index % 2 === 0 ? 'row-low' : 'row-normal'}>
                <td className="metric-cell"><span className="material-symbols-outlined">{row[4]}</span>{row[0]}</td>
                <td className={index === 0 || index === 1 || index === 3 || index === 4 ? 'cell-tertiary' : ''}>{row[1]}</td>
                <td>{row[2]}</td>
                <td className={index === 1 || index === 4 || index === 5 ? 'cell-secondary-or-tertiary' : ''}>{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="verdict-grid">
        <Verdict dot="tertiary-dot" title="The QD-OLED Verdict" text="Zero phosphor lag and self-emissive organic subpixels make QD-OLED unmatched for tracking high-speed targets without trailing ghost shadows." />
        <Verdict dot="secondary-dot" title="The Fast IPS Verdict" text="Still dominant for endurance multi-hour tournament practice where static radar maps, inventory grids, and maximal 540Hz strobe cycles dominate." />
        <Verdict dot="primary-dot" title="The Mini-LED Verdict" text="Unbeatable for cockpit simulation setups, daylight gaming rigs, and eye-searing highlight peaks exceeding 1,000 real-world nits without dimming down." />
      </div>
    </section>
  );
}

function Verdict({ dot, title, text }) {
  return <div className="verdict-card"><div><span className={dot}></span><strong>{title}</strong></div><p>{text}</p></div>;
}

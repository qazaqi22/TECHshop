import { useState } from 'react';

export default function FilterSidebar() {
  const [selected, setSelected] = useState([]);
  const refreshRates = ['540Hz', '360Hz', '240Hz', '144Hz'];
  const counts = ['1', '2', '3', '8'];

  const toggleRate = (rate) => {
    setSelected((current) => current.includes(rate) ? current.filter((item) => item !== rate) : [...current, rate]);
  };

  return (
    <aside className="filter-sidebar">
      <div className="filter-heading">
        <div><span className="material-symbols-outlined">tune</span><span>Telemetry Filters</span></div>
        <button onClick={() => setSelected([])}>Reset All</button>
      </div>
      <div className="filter-group">
        <div className="filter-title-row"><span>Refresh Rate</span><span className="selected-label">Selected: All</span></div>
        <div className="refresh-grid">
          {refreshRates.map((rate, index) => (
            <button key={rate} className={selected.includes(rate) ? 'refresh-pill selected' : 'refresh-pill'} onClick={() => toggleRate(rate)}>
              <span>{rate}</span><span className={index === 0 ? 'count-tertiary-text' : ''}>{counts[index]}</span>
            </button>
          ))}
        </div>
      </div>
      <FilterGroup title="Panel Technology">
        <FilterLabel text="QD-OLED (Quantum Dot)" count="3" />
        <FilterLabel text="WOLED (Micro Lens)" count="1" />
        <FilterLabel text="Fast IPS / Super Speed" count="4" />
        <FilterLabel text="Mini-LED Quantum Matrix" count="1" />
      </FilterGroup>
      <FilterGroup title="Size & Geometry">
        <SizeRow text={'27" Flat (Esports Standard)'} ratio="16:9" />
        <SizeRow text={'32" 4K Flat UHD'} ratio="16:9" />
        <SizeRow text={'34" Ultrawide Curved (800R)'} ratio="21:9" />
        <SizeRow text={'49" & 57" Super Ultrawide (1000R)'} ratio="32:9" />
      </FilterGroup>
      <FilterGroup title="Response Latency (GtG)">
        <div className="latency-row">
          <span className="latency-active">0.03ms</span><span>0.5ms</span><span>1.0ms</span>
        </div>
      </FilterGroup>
      <FilterGroup title="HDR Calibration">
        <div className="hdr-tags"><span>DisplayHDR 400 True Black</span><span>DisplayHDR 1000</span><span>HDR 2000 Quantum</span></div>
      </FilterGroup>
      <FilterGroup title="Sync Technology">
        <div className="sync-row">
          <span><i className="sync-dot secondary"></i>G-SYNC Compatible</span>
          <span><i className="sync-dot tertiary"></i>FreeSync Premium Pro</span>
        </div>
      </FilterGroup>
    </aside>
  );
}

function FilterGroup({ title, children }) {
  return <div className="filter-group"><span className="filter-title">{title}</span>{children}</div>;
}

function FilterLabel({ text, count }) {
  return <label className="filter-label"><span>{text}</span><span className="filter-count">{count}</span></label>;
}

function SizeRow({ text, ratio }) {
  return <div className="size-row"><span>{text}</span><strong>{ratio}</strong></div>;
}

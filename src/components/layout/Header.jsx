import { useState } from 'react';

const navItems = ['Home', 'Laptops', 'Desktops', 'Monitors', 'Keyboards', 'Audio', 'Consoles', 'Offers', 'Brands', 'About Us'];

export default function Header({ brand = 'NexusGear', activeItem = 'Monitors' }) {
  const [search, setSearch] = useState('');

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-top">
          <a className="brand" href="#">
            <span className="brand-icon material-symbols-outlined">sports_esports</span>
            <span className="brand-name">{brand === 'TechZone' ? <>Tech<span>Zone</span></> : <>Nexus<span>Gear</span></>}</span>
          </a>
          <div className="search-wrap">
            <div className="search-box">
              <span className="material-symbols-outlined search-icon">search</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search ultra-gear, RTX GPUs, mechanical switches, OLED rigs..." />
              <kbd>Ctrl+K</kbd>
            </div>
          </div>
          <div className="header-actions">
            <div className="locale"><span className="material-symbols-outlined">language</span><span>US / USD $</span></div>
            <a className="icon-action" aria-label="Wishlist" href="#">
              <span className="material-symbols-outlined">favorite</span><span className="count count-primary">3</span>
            </a>
            <a className="icon-action" aria-label="Shopping Cart" href="#">
              <span className="material-symbols-outlined">shopping_bag</span><span className="count count-tertiary">2</span>
            </a>
            <div className="profile"><span className="material-symbols-outlined">person</span></div>
          </div>
        </div>
        <div className="nav-row">
          <nav className="main-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item} className={item === activeItem ? 'nav-item active' : 'nav-item'} aria-current={item === activeItem ? 'page' : undefined} href={item === 'Monitors' ? '/' : item === 'About Us' ? '/about-us' : item === 'Brands' ? '/brands' : '#'}>{item}</a>
            ))}
          </nav>
          <div className="live-status"><span></span>Live Dispatch: Online</div>
        </div>
      </div>
    </header>
  );
}

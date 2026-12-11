export default function Footer({ brand = 'NexusGear' }) {
  const productLinks = ['Pro Laptops', 'Liquid Rigs', 'OLED Displays', 'Hall-Effect Switches', 'Spatial Headsets', 'Custom Mod Consoles'];
  const supportLinks = ['Customer Support', 'OEM Warranty Claim', 'Order Telemetry', 'Firmware & Drivers', 'Replacement Policy'];
  const communityLinks = ['Nexus Esports Circuit', 'Overclock Hall of Fame', 'LAN Tournaments', 'Creator Program', 'Hardware Affiliates'];

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="brand-icon material-symbols-outlined">sports_esports</span>
              <span className="brand-name">{brand === 'TechZone' ? <>Tech<span>Zone</span></> : <>Nexus<span>Gear</span></>}</span>
            </div>
            <p>Engineering the pinnacle of competitive esports hardware, extreme overclocking systems, and immersive audiovisual gear for enthusiasts globally.</p>
            <div className="newsletter">
              <span>Nexus Telemetry Dispatch</span>
              <div><input type="email" placeholder="Enter operative callsign or email..." /><button>Join</button></div>
            </div>
          </div>
          <FooterColumn title="Products" links={productLinks} />
          <FooterColumn title="Support & RMA" links={supportLinks} />
          <FooterColumn title="Community" links={communityLinks} />
        </div>
        <div className="footer-bottom">
          <div className="copyright">
            <span className="encrypted"><span className="material-symbols-outlined">verified_user</span>256-Bit Hardware Encrypted Checkout</span>
            <span>•</span>
            <span>© 2025 {brand === 'TechZone' ? 'TechZone Pro Gaming Technologies Inc.' : 'NexusGear Pro Gaming Technologies Inc.'} All rights reserved.</span>
          </div>
          <div className="payment-methods">
            <span><span className="material-symbols-outlined">credit_card</span>VISA</span>
            <span><span className="material-symbols-outlined">account_balance</span>MASTERCARD</span>
            <span><span className="material-symbols-outlined">shield</span>APPLE PAY</span>
            <span><span className="material-symbols-outlined">qr_code_2</span>CRYPTO CRYPT</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div className="footer-column">
      <h3>{title}</h3>
      <ul>{links.map((link) => <li key={link}><a href={link === 'OLED Displays' ? '/' : link === 'Hardware Affiliates' ? '/brands' : link === 'Nexus Esports Circuit' ? '/about-us' : '#'}>{link}</a></li>)}</ul>
    </div>
  );
}

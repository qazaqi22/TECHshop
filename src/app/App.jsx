import MonitorsPage from '../pages/MonitorsPage';
import AboutPage from '../pages/AboutPage';
import PartnersPage from '../pages/PartnersPage';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    const titles = {
      '/': 'NexusGear - Monitors',
      '/about-us': 'TechZone - About Us',
      '/brands': 'TechZone - Partners'
    };
    document.title = titles[window.location.pathname] || titles['/'];
  }, []);

  if (window.location.pathname === '/brands') {
    return <PartnersPage />;
  }
  if (window.location.pathname === '/about-us') {
    return <AboutPage />;
  }
  return <MonitorsPage />;
}

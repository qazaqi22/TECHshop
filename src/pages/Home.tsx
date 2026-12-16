
import "../styles/Home.css";
import { Link } from "react-router-dom";
import { assetUrl } from "../data/assets";

const categories = [
  {
    icon: "🖥️",
    title: "SUPERCHARGED DESKTOPS",
    description: "Powerful gaming desktops built for extreme performance.",
    models: "DESKTOP SYSTEMS",
    image:
      assetUrl("/images/stock/unsplash-1587202372775-e229f172b9d7.webp"),
    link: "/category/desktops",
  },
  {
    icon: "💻",
    title: "PRO ESPORTS LAPTOPS",
    description: "Powerful laptops for gaming, work and creativity.",
    models: "GAMING LAPTOPS",
    image:
      assetUrl("/images/stock/unsplash-1496181133206-80ce9b88a853.webp"),
    link: "/category/laptops",
  },
  {
    icon: "🎮",
    title: "GAMES",
    description: "Discover games and explore new gaming experiences.",
    models: "EXPLORE GAMES",
    image:
      assetUrl("/images/stock/unsplash-1542751371-adc38448a05e.webp"),
    link: "/games",
  },
  {
    icon: "🖥️",
    title: "QD-OLED MONITORS",
    description: "Immersive displays with incredible refresh rates.",
    models: "GAMING DISPLAYS",
    image:
      assetUrl("/images/stock/unsplash-1527443224154-c4a3942d3acf.webp"),
    link: "/category/monitors",
  },
  {
    icon: "🎧",
    title: "SPATIAL CUSTOM AUDIO",
    description: "Premium headsets and audio for competitive gaming.",
    models: "AUDIO GEAR",
    image:
      assetUrl("/images/stock/unsplash-1505740420928-5e560c06d30e.webp"),
    link: "/category/audio",
  },
  {
    icon: "⌨️",
    title: "GAMING ACCESSORIES",
    description: "Keyboards, mice and accessories for every gamer.",
    models: "GAMING GEAR",
    image:
      assetUrl("/images/stock/unsplash-1595225476474-87563907a212.webp"),
    link: "/category/gaming-accessories",
  },
];

export default function Home() {
  return (
    <main className="container page-main home-landing">
      <section className="home-intro">
        <p className="eyebrow">LEVEL 99 / BUILT FOR GAMING</p>

        <h1>
          NEXT-GEN
          <span> GAMING EXPERIENCE</span>
        </h1>

        <p>
          Discover powerful gaming desktops, professional laptops,
          immersive games and premium gaming accessories.
          Everything you need in one place.
        </p>

        <div className="home-buttons">
          <a href="#categories">EXPLORE HARDWARE ↗</a>
          <Link to="/games">EXPLORE GAMES</Link>
        </div>
      </section>

      <section className="home-stats">
        <div>
          <strong>GAMING</strong>
          <span>HARDWARE</span>
        </div>
        <div>
          <strong>POWERFUL</strong>
          <span>PERFORMANCE</span>
        </div>
        <div>
          <strong>PREMIUM</strong>
          <span>ACCESSORIES</span>
        </div>
        <div>
          <strong>ENDLESS</strong>
          <span>EXPERIENCES</span>
        </div>
      </section>

      <section id="categories" className="home-category-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SECTOR CLASSIFICATION</p>
            <h2>EXPLORE OUR STORE</h2>
            <p>Find everything you need for your gaming setup.</p>
          </div>
        </div>

        <div className="home-categories">
          {categories.map((category) => (
            <article className="home-category" key={category.title}>
              <img src={category.image} alt={category.title} />

              <div className="category-info">
                <span className="category-icon">{category.icon}</span>
                <p className="category-models">{category.models}</p>
                <h2>{category.title}</h2>
                <p>{category.description}</p>

                <Link to={category.link}>
                  EXPLORE NOW →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-promo">
        <div>
          <p className="eyebrow">YOUR ULTIMATE GAMING DESTINATION</p>
          <h2>
            BUILD YOUR
            <span> PERFECT SETUP.</span>
          </h2>
          <p>
            From powerful PCs to professional gaming accessories,
            find the right equipment for your next level.
          </p>
          <Link to="/category/desktops" className="hero-btn">EXPLORE DESKTOPS →</Link>
   
        </div>
      </section>
    </main>
  );
}

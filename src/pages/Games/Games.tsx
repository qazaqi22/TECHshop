import { useState } from "react";
import { Link } from "react-router-dom";
import "./Games.css";
import "../../styles/LaptopCard.css";
import { useStore } from "../../context/StoreContext";

interface GameSpecs {
  platform: string;
  genre: string;
  edition: string;
  developer: string;
  storage: string;
  performance: string;
}

export interface Game {
  id: number;
  name: string;
  genre: string;
  platform: string;
  price: string;
  rating: string;
  description: string;
  highlight: string;
  image: string;
  specs: GameSpecs;
}

export const games: Game[] = [
  {
    id: 1001,
    name: "EA SPORTS FC 26",
    genre: "Sports",
    platform: "PC",
    price: "$69.99",
    rating: "4.8 / 5.0",
    description: "Experience the next level of football.",
    highlight: "HyperMotion V • Up to 120+ FPS",
    image:
      "https://www.metacritic.com/a/img/resize/e208f852bd1fabfd00e5f08a1c4b0e1d72c5774a/catalog/provider/7/2/7-1758293633.jpg?auto=webp&fit=crop&height=675&width=1200",
    specs: {
      platform: "PC (Windows)",
      genre: "Sports / Football",
      edition: "Standard Edition",
      developer: "EA Sports",
      storage: "100 GB SSD",
      performance: "Up to 120+ FPS (Hardware dependent)",
    },
  },
  {
    id: 1002,
    name: "Grand Theft Auto V",
    genre: "Action",
    platform: "PC",
    price: "$29.99",
    rating: "4.9 / 5.0",
    description: "Explore a massive open-world adventure.",
    highlight: "4K Resolution • High FPS Support",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
    specs: {
      platform: "PC (Windows)",
      genre: "Action / Open World",
      edition: "Premium Edition",
      developer: "Rockstar Games",
      storage: "110 GB SSD",
      performance: "High FPS / 4K Support",
    },
  },
  {
    id: 1004,
    name: "Cyberpunk 2077",
    genre: "RPG",
    platform: "PC",
    price: "$49.99",
    rating: "4.7 / 5.0",
    description: "Discover a futuristic open-world experience.",
    highlight: "DLSS & Ray Tracing Supported",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    specs: {
      platform: "PC (Windows)",
      genre: "RPG / Open World",
      edition: "Base Edition",
      developer: "CD PROJEKT RED",
      storage: "70 GB SSD",
      performance: "DLSS / Ray Tracing Supported",
    },
  },
  {
    id: 1005,
    name: "Red Dead Redemption 2",
    genre: "Adventure",
    platform: "PC",
    price: "$39.99",
    rating: "4.9 / 5.0",
    description: "Experience an unforgettable western story.",
    highlight: "4K & HDR • High FPS Support",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
    specs: {
      platform: "PC (Windows)",
      genre: "Adventure / Open World",
      edition: "Standard Edition",
      developer: "Rockstar Games",
      storage: "150 GB SSD",
      performance: "4K / High FPS Supported",
    },
  },
  {
    id: 1006,
    name: "God of War",
    genre: "Action",
    platform: "PC",
    price: "$49.99",
    rating: "4.9 / 5.0",
    description: "Join Kratos on an epic journey.",
    highlight: "Unlocked Framerate • NVIDIA DLSS",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg",
    specs: {
      platform: "PC (Windows)",
      genre: "Action / Adventure",
      edition: "Standard Edition",
      developer: "Santa Monica Studio",
      storage: "70 GB SSD",
      performance: "Unlocked Framerate / DLSS",
    },
  },
  {
    id: 1007,
    name: "Elden Ring",
    genre: "Adventure",
    platform: "PC",
    price: "$59.99",
    rating: "4.9 / 5.0",
    description: "Explore a mysterious fantasy world.",
    highlight: "Up to 60 FPS • 4K Resolution",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    specs: {
      platform: "PC (Windows)",
      genre: "Action RPG / Fantasy",
      edition: "Standard Edition",
      developer: "FromSoftware",
      storage: "60 GB SSD",
      performance: "Up to 60 FPS / 4K Support",
    },
  },
];

export default function Games() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const { toggleWishlist, isWishlisted, addToCart } = useStore();

  const handleSelectGame = (game: Game | null) => {
    setSelectedGame(game);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddToCart = (game: Game) => {
    const numericPrice = Number(game.price.replace(/[^0-9.]/g, "")) || 0;
    addToCart({
      id: game.id,
      name: game.name,
      price: numericPrice,
      image: game.image,
      brand: game.specs.developer,
      category: game.genre,
    } as unknown as Parameters<typeof addToCart>[0]);
  };

  if (selectedGame) {
    const highlights: [string, string][] = [
      ["PLATFORM", selectedGame.specs.platform],
      ["GENRE", selectedGame.specs.genre],
      ["EDITION", selectedGame.specs.edition],
      ["STORAGE", selectedGame.specs.storage],
    ];

    const fullSpecs: [string, string][] = [
      ["Platform", selectedGame.specs.platform],
      ["Genre", selectedGame.specs.genre],
      ["Edition", selectedGame.specs.edition],
      ["Developer", selectedGame.specs.developer],
      ["Storage", selectedGame.specs.storage],
      ["Performance note", selectedGame.specs.performance],
    ];

    const relatedByGenre = games.filter(
      (item) => item.id !== selectedGame.id && item.genre === selectedGame.genre
    );
    const otherGames = games.filter(
      (item) => item.id !== selectedGame.id && item.genre !== selectedGame.genre
    );
    const suggestions = [...relatedByGenre, ...otherGames].slice(0, 3);

    const saved = isWishlisted(selectedGame.id);
    const [scorePart, maxPart] = selectedGame.rating.split("/");

    return (
      <main className="container detail-page games-detail-view">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <button
            type="button"
            className="breadcrumb-link-btn"
            onClick={() => handleSelectGame(null)}
          >
            Games
          </button>
          <span>/</span>
          <strong>{selectedGame.name}</strong>
        </nav>

        <section className="detail-layout">
          <div className="detail-visual">
            <div className="detail-image">
              <img src={selectedGame.image} alt={selectedGame.name} />
            </div>
            <span className="detail-image-caption">
              TECHZONE • GAME SHOWCASE
            </span>
          </div>

          <div className="detail-copy">
            <p className="eyebrow">{selectedGame.specs.developer.toUpperCase()}</p>
            <span className="detail-category">{selectedGame.genre}</span>
            <h1>{selectedGame.name}</h1>

            <div className="detail-rating">
              <span>★</span> {scorePart.trim()}{" "}
              {maxPart && <span className="rating-out-of">/ {maxPart.trim()}</span>}
            </div>

            <p className="detail-description">{selectedGame.description}</p>

            <div className="detail-highlight-grid">
              {highlights.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <div className="detail-purchase">
              <div>
                <span className="price-label">OUR PRICE</span>
                <div className="detail-price">{selectedGame.price}</div>
                <p className="stock-status">
                  <i /> In stock · Digital Key
                </p>
              </div>

              <div className="detail-actions">
                <button
                  type="button"
                  className="button"
                  onClick={() => handleAddToCart(selectedGame)}
                >
                  Add to cart
                </button>
                <button
                  type="button"
                  className={`button button-outline ${saved ? "is-saved" : ""}`}
                  onClick={() => toggleWishlist(selectedGame.id)}
                >
                  {saved ? "♥ Saved to wishlist" : "♡ Add to wishlist"}
                </button>
              </div>
            </div>

            <p className="detail-note">
              Instant digital delivery · Game information shown above
            </p>
          </div>
        </section>

        <section className="specification-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TECHNICAL DATA</p>
              <h2>FULL SPECIFICATIONS</h2>
            </div>
            <span>{selectedGame.name}</span>
          </div>

          <div className="spec-table">
            {fullSpecs.map(([label, value]) => (
              <div className="spec-row" key={label}>
                <strong>{label}</strong>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="related-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2>YOU MAY ALSO LIKE</h2>
            </div>
            <button
              type="button"
              className="related-all-btn"
              onClick={() => handleSelectGame(null)}
            >
              View all games ↗
            </button>
          </div>

          <div className="related-grid">
            {suggestions.map((item) => (
              <article className="related-card" key={item.id}>
                <button
                  type="button"
                  className="related-image related-image-btn"
                  onClick={() => handleSelectGame(item)}
                >
                  <img src={item.image} alt={item.name} />
                </button>

                <div className="related-info">
                  <p className="eyebrow">{item.specs.developer}</p>
                  <button
                    type="button"
                    className="related-name related-name-btn"
                    onClick={() => handleSelectGame(item)}
                  >
                    {item.name}
                  </button>

                  <div className="related-bottom">
                    <strong>{item.price}</strong>
                    <button
                      type="button"
                      className="related-link-btn"
                      onClick={() => handleSelectGame(item)}
                    >
                      View details →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="games-page">
      <div className="games-container">
        <section className="games-hero">
          <p className="games-eyebrow">TECHZONE GAMING STORE</p>
          <h1>
            Explore Our <span>Games</span>
          </h1>
          <p>
            Discover amazing games, exciting adventures, and unforgettable
            gaming experiences.
          </p>
        </section>

        <div className="games-heading">
          <h2>Featured Games</h2>
          <Link to="/">Back to Home →</Link>
        </div>

        <div className="product-grid">
          {games.map((game) => (
            <article className="product-card" key={game.id}>
              <div className="product-image-wrap">
                <button
                  type="button"
                  className="game-image-button"
                  onClick={() => handleSelectGame(game)}
                >
                  <img src={game.image} alt={game.name} loading="lazy" />
                </button>

                <span className="product-badge">PC GAME</span>

                <button
                  type="button"
                  className={`heart-button ${
                    isWishlisted(game.id) ? "active" : ""
                  }`}
                  onClick={() => toggleWishlist(game.id)}
                  aria-label="Toggle wishlist"
                >
                  {isWishlisted(game.id) ? "♥" : "♡"}
                </button>
              </div>

              <div className="product-info">
                <p className="eyebrow">TECHZONE GAMES</p>

                <button
                  type="button"
                  className="product-name game-name-button"
                  onClick={() => handleSelectGame(game)}
                >
                  {game.name}
                </button>

                <div className="rating">★ {game.rating}</div>

                <div className="spec-mini">
                  <span>• {game.genre}</span>
                  <span>• {game.platform}</span>
                  <span>• {game.specs.storage}</span>
                  <span>• {game.specs.edition}</span>
                </div>

                <div className="benchmark">{game.highlight}</div>

                <p className="muted small">Developer: {game.specs.developer}</p>
                <p className="muted small">{game.description}</p>

                <div className="product-bottom">
                  <strong>{game.price}</strong>
                  <button
                    type="button"
                    className="game-details-link"
                    onClick={() => handleSelectGame(game)}
                  >
                    View full specifications →
                  </button>
                </div>

                <button
                  type="button"
                  className="button add-button"
                  onClick={() => handleAddToCart(game)}
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
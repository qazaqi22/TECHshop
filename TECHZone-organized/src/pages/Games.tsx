
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Games.css";
import "../styles/LaptopCard.css";
import { useStore } from "../context/StoreContext";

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

  const handleAddToCart = (game: Game) => {
    const numericPrice = Number(game.price.replace(/[^0-9.]/g, "")) || 0;
    const numericRating = Number(game.rating.split("/")[0]) || 4.8;

    addToCart({
      id: game.id,
      name: game.name,
      brand: game.specs.developer,
      category: game.genre,
      price: numericPrice,
      rating: numericRating,
      image: game.image,
      description: game.description,
      processor: game.specs.platform,
      graphics: game.specs.performance,
      ram: game.specs.edition,
      storage: game.specs.storage,
      display: game.platform,
      cooling: game.specs.genre,
      weight: "Digital",
      benchmark: game.highlight,
    } as Parameters<typeof addToCart>[0]);
  };

  const relatedGames = selectedGame
    ? games.filter((item) => item.id !== selectedGame.id).slice(0, 3)
    : [];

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

        {selectedGame ? (
          <section className="game-details-view">
            <div className="games-heading">
              <h2>Game Details</h2>

              <button
                type="button"
                className="game-back-btn"
                onClick={() => setSelectedGame(null)}
              >
                ← Back to All Games
              </button>
            </div>

            <div className="game-showcase">
              <div className="game-showcase-media">
                <img src={selectedGame.image} alt={selectedGame.name} />

                <span className="game-showcase-caption">
                  TECHZONE • GAME SHOWCASE
                </span>
              </div>

              <div className="game-showcase-info">
                <p className="game-showcase-eyebrow">
                  {selectedGame.genre.toUpperCase()} • {selectedGame.platform}
                </p>

                <h2 className="game-showcase-title">
                  {selectedGame.name}
                </h2>

                <p className="game-showcase-rating">
                  ★ {selectedGame.rating}
                </p>

                <p className="game-showcase-desc">
                  {selectedGame.description}
                </p>

                <div className="game-quick-specs">
                  <div className="game-spec-box">
                    <span>PLATFORM</span>
                    <strong>{selectedGame.specs.platform}</strong>
                  </div>

                  <div className="game-spec-box">
                    <span>GENRE</span>
                    <strong>{selectedGame.specs.genre}</strong>
                  </div>

                  <div className="game-spec-box">
                    <span>EDITION</span>
                    <strong>{selectedGame.specs.edition}</strong>
                  </div>

                  <div className="game-spec-box">
                    <span>STORAGE</span>
                    <strong>{selectedGame.specs.storage}</strong>
                  </div>
                </div>

                <div className="game-showcase-price-row">
                  <div>
                    <small>OUR PRICE</small>

                    <div className="game-showcase-price">
                      {selectedGame.price}
                    </div>

                    <span className="game-stock-note">
                      • Available Digital Key
                    </span>
                  </div>

                  <div className="game-showcase-actions">
                    <button
                      type="button"
                      className="game-btn-primary"
                      onClick={() => handleAddToCart(selectedGame)}
                    >
                      Add to cart
                    </button>

                    <button
                      type="button"
                      className="game-btn-secondary"
                      onClick={() => toggleWishlist(selectedGame.id)}
                    >
                      {isWishlisted(selectedGame.id)
                        ? "In Wishlist ✓"
                        : "+ Add to Wishlist"}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="game-full-specs">
              <p className="game-showcase-eyebrow">TECHNICAL DATA</p>
              <h3>FULL SPECIFICATIONS</h3>

              <div className="game-specs-table">
                <div className="game-specs-row">
                  <span>Platform</span>
                  <strong>{selectedGame.specs.platform}</strong>
                </div>

                <div className="game-specs-row">
                  <span>Genre</span>
                  <strong>{selectedGame.specs.genre}</strong>
                </div>

                <div className="game-specs-row">
                  <span>Edition</span>
                  <strong>{selectedGame.specs.edition}</strong>
                </div>

                <div className="game-specs-row">
                  <span>Developer</span>
                  <strong>{selectedGame.specs.developer}</strong>
                </div>

                <div className="game-specs-row">
                  <span>Storage</span>
                  <strong>{selectedGame.specs.storage}</strong>
                </div>

                <div className="game-specs-row">
                  <span>Performance note</span>
                  <strong>{selectedGame.specs.performance}</strong>
                </div>
              </div>
            </div>

            <div className="game-related-section">
              <p className="game-showcase-eyebrow">KEEP EXPLORING</p>
              <h3>YOU MAY ALSO LIKE</h3>

              <div className="product-grid">
                {relatedGames.map((game) => (
                  <article className="product-card" key={game.id}>
                    <div className="product-image-wrap">
                      <img src={game.image} alt={game.name} />
                    </div>

                    <div className="product-info">
                      <p className="eyebrow">{game.genre}</p>

                      <button
                        type="button"
                        className="game-title-clean"
                        onClick={() => setSelectedGame(game)}
                      >
                        {game.name}
                      </button>

                      <div className="rating">★ {game.rating}</div>

                      <div className="product-bottom">
                        <strong>{game.price}</strong>

                        <button
                          type="button"
                          className="game-specs-clean"
                          onClick={() => setSelectedGame(game)}
                        >
                          View full specifications →
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <>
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
                      onClick={() => setSelectedGame(game)}
                    >
                      <img
                        src={game.image}
                        alt={game.name}
                        loading="lazy"
                      />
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
                      className="game-title-clean"
                      onClick={() => setSelectedGame(game)}
                    >
                      {game.name}
                    </button>

                    <div className="rating">★ {game.rating}</div>

                    <div className="spec-mini">
                      <span>• {game.genre}</span>
                      <span>• {game.platform}</span>
                    </div>

                    <div className="benchmark">{game.highlight}</div>

                    <div className="game-card-meta">
                      <p>Developer: {game.specs.developer}</p>
                      <p>Storage: {game.specs.storage}</p>
                    </div>

                    <div className="game-card-footer">
                      <strong className="game-card-price">
                        {game.price}
                      </strong>

                      <button
                        type="button"
                        className="game-specs-clean"
                        onClick={() => setSelectedGame(game)}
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
          </>
        )}
      </div>
    </main>
  );
}

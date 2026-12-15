import { useRef, useState } from "react";
import "../../styles/Cart.css";
import { Link } from "react-router-dom";
import LaptopCard from "../../components/LaptopCard";
import { useStore } from "../../context/StoreContext";
import { allProducts } from "../../data/catalog";
import { games, type Game } from "../Games/Games";

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useStore();
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const detailsRef = useRef<HTMLElement | null>(null);

  const savedHardware = allProducts.filter((l) => wishlist.includes(l.id));
  const savedGames: Game[] = games.filter((g) => wishlist.includes(g.id));
  const isEmpty = savedHardware.length === 0 && savedGames.length === 0;

  const handleOpenGameDetails = (game: Game) => {
    setSelectedGame(game);
    setTimeout(() => {
      detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <main className="container standard-page">
      <h1>WISHLIST</h1>

      {isEmpty ? (
        <div className="wishlist-empty">
          <p>Your wishlist is empty</p>
          <p>Add products or games using the heart icon on any card.</p>
          <Link to="/games" className="button">
            Explore games
          </Link>
        </div>
      ) : (
        <>
          {savedHardware.length > 0 && (
            <section className="wishlist-section">
              <p className="eyebrow">SAVED HARDWARE</p>
              <h2>HARDWARE</h2>
              <div className="product-grid">
                {savedHardware.map((l) => (
                  <LaptopCard key={l.id} laptop={l} />
                ))}
              </div>
            </section>
          )}

          {savedGames.length > 0 && (
            <section
              className="wishlist-games-section"
              style={{ marginTop: "3rem", display: "block", clear: "both" }}
            >
              <p className="eyebrow">SAVED GAMES</p>
              <h2>GAMES</h2>

              {selectedGame && (
                <section
                  ref={detailsRef}
                  className="product-card"
                  style={{
                    marginBottom: "2rem",
                    padding: "1.5rem",
                    borderRadius: "12px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "1rem",
                      marginBottom: "1.25rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <div>
                      <p className="eyebrow" style={{ margin: 0 }}>
                        TECHZONE • GAME SHOWCASE
                      </p>
                      <h2 style={{ margin: "0.2rem 0 0 0" }}>Game Details</h2>
                    </div>

                    <button
                      type="button"
                      className="button"
                      onClick={() => setSelectedGame(null)}
                    >
                      ← Back to Wishlist
                    </button>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                      gap: "1.75rem",
                      alignItems: "start",
                    }}
                  >
                    <div>
                      <img
                        src={selectedGame.image}
                        alt={selectedGame.name}
                        style={{
                          width: "100%",
                          maxHeight: "340px",
                          objectFit: "cover",
                          borderRadius: "10px",
                          display: "block",
                        }}
                      />
                    </div>

                    <div>
                      <p
                        className="eyebrow"
                        style={{ margin: "0 0 0.35rem 0", color: "#38bdf8" }}
                      >
                        {selectedGame.genre} • {selectedGame.platform}
                      </p>

                      <h2 style={{ margin: "0 0 0.35rem 0", fontSize: "1.75rem" }}>
                        {selectedGame.name}
                      </h2>

                      {selectedGame.rating && (
                        <p
                          style={{
                            margin: "0 0 0.85rem 0",
                            fontWeight: 700,
                            color: "#38bdf8",
                          }}
                        >
                          ★ {selectedGame.rating}
                        </p>
                      )}

                      {selectedGame.description && (
                        <p style={{ margin: "0 0 1.25rem 0", lineHeight: 1.55 }}>
                          {selectedGame.description}
                        </p>
                      )}

                      {selectedGame.specs && (
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "0.75rem",
                            marginBottom: "1.25rem",
                          }}
                        >
                          <div
                            style={{
                              padding: "0.75rem 0.9rem",
                              borderRadius: "8px",
                              background: "rgba(255, 255, 255, 0.05)",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                            }}
                          >
                            <div
                              className="eyebrow"
                              style={{ fontSize: "0.68rem", marginBottom: "0.2rem" }}
                            >
                              PLATFORM
                            </div>
                            <div style={{ fontWeight: 700 }}>
                              {selectedGame.specs.platform}
                            </div>
                          </div>

                          <div
                            style={{
                              padding: "0.75rem 0.9rem",
                              borderRadius: "8px",
                              background: "rgba(255, 255, 255, 0.05)",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                            }}
                          >
                            <div
                              className="eyebrow"
                              style={{ fontSize: "0.68rem", marginBottom: "0.2rem" }}
                            >
                              GENRE
                            </div>
                            <div style={{ fontWeight: 700 }}>
                              {selectedGame.specs.genre}
                            </div>
                          </div>

                          <div
                            style={{
                              padding: "0.75rem 0.9rem",
                              borderRadius: "8px",
                              background: "rgba(255, 255, 255, 0.05)",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                            }}
                          >
                            <div
                              className="eyebrow"
                              style={{ fontSize: "0.68rem", marginBottom: "0.2rem" }}
                            >
                              EDITION
                            </div>
                            <div style={{ fontWeight: 700 }}>
                              {selectedGame.specs.edition}
                            </div>
                          </div>

                          <div
                            style={{
                              padding: "0.75rem 0.9rem",
                              borderRadius: "8px",
                              background: "rgba(255, 255, 255, 0.05)",
                              border: "1px solid rgba(255, 255, 255, 0.1)",
                            }}
                          >
                            <div
                              className="eyebrow"
                              style={{ fontSize: "0.68rem", marginBottom: "0.2rem" }}
                            >
                              STORAGE
                            </div>
                            <div style={{ fontWeight: 700 }}>
                              {selectedGame.specs.storage}
                            </div>
                          </div>
                        </div>
                      )}

                      <p
                        className="eyebrow"
                        style={{ margin: "0 0 0.15rem 0", fontSize: "0.7rem" }}
                      >
                        OUR PRICE
                      </p>
                      <p
                        style={{
                          margin: "0 0 1rem 0",
                          fontSize: "1.8rem",
                          fontWeight: 800,
                        }}
                      >
                        {selectedGame.price}
                      </p>

                      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                        <button
                          type="button"
                          className="button"
                          onClick={() => {
                            toggleWishlist(selectedGame.id);
                            setSelectedGame(null);
                          }}
                        >
                          Remove from Wishlist
                        </button>
                      </div>
                    </div>
                  </div>

                  {selectedGame.specs && (
                    <div
                      style={{
                        marginTop: "2rem",
                        paddingTop: "1.25rem",
                        borderTop: "1px solid rgba(255, 255, 255, 0.12)",
                      }}
                    >
                      <p className="eyebrow" style={{ margin: "0 0 0.2rem 0" }}>
                        TECHNICAL DATA
                      </p>
                      <h3 style={{ margin: "0 0 1rem 0" }}>FULL SPECIFICATIONS</h3>

                      <div
                        style={{ display: "grid", gap: "0.65rem", fontSize: "0.9rem" }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: "1rem",
                            paddingBottom: "0.55rem",
                            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                          }}
                        >
                          <span style={{ opacity: 0.75 }}>Platform</span>
                          <strong>{selectedGame.specs.platform}</strong>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: "1rem",
                            paddingBottom: "0.55rem",
                            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                          }}
                        >
                          <span style={{ opacity: 0.75 }}>Genre</span>
                          <strong>{selectedGame.specs.genre}</strong>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: "1rem",
                            paddingBottom: "0.55rem",
                            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                          }}
                        >
                          <span style={{ opacity: 0.75 }}>Edition</span>
                          <strong>{selectedGame.specs.edition}</strong>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: "1rem",
                            paddingBottom: "0.55rem",
                            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                          }}
                        >
                          <span style={{ opacity: 0.75 }}>Developer</span>
                          <strong>{selectedGame.specs.developer}</strong>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: "1rem",
                            paddingBottom: "0.55rem",
                            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                          }}
                        >
                          <span style={{ opacity: 0.75 }}>Storage</span>
                          <strong>{selectedGame.specs.storage}</strong>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: "1rem",
                          }}
                        >
                          <span style={{ opacity: 0.75 }}>Performance</span>
                          <strong>{selectedGame.specs.performance}</strong>
                        </div>
                      </div>
                    </div>
                  )}
                </section>
              )}

              <div
                className="product-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
                  gap: "1.35rem",
                  alignItems: "stretch",
                }}
              >
                {savedGames.map((game) => (
                  <div
                    key={game.id}
                    className="product-card"
                    style={{
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div style={{ position: "relative", marginBottom: "0.85rem" }}>
                        <img
                          src={game.image}
                          alt={game.name}
                          onClick={() => handleOpenGameDetails(game)}
                          style={{
                            width: "100%",
                            height: "165px",
                            objectFit: "cover",
                            borderRadius: "8px",
                            display: "block",
                            cursor: "pointer",
                          }}
                        />
                        <span
                          style={{
                            position: "absolute",
                            top: "10px",
                            left: "10px",
                            padding: "0.2rem 0.5rem",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            letterSpacing: "0.04em",
                            borderRadius: "4px",
                            background: "rgba(15, 23, 42, 0.85)",
                            color: "#fff",
                          }}
                        >
                          {game.platform}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(game.id)}
                          aria-label="Remove from wishlist"
                          style={{
                            position: "absolute",
                            top: "8px",
                            right: "10px",
                            background: "transparent",
                            border: "none",
                            color: "#ff4d6d",
                            fontSize: "1.2rem",
                            cursor: "pointer",
                            lineHeight: 1,
                          }}
                        >
                          ♥
                        </button>
                      </div>

                      <p
                        className="eyebrow"
                        style={{
                          margin: "0 0 0.2rem 0",
                          fontSize: "0.72rem",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {game.genre}
                      </p>

                      <h3
                        onClick={() => handleOpenGameDetails(game)}
                        style={{
                          margin: "0 0 0.2rem 0",
                          fontSize: "1.18rem",
                          fontWeight: 800,
                          cursor: "pointer",
                        }}
                      >
                        {game.name}
                      </h3>

                      {game.rating && (
                        <p
                          style={{
                            margin: "0 0 0.75rem 0",
                            fontSize: "0.88rem",
                            fontWeight: 700,
                            color: "#f59e0b",
                          }}
                        >
                          ★ {game.rating}
                        </p>
                      )}

                      {game.specs && (
                        <>
                          <div
                            style={{
                              display: "grid",
                              gridTemplateColumns: "1fr 1fr",
                              gap: "0.35rem 0.7rem",
                              fontSize: "0.82rem",
                              paddingBottom: "0.75rem",
                              borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                              marginBottom: "0.75rem",
                            }}
                          >
                            <div>• {game.specs.platform}</div>
                            <div>• {game.specs.edition}</div>
                            <div>• {game.specs.genre}</div>
                            <div>• {game.specs.developer}</div>
                          </div>

                          <div
                            style={{
                              padding: "0.45rem 0.65rem",
                              borderRadius: "6px",
                              background: "rgba(255, 255, 255, 0.08)",
                              fontSize: "0.82rem",
                              fontWeight: 600,
                              marginBottom: "0.75rem",
                            }}
                          >
                            {game.specs.performance}
                          </div>

                          <div
                            style={{
                              fontSize: "0.82rem",
                              opacity: 0.85,
                              display: "grid",
                              gap: "0.25rem",
                              paddingBottom: "0.8rem",
                              borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                              marginBottom: "0.85rem",
                            }}
                          >
                            <div>Storage: {game.specs.storage}</div>
                            <div>Edition: {game.specs.edition}</div>
                          </div>
                        </>
                      )}
                    </div>

                    <div>
                      <p
                        style={{
                          margin: "0 0 0.75rem 0",
                          fontWeight: 800,
                          fontSize: "1.35rem",
                        }}
                      >
                        {game.price}
                      </p>

                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button
                          type="button"
                          className="button"
                          style={{ flex: 1 }}
                          onClick={() => handleOpenGameDetails(game)}
                        >
                          Details
                        </button>

                        <button
                          type="button"
                          className="button"
                          style={{ flex: 1 }}
                          onClick={() => toggleWishlist(game.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}
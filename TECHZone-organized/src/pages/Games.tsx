function Games() {
  const games = [
    {
      id: 1,
      name: "EA SPORTS FC 26",
      genre: "Sports",
      platform: "PC",
      price: "$69.99",
      description: "Experience the next level of football."
    },
    {
      id: 2,
      name: "Grand Theft Auto V",
      genre: "Action",
      platform: "PC",
      price: "$29.99",
      description: "Explore an open world adventure."
    },
    {
      id: 3,
      name: "Call of Duty",
      genre: "Action",
      platform: "PC",
      price: "$59.99",
      description: "Experience exciting multiplayer battles."
    },
    {
      id: 4,
      name: "Minecraft",
      genre: "Adventure",
      platform: "PC",
      price: "$26.99",
      description: "Build, explore and create your world."
    }
  ];

  return (
    <div className="container" style={{ padding: "40px 20px" }}>
      <h1>Gaming Zone</h1>
      <p>Discover the latest PC games.</p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px"
      }}>
        {games.map((game) => (
          <div
            key={game.id}
            style={{
              background: "#172554",
              color: "white",
              padding: "25px",
              borderRadius: "12px"
            }}
          >
            <h2>{game.name}</h2>
            <p>Genre: {game.genre}</p>
            <p>Platform: {game.platform}</p>
            <p>{game.description}</p>
            <h3>{game.price}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Games;
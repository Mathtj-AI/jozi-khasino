import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  const menus = [
    "Play One-on-One",
    "Play 3 Players",
    "Play 4 Players",
    "Training Centre",
    "Game Rooms",
    "Tournaments",
    "Reward Missions",
    "Leaderboard",
    "Clubs",
    "Shop",
  ];

  return (
    <main style={{
      minHeight: "100vh",
      background: "#10251b",
      color: "white",
      padding: "20px",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{ textAlign: "center" }}>
        <h1 style={{ color: "#FFD700" }}>
          JOZI KHASINO
        </h1>
        <p>South Africa's Card Game</p>
        <p>Development Preview</p>
      </header>

      <section style={{
        background: "#203b30",
        padding: "15px",
        borderRadius: "12px",
        textAlign: "center"
      }}>
        <h2>GRAND LAUNCH</h2>
        <p>First 100 Players</p>
        <h2 style={{ color: "#FFD700" }}>
          500 Extra Gold Coins
        </h2>
        <p>Exclusive Founding Member Badge</p>
      </section>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: "12px",
        marginTop: "20px"
      }}>
        {menus.map((menu) => (
          <button
            key={menu}
            onClick={() => alert(menu + " - Coming Soon")}
            style={{
              background: "#245c40",
              color: "white",
              border: "1px solid #D4AF37",
              borderRadius: "12px",
              padding: "22px 8px",
              fontSize: "16px",
              fontWeight: "bold"
            }}
          >
            {menu}
          </button>
        ))}
      </section>

      <footer style={{
        textAlign: "center",
        marginTop: "30px",
        color: "#D4AF37"
      }}>
        Jozi Khasino © 2026
      </footer>
    </main>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  const [selected, setSelected] = useState("");

  const menus = [
    ["⚔️", "PLAY ONE-ON-ONE", "Challenge a player", "#087b32"],
    ["👥", "PLAY 3 PLAYERS", "Triple challenge", "#0755bc"],
    ["🤝", "PLAY 4 PLAYERS", "Partnership battle", "#751bc4"],
    ["🏆", "TOURNAMENTS", "Become a champion", "#b87500"],
    ["📍", "GAME ROOMS", "Explore Jozi", "#b51b32"],
    ["🎓", "TRAINING CENTRE", "Master your skills", "#00858e"],
  ];

  return (
    <main className="jozi">
      <style>{`
        .jozi {
          min-height: 100dvh;
          max-width: 650px;
          margin: auto;
          padding: 12px 10px 90px;
          background: radial-gradient(
            ellipse at 50% 25%,
            #12499c, #07152f 55%, #020817
          );
          color: white;
          font-family: Arial, sans-serif;
          box-sizing: border-box;
        }
        .jozi * { box-sizing: border-box; }
        .jozi button {
          cursor: pointer;
          font-family: inherit;
        }
        .profile {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 0;
        }
        .avatar {
          font-size: 34px;
          border: 3px solid #e8b83c;
          border-radius: 50%;
          padding: 6px;
          background: #10294e;
        }
        .wallet {
          margin-left: auto;
          font-size: 13px;
          font-weight: bold;
          line-height: 1.8;
        }
        .gold {
          color: #ffda59;
          text-shadow: 0 2px 3px #513000;
        }
        .brand {
          text-align: center;
          padding: 20px 0 12px;
        }
        .brand h1 {
          font-size: clamp(29px, 8vw, 52px);
          font-weight: 1000;
          font-style: italic;
          line-height: 1.1;
          margin: 0;
          color: #ffd34e;
          background: linear-gradient(
            #fff4b1, #ffc52d, #b66a00, #ffe18a
          );
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 4px 2px #000);
        }
        .city {
          height: 65px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 3px;
          overflow: hidden;
        }
        .building {
          width: 7%;
          background: repeating-linear-gradient(
            0deg, #08152c 0px, #08152c 6px,
            #a27b30 7px, #08152c 9px
          );
          border: 1px solid #344b72;
        }
        .cards {
          display: flex;
          justify-content: center;
          padding: 15px 0 5px;
        }
        .playing-card {
          width: 61px;
          height: 88px;
          background: linear-gradient(white, #eee5d1);
          border: 2px solid #e9bb50;
          border-radius: 7px;
          margin: 0 -3px;
          box-shadow: 0 4px 12px #0009;
          font-size: 29px;
          font-weight: bold;
          display: grid;
          place-content: center;
          text-align: center;
          line-height: 1;
        }
        .launch {
          border: 2px solid #e5b43a;
          border-radius: 14px;
          background: linear-gradient(#123870, #06142d);
          text-align: center;
          padding: 10px 8px 14px;
          box-shadow: 0 0 14px #dca82c55;
          margin-bottom: 14px;
        }
        .ribbon {
          background: linear-gradient(#ffdf69, #c28a0c);
          color: #281600;
          font-size: 23px;
          font-weight: 1000;
          padding: 6px;
          border-radius: 4px;
          margin: 5px 0 10px;
        }
        .founder {
          background: linear-gradient(#c5292d, #740a15);
          border: 1px solid #efbc48;
          border-radius: 20px;
          padding: 6px;
          font-size: 12px;
          margin-top: 8px;
          font-weight: bold;
        }
        .game-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0,1fr));
          gap: 10px;
        }
        .tile {
          min-height: 105px;
          border: 2px solid #f1c44c;
          border-radius: 15px;
          color: white;
          padding: 12px 5px;
          box-shadow: inset 0 2px 5px #ffffff66,
            0 4px 7px #0009;
          text-shadow: 0 2px 3px #0009;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }
        .tile:active { transform: scale(.97); }
        .tile strong {
          font-size: 14px;
          font-weight: 900;
        }
        .tile small {
          font-size: 11px;
          color: #fff0c7;
        }
        .rewards {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          border: 2px solid #e5b43a;
          border-radius: 14px;
          background: linear-gradient(#153b78,#08162f);
          color: white;
          padding: 12px 8px;
          margin-top: 14px;
          text-align: left;
        }
        .nav {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 650px;
          display: flex;
          background: linear-gradient(#17376a,#050e20);
          border-top: 2px solid #bc9133;
          padding: 10px 2px max(10px, env(safe-area-inset-bottom));
          z-index: 10;
        }
        .nav button {
          flex: 1;
          border: none;
          background: transparent;
          color: white;
          font-size: 11px;
          padding: 5px 0;
        }
        .nav button.active {
          color: #ffd34e;
          font-weight: bold;
        }
        .overlay {
          position: fixed;
          inset: 0;
          background: #000b;
          display: grid;
          place-items: center;
          padding: 20px;
          z-index: 30;
        }
        .popup {
          background: #10264a;
          border: 2px solid #d9af44;
          border-radius: 18px;
          padding: 25px;
          width: 100%;
          max-width: 340px;
          text-align: center;
        }
        .popup button {
          background: #e8b83c;
          color: #161000;
          border: none;
          border-radius: 8px;
          padding: 12px 30px;
          font-weight: bold;
          margin-top: 15px;
        }
      `}</style>

      <header className="profile">
        <div className="avatar">👤</div>
        <div>
          <strong>Guest Player</strong>
          <div className="gold" style={{fontSize: 12}}>
            Level 1 · Novice
          </div>
          <small>Development Preview</small>
        </div>
        <div className="wallet">
          <div>🪙 —</div>
          <div>💎 —</div>
          <div>🎮 —</div>
        </div>
        <button
          aria-label="Settings"
          onClick={() => setSelected("Settings")}
          style={{
            background: "#10294e",
            border: "1px solid gold",
            borderRadius: 9,
            padding: 8,
            fontSize: 22
          }}
        >⚙️</button>
      </header>

      <section className="brand">
        <div className="city">
          {[25,48,32,58,35,24,65,42,30,55,38,22].map(
            (h,i) => (
              <div key={i} className="building"
                style={{height: h}} />
            )
          )}
        </div>
        <h1>JOZI KHASINO</h1>
        <div style={{
          color: "#fff0bb",
          fontWeight: "bold",
          marginTop: 6
        }}>
          South Africa's Card Game
        </div>
      </section>

      <section className="launch">
        <div className="cards">
          {["A♠","A♥","A♣","10♦"].map((c,i) => (
            <div key={c} className="playing-card"
              style={{
                color: i % 2 ? "#bb1428" : "#111",
                transform: `rotate(${(i-1.5)*14}deg)`
              }}>
              {c.slice(0,-1)}
              <br />
              {c.slice(-1)}
            </div>
          ))}
        </div>
        <div className="ribbon">GRAND LAUNCH</div>
        <strong>First 100 Players</strong>
        <h2 className="gold" style={{
          fontSize: 23,
          fontWeight: 900,
          margin: "5px 0"
        }}>
          500 Extra Gold Coins
        </h2>
        <div className="founder">
          ⭐ Exclusive Founding Member Badge
        </div>
        <small>Coming at official launch</small>
      </section>

      <section className="game-grid">
        {menus.map(([icon,name,desc,color]) => (
          <button key={name} className="tile"
            onClick={() => setSelected(name)}
            style={{
              background: `linear-gradient(
                150deg, ${color}, #06132b
              )`
            }}>
            <span style={{fontSize: 32}}>{icon}</span>
            <strong>{name}</strong>
            <small>{desc}</small>
          </button>
        ))}
      </section>

      <button className="rewards"
        onClick={() => setSelected("Daily Rewards")}>
        <span style={{fontSize: 36}}>🎁</span>
        <span>
          <strong className="gold">DAILY REWARDS</strong>
          <br />
          <small>Collect your free gifts</small>
        </span>
        <span className="gold">VIEW ›</span>
      </button>

      <nav className="nav">
        {[
          ["🛒","Shop"],
          ["👥","Friends"],
          ["🏠","Home"],
          ["🛡️","Clubs"],
          ["🏆","Rankings"]
        ].map(([icon,name]) => (
          <button key={name}
            className={name==="Home"?"active":""}
            onClick={() => setSelected(
              name==="Home"?"":name
            )}>
            <span style={{fontSize: 25}}>{icon}</span>
            <br />{name}
          </button>
        ))}
      </nav>

      {selected && (
        <div className="overlay">
          <section className="popup"
            role="dialog" aria-modal="true">
            <h2 className="gold">{selected}</h2>
            <p>This feature is under development.</p>
            <button onClick={() => setSelected("")}>
              BACK TO LOBBY
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

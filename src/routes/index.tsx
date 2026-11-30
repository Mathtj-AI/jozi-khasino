import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  const [selected, setSelected] = useState("");

  const games = [
    ["one-on-one-icon.png", "PLAY ONE-ON-ONE", "Challenge a player", "#08743c"],
    ["players3-icon.png", "PLAY 3 PLAYERS", "Triple challenge", "#1259ae"],
    ["players4-icon.png", "PLAY 4 PLAYERS", "Partnership battle", "#652a99"],
    ["trophy-icon.png", "TOURNAMENTS", "Become a champion", "#a46b12"],
    ["rooms-icon.png", "GAME ROOMS", "Explore Jozi", "#992238"],
    ["training-icon.png", "TRAINING CENTRE", "Master your skills", "#087e83"],
  ];

  const navigation = [
    ["nav-shop.png", "Shop"],
    ["nav-friends.png", "Friends"],
    ["nav-home.png", "Home"],
    ["nav-clubs.png", "Clubs"],
    ["nav-rankings.png", "Rankings"],
  ];

  return (
    <main className="royal">
      <style>{`
        .royal {
          min-height: 100dvh;
          max-width: 850px;
          margin: auto;
          padding: 10px 12px 110px;
          background: radial-gradient(
            ellipse at top, #163d78, #050b1b 70%
          );
          color: white;
          font-family: Arial, sans-serif;
          box-sizing: border-box;
        }

        .royal * { box-sizing: border-box; }

        .royal button {
          cursor: pointer;
          font-family: inherit;
        }

        .royal img {
          object-fit: contain;
          display: block;
        }

        .playerbar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px;
          border: 1px solid #b88b35;
          border-radius: 12px;
          background: #07162d;
        }

        .playeravatar {
          width: 42px;
          height: 42px;
          border: 2px solid #e9bc50;
          border-radius: 50%;
          background: #1b365a;
          display: grid;
          place-items: center;
          font-size: 23px;
        }

        .playername {
          font-size: 12px;
          font-weight: bold;
        }

        .rank {
          color: #ffdb77;
          font-size: 10px;
          margin-top: 4px;
        }

        .wallet {
          margin-left: auto;
          display: flex;
          gap: 5px;
        }

        .balance {
          display: flex;
          align-items: center;
          gap: 3px;
          font-size: 12px;
          font-weight: bold;
          background: #020918;
          padding: 4px;
          border-radius: 6px;
        }

        .balance img {
          width: 23px;
          height: 23px;
        }

        .hero {
          position: relative;
          min-height: 145px;
          display: flex;
          align-items: center;
          justify-content: center;
          background:
            linear-gradient(transparent, #07132955),
            url('/jozi-skyline.jpg') center / cover;
          border-radius: 12px;
          margin: 10px 0;
          overflow: hidden;
        }

        .hero img {
          width: 92%;
          max-height: 170px;
          filter: drop-shadow(0 5px 10px #000);
        }

        .promotion {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px;
          border: 2px solid #e6b84c;
          border-radius: 12px;
          background: linear-gradient(
            135deg, #1b3769, #081329
          );
          box-shadow: 0 0 15px #d5a52c33;
          margin-bottom: 12px;
        }

        .promotion img {
          width: 38%;
          max-height: 105px;
        }

        .promotion-text {
          flex: 1;
          text-align: center;
        }

        .gold {
          color: #ffda6c;
          text-shadow: 0 2px 3px #382000;
        }

        .launch-title {
          font-size: 18px;
          font-weight: 900;
          color: #ffda6c;
        }

        .founder {
          font-size: 10px;
          padding: 5px;
          border: 1px solid #e5b849;
          background: linear-gradient(#ae202b,#650d18);
          border-radius: 12px;
          margin-top: 5px;
        }

        .games {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 10px;
        }

        .game {
          min-height: 118px;
          border: 2px solid #e5ba53;
          border-radius: 13px;
          padding: 7px 4px;
          color: white;
          box-shadow: inset 0 2px 6px #ffffff33,
            0 4px 8px #0008;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
          text-shadow: 0 2px 4px black;
        }

        .game img {
          width: 85%;
          height: 66px;
        }

        .game strong {
          font-size: 13px;
          font-weight: 900;
        }

        .game small {
          font-size: 10px;
          color: #fff0c5;
        }

        .game:active {
          transform: scale(.97);
        }

        .reward {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 12px;
          padding: 8px;
          color: white;
          text-align: left;
          background: linear-gradient(#183e76,#08152d);
          border: 2px solid #e5ba53;
          border-radius: 12px;
        }

        .reward img {
          width: 65px;
          height: 55px;
        }

        .bottomnav {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 850px;
          display: flex;
          padding: 8px 3px
            max(12px, env(safe-area-inset-bottom));
          background: linear-gradient(#142e59,#030918);
          border-top: 2px solid #d8ab43;
          z-index: 20;
        }

        .bottomnav button {
          flex: 1;
          background: none;
          border: none;
          color: white;
          font-size: 10px;
        }

        .bottomnav img {
          width: 42px;
          height: 38px;
          margin: auto auto 4px;
        }

        .bottomnav .active {
          color: #ffda6c;
          font-weight: bold;
        }

        .shade {
          position: fixed;
          inset: 0;
          background: #000c;
          display: grid;
          place-items: center;
          padding: 20px;
          z-index: 100;
        }

        .dialog {
          background: #10264b;
          border: 2px solid #e5ba53;
          border-radius: 18px;
          padding: 24px;
          text-align: center;
          width: 100%;
          max-width: 340px;
        }

        .dialog button {
          background: linear-gradient(#ffe28a,#c99524);
          border: none;
          color: #211500;
          padding: 12px 22px;
          border-radius: 9px;
          font-weight: bold;
        }

        @media (min-width: 700px) {
          .games {
            grid-template-columns: repeat(3,minmax(0,1fr));
          }
        }
      `}</style>

      <header className="playerbar">
        <div className="playeravatar">♠</div>

        <div>
          <div className="playername">Guest Player</div>
          <div className="rank">LEVEL 1 · NOVICE</div>
        </div>

        <div className="wallet">
          <div className="balance" aria-label="Gold Coins unavailable">
            <img src="/coin-icon.png" alt="Coins" />
            —
          </div>

          <div className="balance" aria-label="Diamonds unavailable">
            <img src="/diamond-icon.png" alt="Diamonds" />
            —
          </div>

          <div className="balance" title="Game Points">
            GP —
          </div>
        </div>

        <button
          onClick={() => setSelected("Settings")}
          aria-label="Settings"
          style={{
            background: "transparent",
            color: "#ffda6c",
            border: "none",
            fontSize: 23
          }}
        >
          ⚙
        </button>
      </header>

      <section className="hero">
        <img
          src="/jozi-logo.png"
          alt="Jozi Khasino — South Africa's Card Game"
        />
      </section>

      <section className="promotion">
        <img
          src="/cards-banner.png"
          alt="Jozi Khasino playing cards"
        />

        <div className="promotion-text">
          <div className="launch-title">GRAND LAUNCH</div>

          <div style={{fontSize: 12}}>
            First 100 Players
          </div>

          <div className="gold" style={{
            fontSize: 19,
            fontWeight: 900,
            marginTop: 4
          }}>
            500 EXTRA GOLD COINS
          </div>

          <div className="founder">
            Exclusive Founding Member Badge
          </div>

          <small style={{fontSize: 9}}>
            Coming at official launch
          </small>
        </div>
      </section>

      <section className="games">
        {games.map(([image, name, description, color]) => (
          <button
            key={name}
            className="game"
            onClick={() => setSelected(name)}
            style={{
              background: `linear-gradient(
                145deg, ${color}, #07132a
              )`
            }}
          >
            <img src={`/${image}`} alt="" />
            <strong>{name}</strong>
            <small>{description}</small>
          </button>
        ))}
      </section>

      <button
        className="reward"
        onClick={() => setSelected("Reward Missions")}
      >
        <img src="/rewards-icon.png" alt="" />

        <div style={{flex: 1}}>
          <strong className="gold">REWARDS & MISSIONS</strong>
          <div style={{fontSize: 11, marginTop: 4}}>
            Daily · Weekly · Monthly
          </div>
        </div>

        <strong className="gold">VIEW ›</strong>
      </button>

      <p style={{
        textAlign: "center",
        fontSize: 10,
        color: "#a9b8d0"
      }}>
        Jozi Khasino © 2026 · Development Preview
      </p>

      <nav className="bottomnav">
        {navigation.map(([image, name]) => (
          <button
            key={name}
            className={name === "Home" ? "active" : ""}
            onClick={() => setSelected(
              name === "Home" ? "" : name
            )}
          >
            <img src={`/${image}`} alt="" />
            {name}
          </button>
        ))}
      </nav>

      {selected && (
        <div className="shade">
          <section
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-label={selected}
          >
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

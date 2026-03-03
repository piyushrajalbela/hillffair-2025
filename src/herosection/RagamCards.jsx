import React from "react";
import "./RagamCards.css"; 

function PerformerCard({ imageSrc, titleLines = [], date, accent = "#000", rotate = 0, showStar = false }) {
  return (
    <div className="performer-card" style={{ ['--rotate']: `${rotate}deg` }}>
      <img className="performer-card__img" src={imageSrc} alt={titleLines.join(" ")} />

      <div className="performer-card__tint" style={{ background: `linear-gradient(135deg, ${accent}88, transparent 60%)` }} />

      <div className="performer-card__arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="32" height="32">
          <path d="M5 19 L19 5 M12 5 L19 5 L19 12" stroke="#fff" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div className="performer-card__band" />

      <div className="performer-card__title">
        {titleLines.map((line, i) => (
          <div key={i} className="performer-card__line">{line}</div>
        ))}
      </div>

      <div className="performer-card__date">{date}</div>

      {showStar && <div className="performer-card__star">✦</div>}
    </div>
  );
}

export default function RagamCards() {
  const cards = [
    {
      imageSrc: "/mayank.jpg",
      titleLines: ["Mayank", "Maurya"],
      date: "10 Mar.",
      accent: "#b81f3a",
      rotate: -10,
      showStar: false,
    },
    {
      imageSrc: "/young.jpg",
      titleLines: ["Young And", "Broke"],
      date: "11 Mar.",
      accent: "#5f63b8",
      rotate: - 10,
      showStar: true,
    },
    {
      imageSrc: "/artist.png",
      titleLines: ["Coming", "Soon"],
      date: "12 Mar.",
      accent: "#0f1a2b",
      rotate: -10,
      showStar: false,
    },
  ];

  return (
    <section className="ragam-cards" aria-label="Featured performers">
      <div className="ragam-cards__grid">
        {cards.map((c, idx) => (
          <PerformerCard key={idx} {...c} />
        ))}
      </div>
    </section>
  );
}
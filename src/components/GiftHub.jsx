import React, { useState } from "react";

const STARS = [
  { top: "8%", left: "31%", color: "#a87ee0", size: 18, rotate: -10 },
  { top: "9%", left: "48%", color: "#ffd43b", size: 19, rotate: 12 },
  { top: "12%", left: "58%", color: "#a87ee0", size: 18, rotate: -14 },
  { top: "14%", left: "75%", color: "#ffd43b", size: 19, rotate: 8 },
  { top: "9%", left: "90%", color: "#c4a1ee", size: 17, rotate: 16 },
  { top: "44%", left: "19%", color: "#ffd43b", size: 18, rotate: -10 },
  { top: "41%", left: "35%", color: "#c4a1ee", size: 18, rotate: 18 },
  { top: "44%", left: "68%", color: "#a87ee0", size: 18, rotate: -15 },
  { top: "45%", left: "84%", color: "#ffd43b", size: 19, rotate: 10 },
  { top: "48%", left: "94%", color: "#a87ee0", size: 18, rotate: -8 },
  { top: "49%", left: "4%", color: "#a87ee0", size: 18, rotate: 14 },
  { top: "66%", left: "30%", color: "#ffd43b", size: 18, rotate: 9 },
  { top: "88%", left: "39%", color: "#a87ee0", size: 18, rotate: -12 },
  { top: "91%", left: "5%", color: "#ffd43b", size: 19, rotate: 10 },
  { top: "92%", left: "16%", color: "#a87ee0", size: 17, rotate: -10 },
];

function StarIcon({ color, size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
    >
      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
    </svg>
  );
}

function RetroCameraArt() {
  return (
    <svg viewBox="0 0 220 200" width="185" height="168" aria-hidden="true">
      {/* Shutter button */}
      <rect x="34" y="18" width="38" height="16" rx="5" fill="#1e2229" />
      {/* Camera body */}
      <rect x="16" y="30" width="188" height="148" rx="28" fill="#ffc966" />
      <rect x="16" y="30" width="188" height="72" rx="28" fill="#ffd98e" />
      <line
        x1="16"
        y1="78"
        x2="204"
        y2="78"
        stroke="#eab04d"
        strokeWidth="2.5"
      />
      {/* Viewfinder & flash */}
      <rect
        x="52"
        y="54"
        width="34"
        height="22"
        rx="6"
        fill="#fff5e1"
        stroke="#c88d2c"
        strokeWidth="2.5"
      />
      <rect x="58" y="59" width="22" height="12" rx="3" fill="#2c2a29" />
      <circle
        cx="164"
        cy="64"
        r="10"
        fill="#ffe7ba"
        stroke="#d59b38"
        strokeWidth="2.5"
      />
      <circle cx="164" cy="64" r="5" fill="#fffaf0" />
      {/* Main lens */}
      <circle
        cx="122"
        cy="126"
        r="46"
        fill="#ffd98e"
        stroke="#e4a946"
        strokeWidth="3"
      />
      <circle cx="122" cy="126" r="35" fill="#d99a3c" />
      <circle cx="122" cy="126" r="29" fill="#2b2623" />
      <circle cx="114" cy="118" r="8" fill="rgba(255,255,255,0.16)" />
    </svg>
  );
}

function EnvelopeArt() {
  return (
    <svg viewBox="0 0 220 210" width="190" height="182" aria-hidden="true">
      <g transform="rotate(-7 110 110)">
        {/* Shadow */}
        <rect
          x="24"
          y="76"
          width="174"
          height="114"
          rx="8"
          fill="rgba(120,85,160,0.18)"
        />
        {/* Back flap */}
        <path d="M22 74 L109 12 L196 74 Z" fill="#c7b2ec" />
        {/* White letter peeking */}
        <rect x="40" y="62" width="138" height="74" rx="4" fill="#eef4f7" />
        {/* Envelope body */}
        <rect x="22" y="74" width="174" height="112" rx="6" fill="#d7c4f3" />
        {/* Side folds */}
        <path
          d="M22 74 L109 134 L196 74"
          fill="none"
          stroke="#c2a9eb"
          strokeWidth="3"
        />
        <path
          d="M22 186 L92 126 M196 186 L126 126"
          stroke="#c8b2ee"
          strokeWidth="2.5"
        />
        {/* Pink heart seal */}
        <path
          d="M109 148 C109 148, 86 132, 86 117 C86 108, 94 102, 102 106 C106 108, 109 112, 109 112 C109 112, 112 108, 116 106 C124 102, 132 108, 132 117 C132 132, 109 148, 109 148 Z"
          fill="#f7b7cb"
        />
      </g>
    </svg>
  );
}

function CassetteArt({ playing }) {
  return (
    <svg viewBox="0 0 260 175" width="225" height="152" aria-hidden="true">
      <g transform="rotate(5 130 88)">
        {/* Shell */}
        <rect x="14" y="14" width="232" height="142" rx="12" fill="#1b1c1f" />
        {/* Label sticker */}
        <rect x="28" y="26" width="204" height="90" rx="6" fill="#efc3aa" />
        <rect x="34" y="34" width="18" height="16" rx="2" fill="#ffffff" />
        <text
          x="43"
          y="46"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#1b1c1f"
        >
          E
        </text>
        <text
          x="134"
          y="46"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fontFamily="Georgia, serif"
          fill="#fffaf6"
        >
          Happy Birth Day
        </text>
        <line
          x1="34"
          y1="54"
          x2="224"
          y2="54"
          stroke="#f7dfd1"
          strokeWidth="1.5"
        />
        {/* Center tape window */}
        <rect x="64" y="66" width="132" height="36" rx="18" fill="#17171a" />
        {/* Reels */}
        <g
          className={playing ? "gh-reel-spin" : ""}
          style={{ transformOrigin: "84px 84px" }}
        >
          <circle cx="84" cy="84" r="14" fill="#f2cbb4" />
          <circle cx="84" cy="84" r="6" fill="#17171a" />
        </g>
        <g
          className={playing ? "gh-reel-spin" : ""}
          style={{ transformOrigin: "176px 84px" }}
        >
          <circle cx="176" cy="84" r="14" fill="#f2cbb4" />
          <circle cx="176" cy="84" r="6" fill="#17171a" />
        </g>
        <rect x="108" y="74" width="44" height="20" rx="3" fill="#4f545c" />
        <rect x="112" y="77" width="18" height="14" fill="#2c2f35" />
        {/* Cute hearts on sticker */}
        <path
          d="M204 102 C204 102, 194 94, 194 87 C194 83, 198 81, 201 83 C203 84, 204 86, 204 86 C204 86, 205 84, 207 83 C210 81, 214 83, 214 87 C214 94, 204 102, 204 102 Z"
          fill="#9c2c24"
        />
        <path
          d="M46 72 C46 72, 41 68, 41 64 C41 62, 43 61, 45 62 C46 63, 46 64, 46 64 C46 64, 47 63, 48 62 C50 61, 52 62, 52 64 C52 68, 46 72, 46 72 Z"
          fill="#9c2c24"
        />
        {/* Bottom trapezoid */}
        <polygon points="56,156 72,126 188,126 204,156" fill="#2b2d32" />
        <circle cx="86" cy="144" r="5" fill="#fff" />
        <circle cx="174" cy="144" r="5" fill="#fff" />
      </g>
    </svg>
  );
}

/**
 * Interactive 3-item gift hub (Camera, Envelope, Cassette) with arched title and Next button.
 */
export default function GiftHub({
  heading = "click on each item to open",
  nextLabel = "Next",
  cameraSrc = "",
  envelopeSrc = "",
  cassetteSrc = "",
  onOpenCamera,
  onOpenLetter,
  onOpenCassette,
  onSelectItem,
  onNext,
}) {
  const [opened, setOpened] = useState({
    camera: false,
    letter: false,
    cassette: false,
  });
  const [cassettePlaying, setCassettePlaying] = useState(false);

  const handleClickItem = (item) => {
    setOpened((prev) => ({ ...prev, [item]: true }));
    if (item === "cassette") {
      setCassettePlaying((prev) => !prev);
      if (onOpenCassette) onOpenCassette();
    } else if (item === "camera" && onOpenCamera) {
      onOpenCamera();
    } else if (item === "letter" && onOpenLetter) {
      onOpenLetter();
    }
    if (onSelectItem) onSelectItem(item);
  };

  return (
    <section className="gh-wrapper" aria-label="Gift items hub">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Fredoka:wght@600;700&display=swap');

        .gh-wrapper {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 24px 72px;
          overflow: hidden;
          font-family: 'Fredoka', 'Comic Sans MS', cursive, sans-serif;
          background: repeating-linear-gradient(
            90deg,
            #fffef5 0px,
            #fffef5 18px,
            #fff5a5 18px,
            #fff5a5 36px
          );
          user-select: none;
        }

        .gh-corner {
          position: absolute;
          width: clamp(180px, 28vw, 340px);
          height: clamp(160px, 26vw, 320px);
          background:
            radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.35), transparent 60%),
            linear-gradient(135deg, #dcc3fa 0%, #c6a0ec 100%);
          pointer-events: none;
          z-index: 1;
        }

        .gh-corner-tl {
          top: 0;
          left: 0;
          clip-path: polygon(0 0, 100% 0, 72% 24%, 46% 44%, 22% 74%, 0 100%);
        }

        .gh-corner-br {
          bottom: 0;
          right: 0;
          clip-path: polygon(100% 0, 74% 30%, 50% 56%, 22% 82%, 0 100%, 100% 100%);
        }

        .gh-star {
          position: absolute;
          pointer-events: none;
          z-index: 2;
        }

        .gh-heading-svg {
          position: relative;
          z-index: 4;
          width: min(820px, 94vw);
          height: auto;
          margin-bottom: 14px;
          overflow: visible;
        }

        .gh-items {
          position: relative;
          z-index: 4;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(24px, 5vw, 68px);
          flex-wrap: wrap;
          margin-top: 8px;
        }

        .gh-item-btn {
          position: relative;
          background: transparent;
          border: none;
          padding: 10px;
          cursor: pointer;
          transition: transform 0.2s ease, filter 0.2s ease;
          filter: drop-shadow(0 8px 14px rgba(100, 65, 140, 0.14));
        }

        .gh-item-btn:hover {
          transform: translateY(-8px) scale(1.05);
          filter: drop-shadow(0 14px 20px rgba(100, 65, 140, 0.22));
        }

        .gh-item-btn:active {
          transform: scale(0.97);
        }

        .gh-item-btn img {
          max-width: 220px;
          max-height: 185px;
          object-fit: contain;
          display: block;
        }

        .gh-badge {
          position: absolute;
          top: 6px;
          right: 10px;
          background: #9f78d6;
          color: #ffffff;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 999px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
        }

        .gh-next-btn {
          position: absolute;
          right: clamp(20px, 4vw, 48px);
          bottom: clamp(18px, 3vw, 34px);
          z-index: 5;
          width: 104px;
          height: 104px;
          border-radius: 50%;
          border: none;
          background: rgba(247, 232, 200, 0.78);
          color: #6b4c9a;
          font-family: 'Caveat', 'Fredoka', cursive;
          font-size: 2.3rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 16px rgba(105, 65, 150, 0.18);
          transition: transform 0.18s ease, background-color 0.18s ease;
        }

        .gh-next-btn span {
          border-bottom: 3px solid #6b4c9a;
          line-height: 1;
        }

        .gh-next-btn:hover {
          transform: scale(1.08);
          background: rgba(255, 244, 214, 0.96);
        }

        .gh-reel-spin {
          animation: gh-spin 2.2s linear infinite;
        }

        @keyframes gh-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
          /* Responsive base */
.gh-wrapper,
.gh-wrapper * {
  box-sizing: border-box;
}

.gh-wrapper {
  min-height: 100vh;
  min-height: 100svh;
  width: 100%;
}

/* Tablet */
@media (max-width: 900px) {
  .gh-wrapper {
    padding: 45px 20px 110px;
  }

  .gh-heading-svg {
    width: min(700px, 90vw);
    margin-bottom: 25px;
  }

  .gh-items {
    gap: 25px;
  }

  .gh-item-btn svg {
    max-width: 190px;
    height: auto;
  }

  .gh-item-btn img {
    width: 190px;
    height: 160px;
  }

  .gh-next-btn {
    width: 90px;
    height: 90px;
    font-size: 2rem;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .gh-wrapper {
    min-height: 100svh;
    justify-content: flex-start;
    padding: 75px 14px 110px;
  }

  .gh-heading-svg {
    width: 100%;
    max-width: 430px;
    margin-bottom: 25px;
  }

  .gh-heading-svg text {
    font-size: 48px;
  }

  .gh-items {
    width: 100%;
    flex-direction: column;
    gap: 18px;
    margin-top: 5px;
  }

  .gh-item-btn {
    padding: 5px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .gh-item-btn svg {
    width: min(190px, 55vw);
    height: auto;
  }

  .gh-item-btn img {
    width: min(190px, 55vw);
    height: 145px;
    object-fit: contain;
  }

  .gh-badge {
    top: 0;
    right: 15%;
    font-size: 0.65rem;
    padding: 3px 8px;
  }

  .gh-next-btn {
    position: fixed;
    right: 16px;
    bottom: 18px;
    width: 76px;
    height: 76px;
    font-size: 1.8rem;
  }

  .gh-next-btn span {
    border-bottom-width: 2px;
  }

  .gh-corner {
    width: 125px;
    height: 125px;
    opacity: 0.7;
  }

  .gh-star svg {
    width: 13px;
    height: 13px;
  }
}

/* Small phones */
@media (max-width: 380px) {
  .gh-wrapper {
    padding: 65px 10px 100px;
  }

  .gh-heading-svg {
    margin-bottom: 18px;
  }

  .gh-heading-svg text {
    font-size: 44px;
  }

  .gh-items {
    gap: 12px;
  }

  .gh-item-btn svg {
    width: 165px;
  }

  .gh-item-btn img {
    width: 165px;
    height: 130px;
  }

  .gh-next-btn {
    width: 68px;
    height: 68px;
    font-size: 1.6rem;
  }
}

/* Short mobile screens */
@media (max-height: 700px) and (max-width: 600px) {
  .gh-wrapper {
    padding-top: 45px;
  }

  .gh-heading-svg {
    max-width: 350px;
    margin-bottom: 10px;
  }

  .gh-items {
    gap: 5px;
  }

  .gh-item-btn svg {
    width: 130px;
  }

  .gh-item-btn img {
    width: 130px;
    height: 105px;
  }
}
      `}</style>

      <div className="gh-corner gh-corner-tl" aria-hidden="true" />
      <div className="gh-corner gh-corner-br" aria-hidden="true" />

      {STARS.map((star, idx) => (
        <div
          key={idx}
          className="gh-star"
          style={{
            top: star.top,
            left: star.left,
            transform: `rotate(${star.rotate}deg)`,
          }}
        >
          <StarIcon color={star.color} size={star.size} />
        </div>
      ))}

      <svg
        className="gh-heading-svg"
        viewBox="0 0 800 120"
        aria-label={heading}
      >
        <defs>
          <path id="gh-arch-path" d="M 40 105 Q 400 20 760 105" />
        </defs>
        <text
          fill="#a47bd3"
          fontSize="48"
          fontWeight="700"
          fontFamily="'Fredoka', 'Comic Sans MS', cursive, sans-serif"
        >
          <textPath href="#gh-arch-path" startOffset="50%" textAnchor="middle">
            {heading}
          </textPath>
        </text>
      </svg>

      <div className="gh-items">
        <button
          type="button"
          className="gh-item-btn"
          onClick={() => handleClickItem("camera")}
          aria-label="Open camera memories"
        >
          {opened.camera && <span className="gh-badge">Opened</span>}
          {cameraSrc ? (
            <img src={cameraSrc} alt="Retro camera" />
          ) : (
            <RetroCameraArt />
          )}
        </button>

        <button
          type="button"
          className="gh-item-btn"
          onClick={() => handleClickItem("letter")}
          aria-label="Open birthday letter"
        >
          {opened.letter && <span className="gh-badge">Opened</span>}
          {envelopeSrc ? (
            <img src={envelopeSrc} alt="Love letter envelope" />
          ) : (
            <EnvelopeArt />
          )}
        </button>

        <button
          type="button"
          className="gh-item-btn"
          onClick={() => handleClickItem("cassette")}
          aria-label={
            cassettePlaying
              ? "Pause birthday cassette"
              : "Play birthday cassette"
          }
        >
          {cassettePlaying && <span className="gh-badge">Playing ♪</span>}
          {!cassettePlaying && opened.cassette && (
            <span className="gh-badge">Opened</span>
          )}
          {cassetteSrc ? (
            <img src={cassetteSrc} alt="Birthday cassette tape" />
          ) : (
            <CassetteArt playing={cassettePlaying} />
          )}
        </button>
      </div>

     
        
    </section>
  );
}

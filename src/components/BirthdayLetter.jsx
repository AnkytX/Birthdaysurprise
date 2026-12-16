import React, { useState } from "react";

const DEFAULT_PARAGRAPHS = [
  "Happy Birthday, my love! Every single moment spent with you is a beautiful chapter of my life, and I truly cannot imagine my world without you in it. Looking back at all the memories we have created together only makes me more excited for the future we are building.",
  "You light up my days with your smile, bring calm to my chaos, and fill my heart with endless love in ways I never knew were possible. I am endlessly grateful for your kindness, your patience, and the way you make ordinary days feel extraordinary just by being by my side.",
  "You deserve all the happiness, success, and magic that life has to offer—not just today, but every single day. I promise to spend today, and all the days that follow, making sure you feel as loved, cherished, and special as you truly are.",
  "Thank you for being my partner, my best friend, and my greatest adventure. Here is to celebrating you today, and to many more birthdays together filled with deep love, endless laughter, and all of my heart. I love you so much! ❤️🎂",
];

function DachshundGlassesArt() {
  return (
    <svg
      viewBox="0 0 210 220"
      width="185"
      height="195"
      aria-label="Cute dog wearing black glasses"
    >
      {/* Body */}
      <path
        d="M52 215 C50 155, 65 130, 102 130 C138 130, 152 160, 156 215 Z"
        fill="#c98b54"
      />
      <ellipse cx="95" cy="182" rx="22" ry="30" fill="#e2ad79" />
      {/* Ears */}
      <ellipse
        cx="44"
        cy="112"
        rx="20"
        ry="40"
        transform="rotate(14 44 112)"
        fill="#9c6234"
      />
      <ellipse
        cx="148"
        cy="112"
        rx="20"
        ry="40"
        transform="rotate(-14 148 112)"
        fill="#9c6234"
      />
      {/* Head */}
      <ellipse cx="96" cy="100" rx="48" ry="44" fill="#d1935b" />
      {/* Snout */}
      <ellipse cx="98" cy="120" rx="26" ry="22" fill="#dfb07f" />
      {/* Eyes */}
      <circle cx="74" cy="92" r="7" fill="#1e1713" />
      <circle cx="72" cy="90" r="2.5" fill="#ffffff" />
      <circle cx="122" cy="92" r="7" fill="#1e1713" />
      <circle cx="120" cy="90" r="2.5" fill="#ffffff" />
      {/* Nose */}
      <ellipse cx="98" cy="115" rx="12" ry="9" fill="#1b1512" />
      <ellipse cx="95" cy="112" rx="3.5" ry="2" fill="rgba(255,255,255,0.28)" />
      {/* Oversized black glasses */}
      <g transform="rotate(-7 98 94)">
        <rect
          x="34"
          y="68"
          width="54"
          height="44"
          rx="10"
          fill="rgba(255,255,255,0.14)"
          stroke="#1b1b1d"
          strokeWidth="7"
        />
        <rect
          x="108"
          y="68"
          width="54"
          height="44"
          rx="10"
          fill="rgba(255,255,255,0.14)"
          stroke="#1b1b1d"
          strokeWidth="7"
        />
        <path
          d="M88 86 Q98 81 108 86"
          fill="none"
          stroke="#1b1b1d"
          strokeWidth="6"
        />
        <line
          x1="162"
          y1="82"
          x2="188"
          y2="75"
          stroke="#1b1b1d"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function TulipBouquetArt({ tagLabel }) {
  return (
    <svg viewBox="0 0 260 290" width="230" height="256" aria-hidden="true">
      {/* Greenery */}
      <path
        d="M125 140 C95 95, 70 65, 55 45 C82 62, 112 96, 134 138 Z"
        fill="#7aa83e"
      />
      <path
        d="M135 142 C125 90, 118 52, 122 28 C134 56, 144 96, 146 142 Z"
        fill="#89b84a"
      />
      <path
        d="M150 145 C172 100, 198 68, 224 46 C206 82, 182 115, 158 148 Z"
        fill="#6f9c37"
      />
      <path
        d="M110 148 C82 118, 52 96, 30 85 C62 108, 86 130, 108 156 Z"
        fill="#6a9534"
      />
      <path
        d="M164 152 C192 126, 224 102, 248 92 C222 120, 194 142, 168 162 Z"
        fill="#7aa83e"
      />

      {/* Kraft paper back */}
      <polygon points="56,126 226,120 176,264 134,268" fill="#f2d5ae" />

      {/* Pink tulips */}
      {[
        { cx: 88, cy: 96, rot: -18 },
        { cx: 126, cy: 106, rot: -8 },
        { cx: 168, cy: 86, rot: 4 },
        { cx: 52, cy: 128, rot: -42 },
        { cx: 186, cy: 118, rot: 14 },
        { cx: 116, cy: 146, rot: -10 },
        { cx: 162, cy: 152, rot: 8 },
      ].map((t, idx) => (
        <g key={idx} transform={`translate(${t.cx}, ${t.cy}) rotate(${t.rot})`}>
          <ellipse
            cx="0"
            cy="0"
            rx="17"
            ry="24"
            fill="#f7b2c4"
            stroke="#e48ea6"
            strokeWidth="1.5"
          />
          <path
            d="M-12 -14 C-4 -6, 4 -6, 12 -14 C8 8, -8 8, -12 -14 Z"
            fill="#fbd2dd"
          />
        </g>
      ))}

      {/* Kraft paper front wrap */}
      <polygon
        points="58,154 144,174 226,144 176,276 138,278"
        fill="#f7dfc0"
        stroke="#e5c49a"
        strokeWidth="2"
      />
      <polygon points="58,154 144,174 138,278" fill="#eed0a8" />

      {/* Ribbon bow */}
      <path
        d="M126 238 Q162 246 202 222"
        fill="none"
        stroke="#a68142"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <ellipse
        cx="184"
        cy="236"
        rx="18"
        ry="8"
        transform="rotate(-24 184 236)"
        fill="none"
        stroke="#a68142"
        strokeWidth="4"
      />
      <path
        d="M192 232 L222 256 M192 232 L176 268"
        stroke="#a68142"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* "Click me" sticker tag */}
      <g transform="translate(148, 198) rotate(-25)">
        <rect
          x="0"
          y="0"
          width="64"
          height="38"
          rx="4"
          fill="#ffffff"
          stroke="#d5c6de"
          strokeWidth="2"
        />
        <text
          x="32"
          y="17"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fontFamily="'Caveat', cursive, sans-serif"
          fill="#8f5478"
        >
          {tagLabel.split(" ")[0] || "Click"}
        </text>
        <text
          x="32"
          y="31"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fontFamily="'Caveat', cursive, sans-serif"
          fill="#8f5478"
        >
          {tagLabel.split(" ").slice(1).join(" ") || "me"}
        </text>
      </g>
    </svg>
  );
}

/**
 * Birthday letter component on polka-dot framed stationery with dachshund and clickable bouquet.
 */
export default function BirthdayLetter({
  paragraphs = DEFAULT_PARAGRAPHS,
  tagLabel = "Click me",
  petImageSrc = "",
  bouquetImageSrc = "",
  onBouquetClick,
  onBack,
  onNext,
}) {
  const [sparklePop, setSparklePop] = useState(false);

  const handleBouquet = () => {
    setSparklePop(true);
    setTimeout(() => setSparklePop(false), 1600);
    if (onBouquetClick) onBouquetClick();
  };

  return (
    <section className="bl-wrapper" aria-label="Birthday letter">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Patrick+Hand&display=swap');

        .bl-wrapper {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          overflow: hidden;
          background: repeating-linear-gradient(
            90deg,
            #fffef5 0px,
            #fffef5 18px,
            #fff5a5 18px,
            #fff5a5 36px
          );
          font-family: 'Patrick Hand', 'Comic Sans MS', cursive, sans-serif;
        }

        .bl-paper {
          position: relative;
          width: min(1040px, 95vw);
          min-height: min(600px, 88vh);
          background-color: #fffef6;
          background-image: radial-gradient(#f5dfc2 2.2px, transparent 2.2px);
          background-size: 14px 14px;
          padding: clamp(24px, 4vw, 48px) clamp(24px, 6vw, 84px) 120px;
          box-shadow: 0 12px 32px rgba(120, 80, 40, 0.14);
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
          /* Better sizing on all devices */
.bl-wrapper,
.bl-wrapper * {
  box-sizing: border-box;
}

.bl-wrapper {
  width: 100%;
  min-height: 100svh;
  padding: 55px 16px 20px;
}

.bl-paper {
  width: 100%;
  max-width: 1040px;
  min-height: 600px;
}

/* Tablet */
@media (max-width: 900px) {
  .bl-paper {
    min-height: 560px;
    padding: 35px 35px 150px;
  }

  .bl-paragraph {
    font-size: clamp(1.05rem, 2.5vw, 1.4rem);
    line-height: 1.5;
  }

  .bl-pet img,
  .bl-pet svg {
    width: 150px;
    height: auto;
  }

  .bl-bouquet-btn img,
  .bl-bouquet-btn svg {
    width: 180px;
    height: auto;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .bl-wrapper {
    padding: 65px 10px 15px;
    min-height: 100svh;
  }

  .bl-paper {
    width: 100%;
    min-height: 650px;
    padding: 25px 12px 150px;
    border-radius: 12px;
  }

  .bl-inner-sheet {
    padding: 18px 12px;
  }

  .bl-paragraph {
    font-size: 1.05rem;
    line-height: 1.45;
    margin-bottom: 13px;
  }

  .bl-pet {
    left: 0;
    bottom: -2px;
  }

  .bl-pet img,
  .bl-pet svg {
    width: 115px;
    height: auto;
  }

  .bl-bouquet-btn {
    right: 0;
    bottom: -2px;
  }

  .bl-bouquet-btn img,
  .bl-bouquet-btn svg {
    width: 145px;
    height: auto;
  }

  .bl-nav-bar {
    top: 12px;
    left: 12px;
    right: 12px;
  }

  .bl-nav-btn {
    font-size: 0.9rem;
    padding: 7px 13px;
  }

  .bl-hearts-burst {
    right: 35px;
    bottom: 135px;
    font-size: 1.2rem;
  }
}

/* Very small phones */
@media (max-width: 380px) {
  .bl-paper {
    padding: 20px 9px 130px;
    min-height: 620px;
  }

  .bl-inner-sheet {
    padding: 14px 8px;
  }

  .bl-paragraph {
    font-size: 0.98rem;
    line-height: 1.4;
  }

  .bl-pet img,
  .bl-pet svg {
    width: 100px;
  }

  .bl-bouquet-btn img,
  .bl-bouquet-btn svg {
    width: 125px;
  }
}

        .bl-inner-sheet {
          background: rgba(255, 254, 246, 0.94);
          border-radius: 8px;
          padding: clamp(18px, 3vw, 32px) clamp(16px, 4vw, 40px);
          text-align: center;
        }

        .bl-paragraph {
          margin: 0 0 18px;
          color: #7c241b;
          font-size: clamp(1.18rem, 2.2vw, 1.65rem);
          line-height: 1.55;
          font-weight: 500;
        }

        .bl-paragraph:last-child {
          margin-bottom: 0;
        }

        .bl-pet {
          position: absolute;
          left: clamp(-6px, 1vw, 14px);
          bottom: -4px;
          z-index: 4;
          pointer-events: none;
        }

        .bl-pet img {
          max-width: 190px;
          height: auto;
          display: block;
        }

        .bl-bouquet-btn {
          position: absolute;
          right: clamp(-4px, 1vw, 14px);
          bottom: -6px;
          z-index: 5;
          border: none;
          background: transparent;
          padding: 0;
          cursor: pointer;
          transition: transform 0.2s ease;
          filter: drop-shadow(0 8px 14px rgba(110, 70, 50, 0.18));
        }

        .bl-bouquet-btn:hover {
          transform: scale(1.05) rotate(-2deg);
        }

        .bl-bouquet-btn img {
          max-width: 230px;
          height: auto;
          display: block;
        }

        .bl-hearts-burst {
          position: absolute;
          right: 68px;
          bottom: 185px;
          z-index: 6;
          font-size: 1.5rem;
          animation: bl-float 1.5s ease-out forwards;
          pointer-events: none;
        }

        .bl-nav-bar {
          position: absolute;
          top: 14px;
          left: 14px;
          right: 14px;
          display: flex;
          justify-content: space-between;
          pointer-events: none;
          z-index: 6;
        }

        .bl-nav-btn {
          pointer-events: auto;
          border: none;
          background: rgba(188, 152, 227, 0.88);
          color: #ffffff;
          font-family: 'Patrick Hand', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 999px;
          cursor: pointer;
          box-shadow: 0 3px 8px rgba(110, 70, 150, 0.2);
        }

        .bl-nav-btn:hover {
          background: #a47bd3;
        }

        @keyframes bl-float {
          0% { opacity: 0; transform: translateY(10px) scale(0.7); }
          30% { opacity: 1; transform: translateY(-10px) scale(1.1); }
          100% { opacity: 0; transform: translateY(-55px) scale(1.25); }
        }

        @media (max-width: 720px) {
          .bl-paper {
            padding: 46px 16px 175px;
          }
          .bl-pet svg, .bl-pet img {
            width: 135px;
            height: auto;
          }
          .bl-bouquet-btn svg, .bl-bouquet-btn img {
            width: 165px;
            height: auto;
          }
        }
      `}</style>

      {(onBack || onNext) && (
        <div className="bl-nav-bar">
          {onBack ? (
            <button type="button" className="bl-nav-btn" onClick={onBack}>
              ← Back
            </button>
          ) : (
            <span />
          )}
          {onNext && (
            <button type="button" className="bl-nav-btn" onClick={onNext}>
              Next →
            </button>
          )}
        </div>
      )}

      <article className="bl-paper">
        <div className="bl-inner-sheet">
          {paragraphs.map((text, index) => (
            <p key={index} className="bl-paragraph">
              {text}
            </p>
          ))}
        </div>

        <div className="bl-pet">
          {petImageSrc ? (
            <img src={petImageSrc} alt="Cute puppy with glasses" />
          ) : (
            <DachshundGlassesArt />
          )}
        </div>

        <button
          type="button"
          className="bl-bouquet-btn"
          onClick={handleBouquet}
          aria-label="Click flower bouquet surprise"
        >
          {bouquetImageSrc ? (
            <img src={bouquetImageSrc} alt="Pink tulip bouquet" />
          ) : (
            <TulipBouquetArt tagLabel={tagLabel} />
          )}
        </button>

        {sparklePop && <div className="bl-hearts-burst">💐 💖 ✨ 💕</div>}
      </article>
    </section>
  );
}

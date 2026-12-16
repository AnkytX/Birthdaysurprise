import React, { useState } from "react";

const STARS = [
  { top: "7%", left: "75%", color: "#ffd43b", size: 18, rotate: 10 },
  { top: "6%", left: "89%", color: "#c4a1ee", size: 17, rotate: -14 },
  { top: "38%", left: "19%", color: "#ffd43b", size: 18, rotate: -8 },
  { top: "39%", left: "35%", color: "#c4a1ee", size: 17, rotate: 15 },
  { top: "42%", left: "68%", color: "#a87ee0", size: 18, rotate: -12 },
  { top: "43%", left: "84%", color: "#ffd43b", size: 19, rotate: 8 },
  { top: "47%", left: "94%", color: "#a87ee0", size: 18, rotate: -10 },
  { top: "46%", left: "4%", color: "#a87ee0", size: 18, rotate: 14 },
  { top: "87%", left: "15%", color: "#a87ee0", size: 18, rotate: -10 },
  { top: "91%", left: "6%", color: "#ffd43b", size: 18, rotate: 12 },
];

const DEFAULT_TABS = ["All", "Images", "Videos", "News", "Maps", "Memories"];

const DEFAULT_MEMORIES = [
  {
    id: 1,
    title: "Coffee Date Selfies",
    caption: "Our favorite cozy cafe moment",
    bg: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
    emoji: "☕✨",
    src :"https://pub-bae15c03aeb74ac593c4ce38d7668580.r2.dev/1.jpeg"
  },
  {
    id: 2,
    title: "Heart Hands",
    caption: "Making hearts together",
    bg: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
    emoji: "🫶💛",
    src:"https://pub-bae15c03aeb74ac593c4ce38d7668580.r2.dev/2.jpeg"
  },
  {
    id: 3,
    title: "Garden Walk",
    caption: "Sunny afternoon laughs",
    bg: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
    emoji: "🌿🌸",
    src:"https://pub-bae15c03aeb74ac593c4ce38d7668580.r2.dev/3.jpeg"
  },
  {
    id: 4,
    title: "Warmest Hug",
    caption: "Never letting go",
    bg: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    emoji: "🫂❤️",
    src:"https://pub-bae15c03aeb74ac593c4ce38d7668580.r2.dev/4.jpeg"
  },
  {
    id: 5,
    title: "Festive Twins",
    caption: "Dressed up & smiling",
    bg: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    emoji: "✨🎀",
    src:"https://pub-bae15c03aeb74ac593c4ce38d7668580.r2.dev/5.jpeg"
  },
  {
    id: 6,
    title: "Matching Jhumkas",
    caption: "Little details we share",
    bg: "linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)",
    emoji: "💫🌙",
    src:"https://pub-bae15c03aeb74ac593c4ce38d7668580.r2.dev/6.jpeg"
  },
];

const LOGO_LETTERS = [
  { char: "M", color: "#4285F4" },
  { char: "e", color: "#EA4335" },
  { char: "m", color: "#FBBC05" },
  { char: "o", color: "#EA4335" },
  { char: "r", color: "#FBBC05" },
  { char: "i", color: "#34A853" },
  { char: "e", color: "#EA4335" },
  { char: "s", color: "#4285F4" },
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

function PartyPuppyArt() {
  return (
    <svg
      viewBox="0 0 180 210"
      width="140"
      height="164"
      aria-label="Cute puppy wearing a party hat"
    >
      {/* Fluffy body */}
      <ellipse cx="94" cy="168" rx="34" ry="38" fill="#c79557" />
      <ellipse cx="94" cy="176" rx="22" ry="26" fill="#dfb57d" />
      {/* Mini white flower wrap */}
      <polygon
        points="34,158 68,144 64,188 30,180"
        fill="#f3eff7"
        stroke="#d9d0e3"
        strokeWidth="1.5"
      />
      <circle cx="48" cy="144" r="9" fill="#e8c5d8" />
      <circle cx="58" cy="149" r="8" fill="#f4d8e6" />
      {/* Ears */}
      <ellipse cx="64" cy="112" rx="16" ry="24" fill="#a8763e" />
      <ellipse cx="126" cy="112" rx="16" ry="24" fill="#a8763e" />
      {/* Fluffy head */}
      <circle cx="95" cy="108" r="34" fill="#cc9b5e" />
      <ellipse cx="95" cy="118" rx="18" ry="14" fill="#dfb57d" />
      {/* Eyes & nose */}
      <circle cx="82" cy="102" r="5" fill="#1e1714" />
      <circle cx="80.5" cy="100.5" r="1.7" fill="#ffffff" />
      <circle cx="108" cy="102" r="5" fill="#1e1714" />
      <circle cx="106.5" cy="100.5" r="1.7" fill="#ffffff" />
      <ellipse cx="95" cy="113" rx="6.5" ry="4.5" fill="#1d1715" />
      {/* Party hat */}
      <polygon points="75,78 112,24 126,86" fill="#f5b6cf" />
      <line x1="86" y1="62" x2="122" y2="70" stroke="#fce2ee" strokeWidth="3" />
      <line x1="98" y1="44" x2="119" y2="50" stroke="#fce2ee" strokeWidth="3" />
      <circle cx="112" cy="22" r="7" fill="#fff0f6" />
    </svg>
  );
}

/**
 * Google-inspired "Memories" photo grid screen with search bar, tabs, lightbox, and Next button.
 */
export default function MemoriesGallery({
  searchQuery = "Moments of us ❤️",
  memories = DEFAULT_MEMORIES,
  mascotSrc = "",
  onSearchChange,
  onBack,
  onNext,
}) {
  const [query, setQuery] = useState(searchQuery);
  const [activeTab, setActiveTab] = useState("Memories");
  const [selectedMemory, setSelectedMemory] = useState(null);

  const filteredMemories = memories.filter((item) => {
    const cleanQuery = query.replace(/❤️/g, "").trim().toLowerCase();
    if (!cleanQuery || cleanQuery === "moments of us") return true;
    return (
      (item.title && item.title.toLowerCase().includes(cleanQuery)) ||
      (item.caption && item.caption.toLowerCase().includes(cleanQuery))
    );
  });

  const handleQueryInput = (e) => {
    setQuery(e.target.value);
    if (onSearchChange) onSearchChange(e.target.value);
  };

  return (
    <section className="mg-wrapper" aria-label="Memories gallery">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&display=swap');

      .mg-wrapper {
  box-sizing: border-box;
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 65px 16px 90px;
  overflow-x: hidden;
  font-family: 'Fredoka', Arial, sans-serif;
  background: linear-gradient(135deg, #fff0f5, #ffe4ed, #fff5f8);
}
  /* Tablet */
@media (max-width: 900px) {
  .mg-main {
    width: 100%;
  }

  .mg-grid {
    width: min(700px, 95%);
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .mg-search-bar {
    width: 95%;
  }

  .mg-tabs {
    width: 95%;
  }

  .mg-mascot {
    left: 5px;
  }

  .mg-mascot svg,
  .mg-mascot img {
    width: 110px;
    height: auto;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .mg-wrapper {
    padding: 65px 12px 100px;
    min-height: 100svh;
  }

  .mg-main {
    width: 100%;
  }

  .mg-logo {
    font-size: 2.8rem;
    margin: 5px 0 18px;
  }

  /* Search bar */
  .mg-search-bar {
    width: 100%;
    height: 46px;
    padding: 0 12px;
    gap: 9px;
  }

  .mg-search-bar svg {
    flex-shrink: 0;
    width: 17px;
    height: 17px;
  }

  .mg-search-input {
    min-width: 0;
    width: 100%;
    font-size: 0.95rem;
  }

  /* Tabs */
  .mg-tabs {
    width: 100%;
    display: flex;
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    overflow-y: hidden;
    gap: 16px;
    padding: 5px 2px 12px;
    margin: 12px 0 15px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .mg-tabs::-webkit-scrollbar {
    display: none;
  }

  .mg-tab {
    flex: 0 0 auto;
    white-space: nowrap;
    font-size: 0.9rem;
    padding: 6px 3px 8px;
  }

  /* Photo grid */
  .mg-grid {
    width: 100%;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .mg-card {
    width: 100%;
    aspect-ratio: 1 / 1;
    border-radius: 9px;
  }

  .mg-placeholder-emoji {
    font-size: 1.7rem;
  }

  .mg-placeholder-title {
    font-size: 0.85rem;
  }

  /* Decorations */
  .mg-corner {
    width: 120px;
    height: 120px;
    opacity: 0.65;
  }

  .mg-star {
    transform: scale(0.75);
  }

  /* Puppy */
  .mg-mascot {
    left: 2px;
    bottom: 0;
  }

  .mg-mascot svg,
  .mg-mascot img {
    width: 90px;
    height: auto;
  }

  /* Next button */
  .mg-next-arrow {
    right: 12px;
    bottom: 12px;
    width: 48px;
    height: 48px;
  }

  .mg-next-arrow svg {
    width: 36px;
    height: 36px;
  }

  /* Back button */
  .mg-back-btn {
    top: 12px;
    left: 12px;
    font-size: 0.85rem;
    padding: 7px 13px;
  }

  /* Image popup */
  .mg-modal-backdrop {
    padding: 14px;
  }

  .mg-modal {
    width: 100%;
    max-width: 420px;
    border-radius: 14px;
  }

  .mg-modal-media {
    aspect-ratio: 4 / 3;
  }

  .mg-modal-body {
    padding: 14px 15px 18px;
  }

  .mg-modal-title {
    font-size: 1.1rem;
  }

  .mg-modal-caption {
    font-size: 0.9rem;
  }
}

/* Very small phones */
@media (max-width: 380px) {
  .mg-wrapper {
    padding-left: 9px;
    padding-right: 9px;
  }

  .mg-logo {
    font-size: 2.4rem;
  }

  .mg-grid {
    gap: 9px;
  }

  .mg-card {
    border-radius: 7px;
  }

  .mg-search-bar {
    gap: 7px;
    padding: 0 9px;
  }

  .mg-search-input {
    font-size: 0.85rem;
  }

  .mg-mascot svg,
  .mg-mascot img {
    width: 75px;
  }

  .mg-next-arrow {
    width: 42px;
    height: 42px;
  }
}

        .mg-corner {
          position: absolute;
          width: clamp(170px, 26vw, 320px);
          height: clamp(150px, 24vw, 300px);
          background:
            radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.35), transparent 60%),
            linear-gradient(135deg, #dcc3fa 0%, #c6a0ec 100%);
          pointer-events: none;
          z-index: 1;
        }

        .mg-corner-tl {
          top: 0;
          left: 0;
          clip-path: polygon(0 0, 100% 0, 72% 24%, 46% 44%, 22% 74%, 0 100%);
        }

        .mg-corner-br {
          bottom: 0;
          right: 0;
          clip-path: polygon(100% 0, 74% 30%, 50% 56%, 22% 82%, 0 100%, 100% 100%);
        }

        .mg-star {
          position: absolute;
          pointer-events: none;
          z-index: 2;
        }

        .mg-main {
          position: relative;
          z-index: 4;
          width: min(860px, 95vw);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .mg-logo {
          margin: 4px 0 14px;
          font-size: clamp(2.6rem, 5.5vw, 4.1rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          user-select: none;
        }

        .mg-search-bar {
          width: min(740px, 92vw);
          height: 50px;
          background: #ffffff;
          border: 1.5px solid #cfd3d9;
          border-radius: 999px;
          display: flex;
          align-items: center;
          padding: 0 18px;
          gap: 12px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
        }

        .mg-search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 1.15rem;
          font-family: inherit;
          color: #3c4043;
          background: transparent;
        }

        .mg-tabs {
          width: min(720px, 92vw);
          display: flex;
          justify-content: space-around;
          gap: 10px;
          margin: 12px 0 18px;
          flex-wrap: wrap;
        }

        .mg-tab {
          border: none;
          background: transparent;
          padding: 6px 10px 8px;
          font-family: inherit;
          font-size: 1rem;
          font-weight: 600;
          color: #3c4043;
          cursor: pointer;
          border-bottom: 3px solid transparent;
          transition: color 0.15s ease, border-color 0.15s ease;
        }

        .mg-tab.active {
          color: #e35d35;
          border-bottom-color: #e35d35;
        }

        .mg-grid {
          width: min(740px, 92vw);
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px 22px;
        }

        .mg-card {
          position: relative;
          aspect-ratio: 4 / 3;
          border: none;
          padding: 0;
          border-radius: 4px;
          overflow: hidden;
          cursor: pointer;
          background: #ffffff;
          box-shadow: 0 6px 16px rgba(85, 65, 110, 0.14);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .mg-card:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 12px 22px rgba(85, 65, 110, 0.22);
        }

        .mg-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .mg-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 12px;
          color: #ffffff;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.22);
        }

        .mg-placeholder-emoji {
          font-size: 2rem;
          margin-bottom: 6px;
        }

        .mg-placeholder-title {
          font-size: 0.95rem;
          font-weight: 700;
          text-align: center;
        }

        .mg-mascot {
          position: absolute;
          left: clamp(6px, 1.5vw, 24px);
          bottom: -4px;
          z-index: 4;
          pointer-events: none;
        }

        .mg-mascot img {
          max-width: 145px;
          height: auto;
          display: block;
        }

        .mg-next-arrow {
          position: absolute;
          right: clamp(16px, 3vw, 38px);
          bottom: clamp(14px, 3vw, 28px);
          z-index: 5;
          width: 64px;
          height: 64px;
          border: none;
          background: transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.18s ease;
        }

        .mg-next-arrow:hover {
          transform: translateX(4px) scale(1.08);
        }

        .mg-back-btn {
          position: absolute;
          top: 16px;
          left: 16px;
          z-index: 6;
          border: none;
          background: rgba(255, 255, 255, 0.9);
          color: #7c56b8;
          font-family: inherit;
          font-size: 0.95rem;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 999px;
          cursor: pointer;
          box-shadow: 0 3px 10px rgba(100, 70, 140, 0.15);
        }

        .mg-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 50;
          background: rgba(28, 20, 42, 0.72);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .mg-modal {
          background: #ffffff;
          border-radius: 14px;
          max-width: 520px;
          width: 100%;
          overflow: hidden;
          box-shadow: 0 20px 44px rgba(0, 0, 0, 0.35);
          text-align: center;
        }

        .mg-modal-media {
          width: 100%;
          aspect-ratio: 4 / 3;
        }

        .mg-modal-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .mg-modal-body {
          padding: 16px 20px 20px;
          color: #3c4043;
        }

        .mg-modal-title {
          margin: 0 0 6px;
          font-size: 1.25rem;
        }

        .mg-modal-caption {
          margin: 0 0 14px;
          color: #666b70;
        }

        .mg-modal-close {
          border: none;
          background: #bc98e3;
          color: #ffffff;
          font-family: inherit;
          font-weight: 700;
          padding: 8px 22px;
          border-radius: 999px;
          cursor: pointer;
        }

        @media (max-width: 720px) {
          .mg-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
          .mg-mascot {
            display: none;
          }
        }
      `}</style>

      <div className="mg-corner mg-corner-tl" aria-hidden="true" />
      <div className="mg-corner mg-corner-br" aria-hidden="true" />

      {STARS.map((star, idx) => (
        <div
          key={idx}
          className="mg-star"
          style={{
            top: star.top,
            left: star.left,
            transform: `rotate(${star.rotate}deg)`,
          }}
        >
          <StarIcon color={star.color} size={star.size} />
        </div>
      ))}

      {onBack && (
        <button type="button" className="mg-back-btn" onClick={onBack}>
          ← Back
        </button>
      )}

      <div className="mg-main">
        <h1 className="mg-logo" aria-label="Memories">
          {LOGO_LETTERS.map((item, idx) => (
            <span key={idx} style={{ color: item.color }}>
              {item.char}
            </span>
          ))}
        </h1>

        <div className="mg-search-bar">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5f6368"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            className="mg-search-input"
            value={query}
            onChange={handleQueryInput}
            aria-label="Search memories"
          />
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="9" y="3" width="6" height="11" rx="3" fill="#4285F4" />
            <path
              d="M6 11a6 6 0 0 0 12 0"
              fill="none"
              stroke="#EA4335"
              strokeWidth="2"
            />
            <line
              x1="12"
              y1="17"
              x2="12"
              y2="21"
              stroke="#34A853"
              strokeWidth="2"
            />
          </svg>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="6" width="18" height="13" rx="3" fill="#4285F4" />
            <circle cx="12" cy="12.5" r="3.2" fill="#ffffff" />
            <rect x="8" y="4" width="8" height="3" rx="1" fill="#FBBC05" />
          </svg>
        </div>

        <nav className="mg-tabs" aria-label="Memory categories">
          {DEFAULT_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`mg-tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="mg-grid">
          {filteredMemories.map((item) => (
            <button
              key={item.id}
              type="button"
              className="mg-card"
              onClick={() => setSelectedMemory(item)}
              aria-label={`View ${item.title || "memory"}`}
            >
              {item.src ? (
                <img src={item.src} alt={item.title || "Memory photo"} />
              ) : (
                <div className="mg-placeholder" style={{ background: item.bg }}>
                  <span className="mg-placeholder-emoji">
                    {item.emoji || "📸"}
                  </span>
                  <span className="mg-placeholder-title">{item.title}</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mg-mascot">
        {mascotSrc ? (
          <img src={mascotSrc} alt="Cute puppy in party hat" />
        ) : (
          <PartyPuppyArt />
        )}
      </div>

      <button
        type="button"
        className="mg-next-arrow"
        onClick={() => onNext && onNext()}
        aria-label="Next screen"
      >
        <svg
          width="46"
          height="46"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f7e36b"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 5 16 12 9 19" />
        </svg>
      </button>

      {selectedMemory && (
        <div
          className="mg-modal-backdrop"
          onClick={() => setSelectedMemory(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="mg-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mg-modal-media">
              {selectedMemory.src ? (
                <img
                  src={selectedMemory.src}
                  alt={selectedMemory.title || "Memory"}
                />
              ) : (
                <div
                  className="mg-placeholder"
                  style={{ background: selectedMemory.bg }}
                >
                  <span
                    className="mg-placeholder-emoji"
                    style={{ fontSize: "3.2rem" }}
                  >
                    {selectedMemory.emoji || "📸"}
                  </span>
                  <span
                    className="mg-placeholder-title"
                    style={{ fontSize: "1.3rem" }}
                  >
                    {selectedMemory.title}
                  </span>
                </div>
              )}
            </div>
            <div className="mg-modal-body">
              <h2 className="mg-modal-title">{selectedMemory.title}</h2>
              {selectedMemory.caption && (
                <p className="mg-modal-caption">{selectedMemory.caption}</p>
              )}
              <button
                type="button"
                className="mg-modal-close"
                onClick={() => setSelectedMemory(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

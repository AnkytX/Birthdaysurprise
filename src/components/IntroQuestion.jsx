import { useState } from "react";
import { useNavigate } from "react-router-dom";

const STARS = [
  { top: "6%", left: "30%", color: "#a87ee0", size: 18, rotate: -10 },
  { top: "6%", left: "48%", color: "#ffd43b", size: 19, rotate: 12 },
  { top: "7%", left: "58%", color: "#a87ee0", size: 18, rotate: -15 },
  { top: "10%", left: "75%", color: "#ffd43b", size: 19, rotate: 8 },
  { top: "6%", left: "90%", color: "#c4a1ee", size: 18, rotate: 14 },
  { top: "38%", left: "19%", color: "#ffd43b", size: 19, rotate: -8 },
  { top: "39%", left: "35%", color: "#c4a1ee", size: 18, rotate: 18 },
  { top: "41%", left: "68%", color: "#a87ee0", size: 19, rotate: -14 },
  { top: "43%", left: "85%", color: "#ffd43b", size: 19, rotate: 10 },
  { top: "46%", left: "95%", color: "#a87ee0", size: 18, rotate: -6 },
  { top: "46%", left: "4%", color: "#a87ee0", size: 18, rotate: 15 },
  { top: "64%", left: "15%", color: "#a87ee0", size: 19, rotate: -12 },
  { top: "62%", left: "30%", color: "#ffd43b", size: 19, rotate: 9 },
  { top: "60%", left: "79%", color: "#a87ee0", size: 18, rotate: 16 },
  { top: "87%", left: "6%", color: "#ffd43b", size: 19, rotate: -10 },
  { top: "90%", left: "16%", color: "#a87ee0", size: 17, rotate: 12 },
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

function DefaultPuppyBeretArt() {
  return (
    <svg
      viewBox="0 0 260 220"
      width="240"
      height="205"
      aria-label="Cute golden puppy wearing a beret holding pink roses"
    >
      {/* Body */}
      <path
        d="M84 210 C82 155, 92 135, 118 135 C144 135, 158 155, 160 210 Z"
        fill="#e8c88f"
      />
      {/* Ears */}
      <ellipse
        cx="75"
        cy="112"
        rx="18"
        ry="34"
        transform="rotate(14 75 112)"
        fill="#d6ad6d"
      />
      <ellipse
        cx="163"
        cy="114"
        rx="18"
        ry="34"
        transform="rotate(-14 163 114)"
        fill="#d6ad6d"
      />
      {/* Head */}
      <ellipse cx="119" cy="105" rx="44" ry="41" fill="#efd29c" />
      {/* Snout */}
      <ellipse cx="119" cy="120" rx="22" ry="17" fill="#f6e3be" />
      {/* Eyes */}
      <circle cx="101" cy="98" r="6" fill="#231c18" />
      <circle cx="99" cy="96" r="2" fill="#ffffff" />
      <circle cx="137" cy="98" r="6" fill="#231c18" />
      <circle cx="135" cy="96" r="2" fill="#ffffff" />
      {/* Nose */}
      <ellipse cx="119" cy="113" rx="9" ry="6.5" fill="#1e1a17" />
      {/* Happy smile & tongue */}
      <path
        d="M106 125 Q119 136 132 125"
        fill="none"
        stroke="#4a2e20"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M112 128 C112 142, 126 142, 126 128 Z" fill="#f08080" />
      {/* Teal beret */}
      <path
        d="M86 73 C84 44, 134 40, 158 66 C167 76, 162 88, 146 86 C125 83, 98 79, 86 73 Z"
        fill="#3a8694"
      />
      <path
        d="M86 73 C106 81, 134 86, 154 83"
        fill="none"
        stroke="#286470"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="126"
        y1="49"
        x2="128"
        y2="43"
        stroke="#286470"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Bouquet of pink roses */}
      <polygon points="154,185 186,185 170,214" fill="#3b5e3b" />
      <rect x="164" y="198" width="12" height="5" rx="2" fill="#f7b2c9" />
      <circle cx="152" cy="158" r="14" fill="#f7a8b8" />
      <circle cx="170" cy="150" r="15" fill="#fbc4cf" />
      <circle cx="187" cy="160" r="14" fill="#f497ab" />
      <circle cx="161" cy="172" r="14" fill="#f9b5c3" />
      <circle cx="179" cy="173" r="13" fill="#fcd1da" />
      <circle cx="170" cy="162" r="11" fill="#f2849e" />
    </svg>
  );
}

/**
 * Introductory Yes/No question screen with cute puppy mascot and playful dodge option.
 */
export default function IntroQuestion({
  questionLine1 = "Happy Birthday Sahiba 🎀",
  questionLine2 = "Wishing You Endless Happiness 💗",
  yesLabel = "Next",

  imageSrc = "",
}) {
  const navigate = useNavigate();
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [pleaText, setPleaText] = useState("");

  const handleyesClick = (e) => {
    navigate("/GiftHub");
  };

  return (
    <section className="iq-wrapper" aria-label="Introductory question">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&display=swap');

        .iq-wrapper {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 24px;
          overflow: hidden;
          font-family: 'Fredoka', 'Comic Sans MS', cursive, sans-serif;
          background: repeating-linear-gradient(
            90deg,
            #fffef5 0px,
            #fffef5 18px,
            #fff5a5 18px,
            #fff5a5 36px
          );
          text-align: center;
          user-select: none;
        }

        .iq-corner {
          position: absolute;
          width: clamp(180px, 28vw, 340px);
          height: clamp(160px, 26vw, 320px);
          background:
            radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.35), transparent 60%),
            linear-gradient(135deg, #dcc3fa 0%, #c6a0ec 100%);
          pointer-events: none;
          z-index: 1;
        }

        .iq-corner-tl {
          top: 0;
          left: 0;
          clip-path: polygon(0 0, 100% 0, 72% 24%, 46% 44%, 22% 74%, 0 100%);
        }

        .iq-corner-br {
          bottom: 0;
          right: 0;
          clip-path: polygon(100% 0, 74% 30%, 50% 56%, 22% 82%, 0 100%, 100% 100%);
        }

        .iq-star {
          position: absolute;
          pointer-events: none;
          z-index: 2;
        }

        .iq-content {
          position: relative;
          z-index: 4;
          max-width: 820px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

      .iq-heading {
  font-family: 'Pacifico', cursive;
  margin: 0 0 22px;
  color: #ff4f9a;
  font-size: clamp(2.2rem, 5vw, 4rem);
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: 1px;
  text-shadow:
    2px 3px 0 #ffd1e6,
    0 5px 15px rgba(255, 79, 154, 0.3);
  animation: birthdayPop 1s ease;
}

.iq-heading br {
  display: block;
  content: "";
  margin-bottom: 8px;
}

        .iq-mascot {
          margin: 4px 0 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .iq-mascot img {
          max-width: 240px;
          max-height: 210px;
          object-fit: contain;
        }

        .iq-plea {
          min-height: 22px;
          margin-bottom: 10px;
          color: #9263c8;
          font-size: 1rem;
          font-weight: 600;
        }

        .iq-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 28px;
          flex-wrap: wrap;
        }

        .iq-btn {
          min-width: 175px;
          padding: 14px 36px;
          border: none;
          border-radius: 999px;
          background: #bc98e3;
          color: #ffffff;
          font-family: 'Fredoka', sans-serif;
          font-size: clamp(1.6rem, 2.8vw, 2.25rem);
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 6px 0 #a37dcf, 0 10px 20px rgba(135, 92, 184, 0.2);
          transition: transform 0.18s ease, background-color 0.15s ease, box-shadow 0.15s ease;
        }

        .iq-btn span {
          border-bottom: 3.5px solid #ffffff;
          padding-bottom: 1px;
        }

        .iq-btn:hover {
          background: #af87dc;
          transform: translateY(-3px) scale(1.03);
        }

        .iq-btn:active {
          transform: translateY(3px);
          box-shadow: 0 3px 0 #a37dcf;
        }


/* Better sizing */
.iq-wrapper,
.iq-wrapper * {
  box-sizing: border-box;
}

.iq-wrapper {
  min-height: 100vh;
  min-height: 100svh;
  width: 100%;
}

/* Tablet */
@media (max-width: 900px) {
  .iq-content {
    width: 100%;
    max-width: 700px;
  }

  .iq-heading {
    font-size: clamp(2.2rem, 5vw, 3.2rem);
  }

  .iq-mascot svg,
  .iq-mascot img {
    width: 210px;
    height: auto;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .iq-wrapper {
    min-height: 100svh;
    padding: 65px 18px 35px;
    justify-content: center;
  }

  .iq-content {
    width: 100%;
    max-width: 100%;
  }

  /* Birthday heading */
  .iq-heading {
    font-size: clamp(1.8rem, 7vw, 2.5rem);
    line-height: 1.4;
    letter-spacing: 0;
    margin: 0 0 18px;
    padding: 0 5px;
  }

  .iq-heading br {
    margin-bottom: 5px;
  }

  /* Puppy */
  .iq-mascot {
    margin: 5px 0 15px;
    width: 100%;
  }

  .iq-mascot svg,
  .iq-mascot img {
    width: min(210px, 65vw);
    height: auto;
    max-height: 190px;
    object-fit: contain;
  }

  /* Plea text */
  .iq-plea {
    min-height: 25px;
    font-size: 0.9rem;
    margin-bottom: 12px;
    padding: 0 8px;
  }

  /* Button */
  .iq-actions {
    width: 100%;
    gap: 16px;
  }

  .iq-btn {
    min-width: 150px;
    padding: 12px 30px;
    font-size: 1.6rem;
  }

  /* Background decorations */
  .iq-corner {
    width: 125px;
    height: 125px;
    opacity: 0.7;
  }

  .iq-star {
    transform-origin: center;
  }
}

/* Small phones */
@media (max-width: 380px) {
  .iq-wrapper {
    padding: 55px 12px 25px;
  }

  .iq-heading {
    font-size: 1.75rem;
    line-height: 1.45;
  }

  .iq-mascot svg,
  .iq-mascot img {
    width: 175px;
    max-height: 165px;
  }

  .iq-btn {
    min-width: 135px;
    padding: 11px 26px;
    font-size: 1.4rem;
  }

  .iq-plea {
    font-size: 0.85rem;
  }
}

/* Short mobile screens */
@media (max-height: 650px) and (max-width: 600px) {
  .iq-wrapper {
    padding-top: 45px;
    padding-bottom: 20px;
  }

  .iq-heading {
    font-size: 1.7rem;
    margin-bottom: 8px;
  }

  .iq-mascot {
    margin: 0 0 8px;
  }

  .iq-mascot svg,
  .iq-mascot img {
    width: 140px;
    max-height: 130px;
  }

  .iq-plea {
    margin-bottom: 5px;
  }
}

      `}</style>

      <div className="iq-corner iq-corner-tl" aria-hidden="true" />
      <div className="iq-corner iq-corner-br" aria-hidden="true" />

      {STARS.map((star, idx) => (
        <div
          key={idx}
          className="iq-star"
          style={{
            top: star.top,
            left: star.left,
            transform: `rotate(${star.rotate}deg)`,
          }}
        >
          <StarIcon color={star.color} size={star.size} />
        </div>
      ))}

      <div className="iq-content">
        <h1 className="iq-heading">
          {questionLine1}
          <br />
          {questionLine2}
        </h1>

        <div className="iq-mascot">
          {imageSrc ? (
            <img src={imageSrc} alt="Cute puppy" />
          ) : (
            <DefaultPuppyBeretArt />
          )}
        </div>

        <div className="iq-plea" aria-live="polite">
          {pleaText}
        </div>

        <div className="iq-actions">
          <button type="button" className="iq-btn" onClick={handleyesClick}>
            <span>{yesLabel}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const STARS = [
  { top: "12%", left: "6%", color: "#ffca28", size: 18, rotate: -12 },
  { top: "8%", left: "34%", color: "#ff9e64", size: 17, rotate: 18 },
  { top: "20%", left: "18%", color: "#00a896", size: 15, rotate: 8 },
  { top: "22%", left: "45%", color: "#ffb3c6", size: 14, rotate: -20 },
  { top: "48%", left: "4%", color: "#ffc2d1", size: 16, rotate: 15 },
  { top: "62%", left: "49%", color: "#0096ff", size: 18, rotate: -8 },
  { top: "83%", left: "10%", color: "#0096ff", size: 20, rotate: 10 },
  { top: "85%", left: "24%", color: "#ffd60a", size: 17, rotate: -15 },
  { top: "10%", left: "60%", color: "#ffb3c6", size: 15, rotate: 20 },
  { top: "7%", left: "93%", color: "#ff8fa3", size: 18, rotate: -10 },
  { top: "44%", left: "56%", color: "#ffb3c6", size: 15, rotate: 12 },
  { top: "72%", left: "57%", color: "#ffb3c6", size: 16, rotate: -18 },
  { top: "82%", left: "92%", color: "#ff8fa3", size: 17, rotate: 14 },
];

const KEYPAD_KEYS = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "*",
  "0",
  "#",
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

function DefaultSnoopyArt() {
  return (
    <svg
      viewBox="0 0 220 220"
      width="100%"
      height="100%"
      aria-label="Cute puppy with flowers"
    >
      <defs>
        <radialGradient id="ps-sky" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#f3f9ff" />
          <stop offset="100%" stopColor="#d9ebdc" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="108" fill="url(#ps-sky)" />
      {/* Grass */}
      <ellipse cx="110" cy="196" rx="95" ry="26" fill="#cde3be" />
      {/* Mini easel on right */}
      <line
        x1="160"
        y1="108"
        x2="148"
        y2="175"
        stroke="#b98b63"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="186"
        y1="108"
        x2="196"
        y2="175"
        stroke="#b98b63"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect
        x="148"
        y="96"
        width="44"
        height="46"
        rx="3"
        fill="#fffdf8"
        stroke="#c7a17a"
        strokeWidth="2.5"
      />
      <circle cx="170" cy="119" r="9" fill="#ffd166" />
      <circle cx="160" cy="114" r="5" fill="#f7a8c4" />
      <circle cx="180" cy="114" r="5" fill="#f7a8c4" />
      <circle cx="170" cy="107" r="5" fill="#ffffff" stroke="#e5e5e5" />
      {/* Record player on left */}
      <rect x="16" y="136" width="38" height="22" rx="4" fill="#9c6644" />
      <ellipse cx="35" cy="136" rx="16" ry="5" fill="#3a3a3a" />
      <path
        d="M26 122 C24 110, 42 108, 44 120"
        fill="none"
        stroke="#c96480"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Puppy body */}
      <ellipse
        cx="105"
        cy="154"
        rx="22"
        ry="26"
        fill="#ffffff"
        stroke="#222"
        strokeWidth="2.5"
      />
      {/* Puppy legs */}
      <ellipse
        cx="89"
        cy="176"
        rx="13"
        ry="7"
        fill="#ffffff"
        stroke="#222"
        strokeWidth="2.5"
      />
      <ellipse
        cx="117"
        cy="177"
        rx="14"
        ry="7"
        fill="#ffffff"
        stroke="#222"
        strokeWidth="2.5"
      />
      {/* Collar */}
      <rect x="94" y="130" width="22" height="5" rx="2" fill="#222" />
      {/* Puppy head */}
      <path
        d="M84 108 C72 102, 72 82, 92 78 C110 74, 134 80, 138 102 C142 120, 126 132, 108 131 C94 130, 88 120, 84 108 Z"
        fill="#ffffff"
        stroke="#222"
        strokeWidth="2.5"
      />
      {/* Black floppy ear */}
      <ellipse
        cx="128"
        cy="114"
        rx="9"
        ry="17"
        transform="rotate(-12 128 114)"
        fill="#1d1d1d"
      />
      {/* Nose & happy eye */}
      <circle cx="78" cy="95" r="5.5" fill="#1d1d1d" />
      <path
        d="M104 96 Q110 91 116 96"
        fill="none"
        stroke="#1d1d1d"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M90 116 Q100 123 110 117"
        fill="none"
        stroke="#1d1d1d"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Little yellow bird on head */}
      <ellipse
        cx="116"
        cy="70"
        rx="8"
        ry="6"
        fill="#ffd43b"
        stroke="#222"
        strokeWidth="1.8"
      />
      <polygon points="124,68 130,70 124,72" fill="#ff9f1c" />
      {/* Bouquet of pink lilies */}
      <line
        x1="88"
        y1="145"
        x2="72"
        y2="112"
        stroke="#4f8f56"
        strokeWidth="3"
      />
      <line
        x1="92"
        y1="145"
        x2="88"
        y2="108"
        stroke="#4f8f56"
        strokeWidth="3"
      />
      <line
        x1="96"
        y1="145"
        x2="102"
        y2="118"
        stroke="#4f8f56"
        strokeWidth="3"
      />
      <circle
        cx="70"
        cy="110"
        r="10"
        fill="#f9c6d7"
        stroke="#d97b9a"
        strokeWidth="1.5"
      />
      <circle
        cx="88"
        cy="104"
        r="11"
        fill="#fbd5e2"
        stroke="#d97b9a"
        strokeWidth="1.5"
      />
      <circle
        cx="101"
        cy="118"
        r="9"
        fill="#f7b2c9"
        stroke="#d97b9a"
        strokeWidth="1.5"
      />
      <circle
        cx="62"
        cy="122"
        r="8"
        fill="#fbd5e2"
        stroke="#d97b9a"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/**
 * Passcode lock screen component with scalloped photo frame and torn-paper keypad panel.
 */
export default function PasscodeScreen({
  correctPasscode = "143",
  title = "Enter a passcode",
  avatarSrc = "",
  onUnlock,
  onWrongPasscode,
}) {
  const navigate = useNavigate();
  const maxLength = correctPasscode.length;
  const [code, setCode] = useState("");
  const [errorShake, setErrorShake] = useState(false);
  const [statusText, setStatusText] = useState("");

  const verifyCode = useCallback(
    (nextCode) => {
      if (nextCode === correctPasscode) {
        setStatusText("Unlocked!");

        setTimeout(() => {
          navigate("/IntroQuestion");
        }, 250);
      } else {
        setErrorShake(true);
        setStatusText("Oops, try again!");
        if (onWrongPasscode) onWrongPasscode(nextCode);
        setTimeout(() => {
          setErrorShake(false);
          setCode("");
        }, 520);
      }
    },
    [correctPasscode, onUnlock, onWrongPasscode],
  );

  const handleKeyPress = useCallback(
    (key) => {
      if (errorShake) return;

      if (key === "*") {
        setCode((prev) => prev.slice(0, -1));
        setStatusText("");
        return;
      }

      if (key === "#") {
        if (code.length === maxLength) {
          verifyCode(code);
        }
        return;
      }

      if (code.length >= maxLength) return;

      const updated = code + key;
      setCode(updated);
      setStatusText("");

      if (updated.length === maxLength) {
        verifyCode(updated);
      }
    },
    [code, errorShake, maxLength, verifyCode],
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (/^[0-9]$/.test(e.key)) {
        handleKeyPress(e.key);
      } else if (e.key === "Backspace") {
        handleKeyPress("*");
      } else if (e.key === "Enter") {
        handleKeyPress("#");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKeyPress]);

  const scallopedPoints = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2;
    const cx = 150 + Math.cos(angle) * 116;
    const cy = 150 + Math.sin(angle) * 116;
    return { cx, cy };
  });

  return (
    <section className="ps-wrapper" aria-label="Passcode screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Patrick+Hand&display=swap');

        .ps-wrapper {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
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

        .ps-star {
          position: absolute;
          pointer-events: none;
          z-index: 2;
          filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.08));
        }

        .ps-left {
          flex: 1.05;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 24px;
          position: relative;
          z-index: 3;
        }

        .ps-frame {
          position: relative;
          width: min(370px, 82vw);
          aspect-ratio: 1 / 1;
          display: flex;
          align-items: center;
          justify-content: center;
          filter: drop-shadow(0 10px 22px rgba(133, 94, 179, 0.22));
        }

        .ps-frame-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .ps-avatar-circle {
          position: relative;
          width: 68%;
          height: 68%;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid #ffffff;
          background: #eef6ff;
          z-index: 2;
        }

        .ps-avatar-circle img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .ps-right {
          flex: 0.95;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 28px 40px 56px;
          background:
            radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.25), transparent 55%),
            radial-gradient(circle at 75% 75%, rgba(120, 72, 175, 0.14), transparent 50%),
            linear-gradient(155deg, #d7bbf6 0%, #c6a0ec 55%, #bb92e4 100%);
          clip-path: polygon(
            5% 0%, 100% 0%, 100% 100%, 4% 100%,
            7% 92%, 3% 83%, 6% 74%, 2% 65%,
            5% 56%, 1% 46%, 5% 37%, 2% 28%,
            6% 18%, 2% 9%
          );
          box-shadow: -8px 0 24px rgba(105, 65, 150, 0.18);
          z-index: 3;
        }

        .ps-title {
          margin: 0 0 18px;
          color: #ffffff;
          font-family: 'Patrick Hand', 'Fredoka', cursive;
          font-style: italic;
          font-size: clamp(1.5rem, 2.8vw, 2.2rem);
          font-weight: 700;
          letter-spacing: 0.03em;
          text-shadow: 0 2px 6px rgba(95, 50, 145, 0.28);
        }

        .ps-dots {
          display: flex;
          gap: 14px;
          margin-bottom: 12px;
        }

        .ps-dots.shake {
          animation: ps-shake 0.45s ease;
        }

        .ps-box {
          width: 52px;
          height: 44px;
          border: 3.5px solid #ffffff;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          font-weight: 700;
          color: #ffffff;
          background: rgba(255, 255, 255, 0.12);
          transition: transform 0.15s ease, background-color 0.2s ease;
        }

        .ps-box.filled {
          background: rgba(255, 255, 255, 0.28);
          transform: scale(1.05);
        }

        .ps-status {
          min-height: 22px;
          margin-bottom: 16px;
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
          text-shadow: 0 1px 3px rgba(80, 40, 120, 0.35);
        }

        .ps-keypad {
          display: grid;
          grid-template-columns: repeat(3, 72px);
          gap: 16px 24px;
        }

        .ps-key {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          border: none;
          background: #ffffff;
          color: #7c2314;
          font-family: 'Fredoka', sans-serif;
          font-size: 2rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 5px 0 rgba(125, 76, 173, 0.24), 0 8px 16px rgba(90, 40, 140, 0.16);
          transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.15s ease;
        }

        .ps-key span {
          display: inline-block;
          line-height: 1;
        }

        .ps-key.underlined span {
          border-bottom: 3px solid #7c2314;
          padding-bottom: 1px;
        }

        .ps-key:hover {
          background: #fff9fd;
          transform: translateY(-2px);
        }

        .ps-key:active {
          transform: translateY(3px);
          box-shadow: 0 2px 0 rgba(125, 76, 173, 0.24);
        }

        @keyframes ps-shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-10px); }
          40% { transform: translateX(10px); }
          60% { transform: translateX(-8px); }
          80% { transform: translateX(8px); }
        }

        @media (max-width: 780px) {
          .ps-wrapper {
            flex-direction: column;
          }
          .ps-right {
            clip-path: polygon(
              0% 6%, 12% 2%, 25% 5%, 38% 1%, 52% 5%, 66% 2%, 80% 6%, 92% 2%, 100% 5%,
              100% 100%, 0% 100%
            );
            padding: 48px 20px 36px;
          }
        }


        /* Responsive base */
.ps-wrapper,
.ps-wrapper * {
  box-sizing: border-box;
}

.ps-wrapper {
  min-height: 100vh;
  min-height: 100svh;
  width: 100%;
}

/* Tablet */
@media (max-width: 780px) {
  .ps-wrapper {
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    min-height: 100svh;
    overflow-x: hidden;
    overflow-y: auto;
    padding: 25px 15px 35px;
  }

  .ps-left {
    flex: none;
    width: 100%;
    padding: 15px 10px 25px;
  }

  .ps-frame {
    width: min(300px, 65vw);
  }

  .ps-right {
    flex: none;
    width: 100%;
    max-width: 480px;
    clip-path: polygon(
      0% 5%, 12% 2%, 25% 5%, 38% 1%, 52% 5%,
      66% 2%, 80% 6%, 92% 2%, 100% 5%,
      100% 100%, 0% 100%
    );
    padding: 48px 20px 35px;
    border-radius: 15px;
  }

  .ps-title {
    font-size: 2rem;
    margin-bottom: 16px;
  }

  .ps-keypad {
    grid-template-columns: repeat(3, 65px);
    gap: 13px 20px;
  }

  .ps-key {
    width: 65px;
    height: 65px;
    font-size: 1.8rem;
  }
}

/* Mobile phones */
@media (max-width: 600px) {
  .ps-wrapper {
    padding: 15px 12px 25px;
    justify-content: flex-start;
  }

  .ps-left {
    padding: 5px 10px 15px;
  }

  .ps-frame {
    width: min(240px, 58vw);
  }

  .ps-avatar-circle {
    border-width: 3px;
  }

  .ps-right {
    max-width: 400px;
    padding: 42px 15px 28px;
  }

  .ps-title {
    font-size: 1.8rem;
    text-align: center;
    margin-bottom: 15px;
  }

  .ps-dots {
    gap: 12px;
    margin-bottom: 10px;
  }

  .ps-box {
    width: 46px;
    height: 42px;
    font-size: 1.5rem;
    border-width: 3px;
  }

  .ps-status {
    font-size: 0.85rem;
    margin-bottom: 12px;
  }

  .ps-keypad {
    grid-template-columns: repeat(3, 62px);
    gap: 12px 17px;
  }

  .ps-key {
    width: 62px;
    height: 62px;
    font-size: 1.7rem;
  }

  .ps-key.underlined span {
    border-bottom-width: 2px;
  }

  .ps-star svg {
    width: 13px;
    height: 13px;
  }
}

/* Small phones */
@media (max-width: 380px) {
  .ps-wrapper {
    padding: 10px 8px 20px;
  }

  .ps-frame {
    width: 190px;
  }

  .ps-left {
    padding-bottom: 10px;
  }

  .ps-right {
    padding: 38px 10px 24px;
  }

  .ps-title {
    font-size: 1.6rem;
  }

  .ps-dots {
    gap: 9px;
  }

  .ps-box {
    width: 42px;
    height: 39px;
  }

  .ps-keypad {
    grid-template-columns: repeat(3, 56px);
    gap: 11px 14px;
  }

  .ps-key {
    width: 56px;
    height: 56px;
    font-size: 1.5rem;
  }
}

/* Short mobile screens */
@media (max-height: 700px) and (max-width: 600px) {
  .ps-wrapper {
    padding-top: 8px;
  }

  .ps-frame {
    width: 155px;
  }

  .ps-left {
    padding: 0 5px 8px;
  }

  .ps-right {
    padding-top: 35px;
    padding-bottom: 20px;
  }

  .ps-title {
    margin-bottom: 8px;
  }

  .ps-status {
    margin-bottom: 7px;
  }

  .ps-keypad {
    gap: 8px 14px;
  }

  .ps-key {
    width: 52px;
    height: 52px;
  }
}
      `}</style>

      {STARS.map((star, idx) => (
        <div
          key={idx}
          className="ps-star"
          style={{
            top: star.top,
            left: star.left,
            transform: `rotate(${star.rotate}deg)`,
          }}
        >
          <StarIcon color={star.color} size={star.size} />
        </div>
      ))}

      <div className="ps-left">
        <div className="ps-frame">
          <svg
            className="ps-frame-svg"
            viewBox="0 0 300 300"
            aria-hidden="true"
          >
            {scallopedPoints.map((pt, i) => (
              <circle key={i} cx={pt.cx} cy={pt.cy} r="28" fill="#c7a9eb" />
            ))}
            <circle cx="150" cy="150" r="122" fill="#c7a9eb" />
            <circle
              cx="150"
              cy="150"
              r="108"
              fill="none"
              stroke="#e4d4f8"
              strokeWidth="4"
            />
          </svg>
          <div className="ps-avatar-circle">
            {avatarSrc ? (
              <img src={avatarSrc} alt="Profile illustration" />
            ) : (
              <DefaultSnoopyArt />
            )}
          </div>
        </div>
      </div>

      <div className="ps-right">
        <h1 className="ps-title">{title}</h1>

        <div
          className={`ps-dots ${errorShake ? "shake" : ""}`}
          aria-live="polite"
        >
          {Array.from({ length: maxLength }, (_, idx) => {
            const filled = idx < code.length;
            return (
              <div key={idx} className={`ps-box ${filled ? "filled" : ""}`}>
                {filled ? "*" : ""}
              </div>
            );
          })}
        </div>

        <div className="ps-status">{statusText}</div>

        <div className="ps-keypad" role="group" aria-label="Passcode keypad">
          {KEYPAD_KEYS.map((key) => {
            const isDigit = /^[0-9]$/.test(key);
            const label =
              key === "*"
                ? "Backspace"
                : key === "#"
                  ? "Submit passcode"
                  : `Digit ${key}`;
            return (
              <button
                key={key}
                type="button"
                className={`ps-key ${isDigit ? "underlined" : ""}`}
                onClick={() => handleKeyPress(key)}
                aria-label={label}
              >
                <span>{key}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

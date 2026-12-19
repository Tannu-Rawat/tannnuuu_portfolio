import { motion } from "framer-motion";

export default function StickerObject({
  type,
  className = "",
  href,
}) {
  const illustrations = {

    /* ================= NOTEBOOK ================= */

    notebook: (
      <svg viewBox="0 0 120 140" className="sticker-object__svg">
        <rect
          x="17"
          y="10"
          width="88"
          height="120"
          rx="5"
          fill="#c8b9a5"
          opacity="0.35"
        />

        <rect
          x="12"
          y="6"
          width="88"
          height="120"
          rx="5"
          fill="#f6d7d0"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <rect
          x="21"
          y="15"
          width="70"
          height="101"
          fill="#fffaf0"
          stroke="#d8c7ae"
        />

        <line x1="29" y1="43" x2="82" y2="43" stroke="#b9cbd0" />
        <line x1="29" y1="57" x2="82" y2="57" stroke="#b9cbd0" />
        <line x1="29" y1="71" x2="82" y2="71" stroke="#b9cbd0" />
        <line x1="29" y1="85" x2="82" y2="85" stroke="#b9cbd0" />

        {[22, 36, 50, 64, 78, 92, 106].map((y) => (
          <circle
            key={y}
            cx="15"
            cy={y}
            r="3"
            fill="none"
            stroke="#6b5c4d"
            strokeWidth="1.8"
          />
        ))}

        <text
          x="30"
          y="31"
          fontSize="8"
          fill="#6b5c4d"
          fontFamily="cursive"
        >
          ideas
        </text>
      </svg>
    ),


    /* ================= HEADPHONES ================= */

    headphones: (
  <a
    href="https://open.spotify.com/playlist/37i9dQZF1DX5y8xoSWyhcz"
    target="_blank"
    rel="noopener noreferrer"
    className="headphones-link"
    aria-label="Open my Spotify playlist"
  >
    <svg viewBox="0 0 140 120" className="sticker-object__svg">
      <path
        d="M28 68 C28 25 112 25 112 68"
        fill="none"
        stroke="#3a2e26"
        strokeWidth="10"
        strokeLinecap="round"
      />

      <rect
        x="20" y="61" width="25" height="38" rx="10"
        fill="#e37f97"
        stroke="#3a2e26"
        strokeWidth="2"
      />

      <rect
        x="95" y="61" width="25" height="38" rx="10"
        fill="#e37f97"
        stroke="#3a2e26"
        strokeWidth="2"
      />

      <rect
        x="25" y="67" width="15" height="25" rx="7"
        fill="#f2b5c2"
      />

      <rect
        x="100" y="67" width="15" height="25" rx="7"
        fill="#f2b5c2"
      />
    </svg>
  </a>
),


    /* ================= CAMERA ================= */

    camera: (
      <svg viewBox="0 0 150 100" className="sticker-object__svg">
        <rect
          x="15"
          y="30"
          width="120"
          height="58"
          rx="10"
          fill="#78aebf"
          stroke="#3a2e26"
          strokeWidth="2.5"
        />

        <path
          d="M38 30 L45 18 L82 18 L89 30"
          fill="#6fa8c0"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <circle
          cx="75"
          cy="59"
          r="24"
          fill="#faf3e6"
          stroke="#3a2e26"
          strokeWidth="3"
        />

        <circle
          cx="75"
          cy="59"
          r="15"
          fill="#5b6970"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <circle
          cx="75"
          cy="59"
          r="8"
          fill="#b8d8df"
        />

        <circle
          cx="116"
          cy="43"
          r="4"
          fill="#ee8467"
        />
      </svg>
    ),


    /* ================= COFFEE ================= */

    coffee: (
      <svg viewBox="0 0 120 130" className="sticker-object__svg">
        <path
          d="M48 25 C38 16 55 10 48 2"
          fill="none"
          stroke="#6b5c4d"
          strokeWidth="2"
        />

        <path
          d="M68 25 C58 16 75 10 68 2"
          fill="none"
          stroke="#6b5c4d"
          strokeWidth="2"
        />

        <path
          d="M25 35 L88 35 L82 98 Q78 110 57 110 Q36 110 31 98 Z"
          fill="#ee9b79"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <ellipse
          cx="56"
          cy="36"
          rx="31"
          ry="9"
          fill="#6b4939"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <path
          d="M87 52 C112 46 112 82 86 79"
          fill="none"
          stroke="#3a2e26"
          strokeWidth="8"
        />

        <path
          d="M88 55 C104 52 104 75 88 73"
          fill="none"
          stroke="#ee9b79"
          strokeWidth="4"
        />
      </svg>
    ),


    /* ================= PENCIL ================= */

    pencil: (
      <svg viewBox="0 0 180 55" className="sticker-object__svg">
        <rect
          x="28"
          y="16"
          width="120"
          height="23"
          rx="3"
          fill="#f1c44f"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <line x1="55" y1="17" x2="55" y2="38" stroke="#e9a735" strokeWidth="4" />
        <line x1="83" y1="17" x2="83" y2="38" stroke="#e9a735" strokeWidth="4" />
        <line x1="111" y1="17" x2="111" y2="38" stroke="#e9a735" strokeWidth="4" />

        <rect
          x="145"
          y="16"
          width="22"
          height="23"
          rx="4"
          fill="#e37f97"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <path
          d="M28 16 L4 27.5 L28 39 Z"
          fill="#e6d2ae"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <path
          d="M4 27.5 L13 24 L13 31 Z"
          fill="#3a2e26"
        />
      </svg>
    ),


    /* ================= PAPERCLIP ================= */

    paperclip: (
      <svg viewBox="0 0 70 110" className="sticker-object__svg">
        <path
          d="M35 15
             C10 15 10 45 10 62
             C10 88 30 95 43 81
             C52 71 49 55 40 49
             C30 43 24 50 25 60
             C25 70 34 74 39 68"
          fill="none"
          stroke="#6fa8c0"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    ),


    /* ================= FLOWER ================= */

    flower: (
      <svg viewBox="0 0 120 130" className="sticker-object__svg">
        <path
          d="M60 65 C58 82 60 102 54 125"
          fill="none"
          stroke="#64805a"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M58 96 C38 83 29 94 48 103"
          fill="#7f9a68"
          stroke="#3a2e26"
          strokeWidth="1.5"
        />

        <circle cx="60" cy="35" r="17" fill="#f4a0aa" />
        <circle cx="38" cy="48" r="17" fill="#e98294" />
        <circle cx="44" cy="70" r="17" fill="#f5b4bd" />
        <circle cx="76" cy="70" r="17" fill="#f4a0aa" />
        <circle cx="82" cy="48" r="17" fill="#e98294" />

        <circle
          cx="60"
          cy="53"
          r="14"
          fill="#f4c95d"
          stroke="#3a2e26"
        />
      </svg>
    ),


    /* ================= STICKY NOTE ================= */

    sticky: (
      <svg viewBox="0 0 110 110" className="sticker-object__svg">
        <path
          d="M12 10 H98 V82 L75 103 H12 Z"
          fill="#f7df82"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <path
          d="M75 82 H98 L75 103 Z"
          fill="#e9c968"
        />

        <line x1="27" y1="34" x2="83" y2="34" stroke="#b79e55" />
        <line x1="27" y1="49" x2="78" y2="49" stroke="#b79e55" />
        <line x1="27" y1="64" x2="70" y2="64" stroke="#b79e55" />

        <path
          d="M76 20 L80 27 L88 28 L82 33 L84 41 L76 37 L69 41 L71 33 L65 28 L73 27 Z"
          fill="#e37f97"
        />
      </svg>
    ),


    /* ================= PEN ================= */

    pen: (
      <svg viewBox="0 0 170 45" className="sticker-object__svg">
        <rect
          x="20"
          y="13"
          width="110"
          height="18"
          rx="7"
          fill="#78aebf"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <path
          d="M130 13 L163 22 L130 31 Z"
          fill="#d9c9a3"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <path
          d="M27 13 C17 2 17 2 12 10"
          fill="none"
          stroke="#3a2e26"
          strokeWidth="3"
        />

        <line
          x1="45"
          y1="13"
          x2="45"
          y2="31"
          stroke="#4f8292"
          strokeWidth="3"
        />
      </svg>
    ),


    /* ================= RULER ================= */

    ruler: (
      <svg viewBox="0 0 190 40" className="sticker-object__svg">
        <rect
          x="5"
          y="7"
          width="180"
          height="26"
          rx="3"
          fill="#f2d89a"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        {[20, 35, 50, 65, 80, 95, 110, 125, 140, 155, 170].map(
          (x, index) => (
            <line
              key={x}
              x1={x}
              y1="20"
              x2={x}
              y2={index % 2 === 0 ? "29" : "25"}
              stroke="#8e744c"
              strokeWidth="1.5"
            />
          )
        )}
      </svg>
    ),


    /* ================= SCISSORS ================= */

    scissors: (
      <svg viewBox="0 0 130 100" className="sticker-object__svg">
        <circle
          cx="38"
          cy="72"
          r="15"
          fill="#f29ab0"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <circle
          cx="88"
          cy="72"
          r="15"
          fill="#f29ab0"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <path
          d="M48 60 L112 15"
          stroke="#6b6b6b"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M78 60 L18 15"
          stroke="#6b6b6b"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <circle
          cx="63"
          cy="60"
          r="6"
          fill="#f4c95d"
          stroke="#3a2e26"
          strokeWidth="2"
        />
      </svg>
    ),


    /* ================= SMALL BOOK ================= */

    book: (
      <svg viewBox="0 0 110 130" className="sticker-object__svg">
        <rect
          x="15"
          y="10"
          width="80"
          height="105"
          rx="4"
          fill="#e98d83"
          stroke="#3a2e26"
          strokeWidth="2"
        />

        <rect
          x="24"
          y="20"
          width="62"
          height="80"
          fill="#fff8e9"
          stroke="#c8b79e"
        />

        <line x1="33" y1="40" x2="76" y2="40" stroke="#c5b6a0" />
        <line x1="33" y1="53" x2="76" y2="53" stroke="#c5b6a0" />
        <line x1="33" y1="66" x2="70" y2="66" stroke="#c5b6a0" />

        <text
          x="33"
          y="88"
          fontSize="10"
          fill="#e37f97"
          fontFamily="cursive"
        >
          notes
        </text>
      </svg>
    ),

     resume: (
  <svg
    viewBox="0 0 120 150"
    className="sticker-object__svg"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Paper shadow */}
    <rect
      x="10"
      y="8"
      width="100"
      height="135"
      rx="3"
      fill="#6b5c4d"
      opacity="0.18"
    />

    {/* White paper */}
    <rect
      x="6"
      y="4"
      width="100"
      height="135"
      rx="3"
      fill="#fffdf8"
      stroke="#3a2e26"
      strokeWidth="2"
    />

    {/* Folded corner */}
    <path
      d="M80 4 L106 30 L80 30 Z"
      fill="#eee5d8"
      stroke="#3a2e26"
      strokeWidth="1.5"
    />

    {/* RESUME heading */}
    <text
      x="17"
      y="28"
      fontSize="13"
      fontWeight="bold"
      fontFamily="cursive"
      fill="#3a2e26"
    >
      RESUME
    </text>

    {/* Pink underline */}
    <line
      x1="17"
      y1="35"
      x2="88"
      y2="35"
      stroke="#e37f97"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Fake resume text */}
    <line x1="17" y1="50" x2="91" y2="50" stroke="#aaa098" />
    <line x1="17" y1="59" x2="82" y2="59" stroke="#aaa098" />

    <line x1="17" y1="73" x2="91" y2="73" stroke="#aaa098" />
    <line x1="17" y1="82" x2="76" y2="82" stroke="#aaa098" />

    <line x1="17" y1="96" x2="88" y2="96" stroke="#aaa098" />
    <line x1="17" y1="105" x2="82" y2="105" stroke="#aaa098" />

    <line x1="17" y1="119" x2="65" y2="119" stroke="#aaa098" />

    {/* Tiny decorative star */}
    <path
      d="M88 112
         L90 117
         L95 117
         L91 120
         L93 125
         L88 122
         L84 125
         L85 120
         L81 117
         L86 117 Z"
      fill="#f2c95c"
    />
  </svg>
),


    /* ================= PHONE ================= */

    phone: (
      <svg viewBox="0 0 80 130" className="sticker-object__svg">
        <rect
          x="12"
          y="5"
          width="56"
          height="120"
          rx="10"
          fill="#3e4146"
          stroke="#28282b"
          strokeWidth="3"
        />

        <rect
          x="18"
          y="18"
          width="44"
          height="90"
          rx="4"
          fill="#b8d8df"
        />

        <circle
          cx="40"
          cy="116"
          r="4"
          fill="#d9c9a3"
        />

        <circle
          cx="40"
          cy="12"
          r="2"
          fill="#d9c9a3"
        />
      </svg>
    ),
  };

  const illustration = illustrations[type];

  if (!illustration) return null;

  return (
  <motion.div
    className={`sticker-object ${className}`}
    whileHover={{
      y: -3,
      rotate: 2,
      scale: 1.04,
    }}
    transition={{
      type: "spring",
      stiffness: 300,
      damping: 18,
    }}
  >
    {href ? (
      <a
        href={'https://drive.google.com/file/d/1hhCYiZK4bnfEhTnTzD3OETSDe04-FHNy/view?usp=sharing'}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open resume"
        style={{
          display: "block",
          cursor: "pointer",
        }}
      >
        {illustration}
      </a>
    ) : (
      illustration
    )}
  </motion.div>
);
}
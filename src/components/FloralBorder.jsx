
export default function FloralBorder() {
  const Flower = ({ x, y, scale = 1 }) => (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Layered peony petals */}
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse
          key={i}
          cx="0"
          cy="-10"
          rx="6"
          ry="11"
          transform={`rotate(${i * 36})`}
          fill="#f9c5d3"
          fillOpacity="0.5"
          stroke="#bd6686"
          strokeWidth="0.8"
        />
      ))}
      <circle
        r="5.5"
        fill="#f5b0c4"
        stroke="#bd6686"
        strokeWidth="0.8"
      />
      {Array.from({ length: 7 }, (_, i) => (
        <circle
          key={i}
          cx={Math.cos((i * Math.PI * 2) / 7) * 2.5}
          cy={Math.sin((i * Math.PI * 2) / 7) * 2.5}
          r="0.8"
          fill="#a95978"
        />
      ))}
    </g>
  );

  const Leaf = ({ x, y, rotate = 0, scale = 0.8 }) => (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Stem connecting leaf to vine */}
      <path
        d="M0 0 Q-5 -3 -10 -7"
        fill="none"
        stroke="#71896e"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Leaf */}
      <path
        d="M-10 -7 C-22 -19 -34 -12 -27 -3 C-22 3 -14 -1 -10 -7Z"
        fill="#a9b99a"
        fillOpacity="0.6"
        stroke="#71896e"
        strokeWidth="0.8"
      />

      {/* Leaf vein */}
      <path
        d="M-10 -7 L-27 -4"
        fill="none"
        stroke="#71896e"
        strokeWidth="0.7"
      />
    </g>
  );

  return (
    <svg
      className="book-cover__floral-border"
      viewBox="0 0 400 560"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="floral-pencil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c66d8c" />
          <stop offset="100%" stopColor="#f7dce4" />
        </linearGradient>
      </defs>

      {/* Inner frame */}
      <path
        d="M35 65 Q31 38 58 35
           Q200 29 340 35 Q369 37 366 65
           L365 490 Q368 520 340 523
           Q200 529 59 522 Q32 520 35 490 Z"
        fill="none"
        stroke="url(#floral-pencil)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Continuous floral vines */}
      <g
        fill="none"
        stroke="#a87979"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Top vine */}
        <path d="M48 57 C75 34 100 44 125 42 S175 39 200 43 S255 39 280 42 S330 34 353 57" />

        {/* Right vine */}
        <path d="M353 57 C374 95 352 125 358 155 S372 205 358 235 S350 280 358 310 S371 365 358 395 S350 445 353 501" />

        {/* Bottom vine */}
        <path d="M353 501 C325 527 300 512 275 517 S225 522 200 517 S150 522 125 517 S75 527 48 501" />

        {/* Left vine */}
        <path d="M48 501 C27 465 48 435 42 405 S28 355 42 325 S50 280 42 250 S28 200 42 170 S50 100 48 57" />
      </g>

      {/* TOP: 8 connected leaves */}
      <Leaf x={117} y={41} rotate={-145} />
      <Leaf x={145} y={40} rotate={35} />
      <Leaf x={175} y={41} rotate={-145} />
      <Leaf x={225} y={42} rotate={35} />
      <Leaf x={255} y={41} rotate={-145} />
      <Leaf x={275} y={41} rotate={35} />

      {/* BOTTOM: 8 connected leaves */}
      <Leaf x={117} y={517} rotate={-145} />
      <Leaf x={145} y={518} rotate={35} />
      <Leaf x={175} y={518} rotate={-145} />
      <Leaf x={225} y={518} rotate={35} />
      <Leaf x={255} y={518} rotate={-145} />
      <Leaf x={275} y={518} rotate={35} />

      {/* LEFT: 8 connected leaves */}
      <Leaf x={50} y={105} rotate={-65} />
      <Leaf x={46} y={155} rotate={115} />
      <Leaf x={37} y={205} rotate={-65} />
      <Leaf x={42} y={255} rotate={115} />
      <Leaf x={42} y={325} rotate={-65} />
      <Leaf x={38} y={375} rotate={115} />
      <Leaf x={42} y={425} rotate={-65} />
      <Leaf x={41} y={475} rotate={115} />

      {/* RIGHT: 8 connected leaves */}
      <Leaf x={362} y={105} rotate={-65} />
      <Leaf x={358} y={155} rotate={115} />
      <Leaf x={364} y={205} rotate={-65} />
      <Leaf x={352} y={255} rotate={115} />
      <Leaf x={362} y={325} rotate={-65} />
      <Leaf x={362} y={375} rotate={115} />
      <Leaf x={352} y={425} rotate={-65} />
      <Leaf x={352} y={475} rotate={115} />

      {/* Large corner peonies */}
      <Flower x={53} y={49} scale={1.55} />
      <Flower x={348} y={49} scale={1.55} />
      <Flower x={53} y={509} scale={1.55} />
      <Flower x={348} y={509} scale={1.55} />

      {/* Top connecting flowers */}
      <Flower x={105} y={40} scale={0.65} />
      <Flower x={160} y={41} scale={0.55} />
      <Flower x={240} y={41} scale={0.55} />
      <Flower x={295} y={40} scale={0.65} />

      {/* Side flowers */}
      <Flower x={42} y={180} scale={0.9} />
      <Flower x={42} y={280} scale={1.1} />
      <Flower x={42} y={400} scale={0.9} />
      <Flower x={359} y={180} scale={0.9} />
      <Flower x={359} y={280} scale={1.1} />
      <Flower x={359} y={400} scale={0.9} />

      {/* Bottom connecting flowers */}
      <Flower x={105} y={519} scale={0.65} />
      <Flower x={160} y={518} scale={0.55} />
      <Flower x={240} y={518} scale={0.55} />
      <Flower x={295} y={519} scale={0.65} />

      {/* Tiny decorative buds */}
      <g
        fill="none"
        stroke="#bd6686"
        strokeWidth="1.1"
        strokeLinecap="round"
      >
        <path d="M78 85 q4 -7 8 0 q-4 7 -8 0" />
        <path d="M323 83 q4 -7 8 0 q-4 7 -8 0" />
        <path d="M78 469 q4 -7 8 0 q-4 7 -8 0" />
        <path d="M323 469 q4 -7 8 0 q-4 7 -8 0" />
      </g>
    </svg>
  );
}

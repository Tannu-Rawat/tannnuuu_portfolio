export default function Doodle({
  kind = "note",
  text,
  style = {},
  color = "var(--ink)",
}) {
  const base = {
    position: "absolute",
    pointerEvents: "none",
    ...style,
  };

  if (kind === "note") {
    return (
      <span
        className="doodle-note"
        style={{
          ...base,
          color,
        }}
      >
        {text}
      </span>
    );
  }

  if (kind === "arrow") {
    return (
      <svg
        className="doodle-arrow"
        style={base}
        width="70"
        height="45"
        viewBox="0 0 70 45"
        fill="none"
      >
        <path
          d="M3 8 C20 2, 43 34, 64 22"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="M54 15 L65 22 L53 29"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  if (kind === "plane") {
    return (
      <svg
        className="doodle-plane"
        style={base}
        width="65"
        height="45"
        viewBox="0 0 65 45"
        fill="none"
      >
        <path
          d="M3 22 L61 3 L45 41 L31 27 Z"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <path
          d="M31 27 L61 3"
          stroke={color}
          strokeWidth="2"
        />

        <path
          d="M31 27 L27 40"
          stroke={color}
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (kind === "star") {
    return (
      <span
        className="doodle-star"
        style={{
          ...base,
          color,
        }}
      >
        ✦
      </span>
    );
  }

  if (kind === "sparkle") {
    return (
      <span
        className="doodle-sparkle"
        style={{
          ...base,
          color,
        }}
      >
        ✧
      </span>
    );
  }

  if (kind === "heart") {
    return (
      <span
        className="doodle-heart"
        style={{
          ...base,
          color,
        }}
      >
        ♡
      </span>
    );
  }

  if (kind === "flower") {
    return (
      <span
        className="doodle-flower"
        style={{
          ...base,
          color,
        }}
      >
        ✿
      </span>
    );
  }

  if (kind === "smiley") {
    return (
      <span
        className="doodle-smiley"
        style={{
          ...base,
          color,
        }}
      >
        ☺
      </span>
    );
  }

  if (kind === "music") {
    return (
      <span
        className="doodle-music"
        style={{
          ...base,
          color,
        }}
      >
        ♪
      </span>
    );
  }

  if (kind === "circle") {
    return (
      <span
        className="doodle-circle"
        style={{
          ...base,
          borderColor: color,
        }}
      />
    );
  }

  if (kind === "underline") {
    return (
      <span
        className="doodle-underline"
        style={{
          ...base,
          background: color,
        }}
      />
    );
  }

  return null;
}


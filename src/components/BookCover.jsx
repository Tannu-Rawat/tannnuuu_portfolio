import { motion } from "framer-motion";
import Doodle from "./Doodle.jsx";
import StickerObject from "./StickerObject.jsx";

export default function BookCover({
  profile,
  onOpen,
  side = "front",
}) {
  const isFront = side === "front";

  return (
    <div className="desk-scene">

      {/* ================= HANDWRITTEN NOTES ================= */}

      <Doodle
        kind="note"
        text="build."
        style={{
          top: "-3%",
          left: "5%",
          rotate: "-8deg",
        }}
        color="var(--coral)"
      />

      <Doodle
        kind="note"
        text="create."
        style={{
          top: "25%",
          right: "7%",
          rotate: "5deg",
        }}
        color="var(--sage)"
      />

      <Doodle
        kind="note"
        text="ideas everywhere"
        style={{
          top: "48%",
          right: "8%",
          rotate: "-3deg",
        }}
        color="var(--sky)"
      />

      <Doodle
        kind="note"
        text="currently learning →"
        style={{
          top: "35%",
          left: "-15%",
          rotate: "-2deg",
        }}
      />

      <Doodle
        kind="note"
        text="made with ♡"
        style={{
          bottom: "-5%",
          left: "14%",
          rotate: "4deg",
        }}
        color="var(--coral)"
      />


      {/* ================= DOODLES ================= */}

      <Doodle
        kind="star"
        style={{
          bottom: "10%",
          right: "10%",
          fontSize: "40px",
        }}
        color="var(--mustard)"
      />

      <Doodle
        kind="sparkle"
        style={{
          top: "50%",
          left: "20%",
          fontSize: "40px",
        }}
        color="var(--sky)"
      />

      <Doodle
        kind="flower"
        style={{
          bottom: "19%",
          left: "7%",
          fontSize: "40px",
        }}
        color="var(--sage)"
      />

      <Doodle
        kind="heart"
        style={{
          top: "57%",
          right: "3%",
          fontSize: "40px",
        }}
        color="var(--pink)"
      />

      <Doodle
        kind="plane"
        style={{
          top: "-2%",
          right: "3%",
        }}
        color="var(--ink)"
      />
      <Doodle
        kind="sparkle"
  style={{
    top: "30%",
    right: "-15%",
    fontSize: "40px",
  }}
  color="var(--mustard)"
/>

<Doodle
  kind="heart"
  style={{
    top: "2%",
    left: "-15%",
    fontSize: "40px",
  }}
  color="var(--pink)"
/>

<Doodle
  kind="music"
  style={{
    bottom: "45%",
    left: "-10%",
    fontSize: "40px",
  }}
  color="var(--coral)"
/>

<Doodle
  kind="star"
  style={{
    top: "-2%",
    left: "21%",
    fontSize: "40px",
  }}
  color="var(--mustard)"
/>

<Doodle
  kind="smiley"
  style={{
    top: "1%",
    right: "20%",
    fontSize: "40px",
  }}
  color="var(--sage)"
/>




      {/* ================= ILLUSTRATED DESK OBJECTS ================= */}

      <StickerObject
        type="notebook"
        className="cover-notebook"
      />

      <StickerObject
        type="paperclip"
        className="cover-paperclip"
      />

      <StickerObject
        type="headphones"
        className="cover-headphones"
      />

      <StickerObject
        type="camera"
        className="cover-camera"
      />

      <StickerObject
        type="coffee"
        className="cover-coffee"
      />

      <StickerObject
        type="pencil"
        className="cover-pencil"
      />

      <StickerObject
        type="flower"
        className="cover-flower"
      />

      <StickerObject
  type="resume"
  className="cover-resume"
  href="https://drive.google.com/file/d/XXXXXXXX/view"
/>

       {/* Sticky notes */}
<StickerObject
  type="sticky"
  className="cover-sticky cover-sticky-1"
/>

<StickerObject
  type="sticky"
  className="cover-sticky cover-sticky-2"
/>


{/* Pen */}
<StickerObject
  type="pen"
  className="cover-pen"
/>


{/* Ruler */}
<StickerObject
  type="ruler"
  className="cover-ruler"
/>


{/* Scissors */}
<StickerObject
  type="scissors"
  className="cover-scissors"
/>


{/* Small book */}
<StickerObject
  type="book"
  className="cover-small-book"
/>


{/* Phone */}
<StickerObject
  type="phone"
  className="cover-phone"
/>


      {/* ================= LITTLE POLAROID ================= */}

      <div className="desk-polaroid">
        <div className="desk-polaroid__photo">
          <span>
            your
            <br />
            photo
          </span>
        </div>

        <div className="desk-polaroid__caption">
          hello ♡
        </div>
      </div>


      {/* ================= BOOK ================= */}

      {isFront ? (
        <motion.button
          className="book-cover book-cover--front"
          onClick={onOpen}
          whileHover={{
            y: -6,
            rotate: -1,
          }}
          whileTap={{
            scale: 0.98,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          initial={{
            opacity: 0,
            y: 20,
          }}
          transition={{
            duration: 0.6,
          }}
        >
          <div className="book-cover__spine" />

          <div className="book-cover__content">

  <span className="book-cover__eyebrow">
    PERSONAL NOTEBOOK
  </span>

  <div className="book-cover__title-decoration">
    <span>✦</span>
    <span>✦</span>
  </div>

  <h1>{profile.name}</h1>

  <div className="book-cover__underline" />

  <p className="book-cover__tagline">
    {profile.tagline}
  </p>

  <span className="book-cover__hint">
    open me? →
            </span>
            
            <span className="cover-small-note">
  ideas • code • coffee • repeat
</span>
            


</div>
        </motion.button>
      ) : (
        <motion.div
          className="book-cover book-cover--back"
          animate={{
            opacity: 1,
            y: 0,
          }}
          initial={{
            opacity: 0,
            y: 20,
          }}
          transition={{
            duration: 0.6,
          }}
        >
          <div className="book-cover__spine" />

          <div className="book-cover__content">

            <span className="book-cover__tiny-label">
              THE END
            </span>

            <h1>
              Thank you for stopping by ♡
            </h1>

            <p className="book-cover__tagline">
              see you around!
            </p>

            <button
              className="btn btn--ghost"
              onClick={onOpen}
            >
              read again ↻
            </button>

          </div>
        </motion.div>
      )}

    </div>
  );
}
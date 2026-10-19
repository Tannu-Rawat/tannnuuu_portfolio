import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageRenderer from '../pages/PageRenderer.jsx';
import Navigation from './Navigation.jsx';


/* =========================================================
   PAGE TURN ANIMATION
========================================================= */

const pageVariants = {
  enter: (direction) => ({
    rotateY: direction > 0 ? 14 : -14,
  }),

  center: {
    rotateY: 0,
  },

  exit: (direction) => ({
    rotateY: direction > 0 ? -14 : 14,
  }),
};


/* =========================================================
   BOOKMARKS
========================================================= */

const bookmarkSections = [
  {
    label: 'intro',
    key: 'intro',
    color: 'coral',
    side: 'left',
  },

  {
    label: 'work',
    key: 'work',
    color: 'sky',
    side: 'right',
  },

  {
    label: 'skills',
    key: 'skills',
    color: 'sage',
    side: 'right',
  },

  {
    label: 'projects',
    key: 'projects',
    color: 'mustard',
    side: 'right',
  },

  {
    label: 'wins',
    key: 'wins',
    color: 'pink',
    side: 'right',
  },

  {
    label: 'Life Outside',
    key: 'life',
    color: 'lavender',
    side: 'left',
  },

  {
    label: 'Contact',
    key: 'contact',
    color: 'mustard',
    side: 'left',
  },
];


export default function Book({
  units,
  index,
  direction,
  isMobile,
  profile,
  onPrev,
  onNext,
  onJump,
  onClose,
  bookmarkTargets,
}) {

  const unit = units?.[index];


  /* =========================================================
     KEYBOARD NAVIGATION
  ========================================================= */

  useEffect(() => {

    const handler = (e) => {

      if (e.key === 'ArrowRight') {
        onNext();
      }

      if (e.key === 'ArrowLeft') {
        onPrev();
      }

    };


    window.addEventListener('keydown', handler);


    return () => {
      window.removeEventListener('keydown', handler);
    };

  }, [onNext, onPrev]);


  /* =========================================================
     BOOKMARK CLICK
  ========================================================= */

  const handleBookmarkClick = (key) => {

    const target = bookmarkTargets?.[key];

    if (
      target === null ||
      target === undefined
    ) {
      return;
    }


    onJump(target);

  };


  return (

    <div className="book-open-scene">

      <div
        className={`book-open ${
          isMobile ? 'book-open--mobile' : ''
        }`}
      >

        {/* =================================================
            PERMANENT BOOK BODY
        ================================================= */}

        <div className="book-shell">


          {/* =================================================
              EXTRA PAGE THICKNESS
          ================================================= */}

          <div className="book-page-stack book-page-stack--left">

            <span />
            <span />
            <span />
            <span />

          </div>


          <div className="book-page-stack book-page-stack--right">

            <span />
            <span />
            <span />
            <span />

          </div>


          {/* =================================================
              LEFT BOOKMARKS
          ================================================= */}

          {!isMobile && (

            <div className="bookmarks bookmarks--left">

              {bookmarkSections
                .filter((item) => item.side === 'left')
                .map((item) => (

                  <button
                    key={item.label}
                    type="button"
                    className={`bookmark bookmark--${item.color}`}
                    onClick={() =>
                      handleBookmarkClick(item.key)
                    }
                    title={`Go to ${item.label}`}
                  >
                    {item.label}
                  </button>

                ))}

            </div>

          )}


          {/* =================================================
              RIGHT BOOKMARKS
          ================================================= */}

          {!isMobile && (

            <div className="bookmarks bookmarks--right">

              {bookmarkSections
                .filter((item) => item.side === 'right')
                .map((item) => (

                  <button
                    key={item.label}
                    type="button"
                    className={`bookmark bookmark--${item.color}`}
                    onClick={() =>
                      handleBookmarkClick(item.key)
                    }
                    title={`Go to ${item.label}`}
                  >
                    {item.label}
                  </button>

                ))}

            </div>

          )}


          {/* =================================================
              ACTUAL ANIMATED BOOK PAGES

              IMPORTANT:
              Only this part changes during navigation.
          ================================================= */}

          <AnimatePresence
            initial={false}
            mode="sync"
            custom={direction}
          >

            <motion.div
              key={index}
              className="spread"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.55,
                ease: [0.22, 0.61, 0.36, 1],
              }}
            >


              {/* =================================================
                  LEFT PAGE
              ================================================= */}

              <div className="spread__page spread__page--left">

                <PageRenderer
                  page={unit?.left}
                  profile={profile}
                />


                {index > 0 && (

                  <button
                    className="corner corner--left"
                    onClick={onPrev}
                    aria-label="Previous page"
                  />

                )}

              </div>


              {/* =================================================
                  RIGHT PAGE
              ================================================= */}

              {!isMobile && (

                <div className="spread__page spread__page--right">

                  <PageRenderer
                    page={unit?.right}
                    profile={profile}
                  />


                  {index < units.length - 1 && (

                    <button
                      className="corner corner--right"
                      onClick={onNext}
                      aria-label="Next page"
                    />

                  )}

                </div>

              )}


              {/* =================================================
                  BOOK SPINE
              ================================================= */}

              {!isMobile && (
                <div className="spread__spine" />
              )}

            </motion.div>

          </AnimatePresence>


          {/* =================================================
              INNER SPINE SHADOW

              This stays fixed while pages turn.
          ================================================= */}

          {!isMobile && (
            <div className="book-inner-shadow" />
          )}

        </div>

      </div>


      {/* =====================================================
          BOTTOM NAVIGATION
      ===================================================== */}

      <Navigation
        index={index}
        total={units.length}
        onPrev={onPrev}
        onNext={onNext}
        onClose={onClose}
      />

    </div>

  );
}
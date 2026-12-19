import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Loader from './components/Loader.jsx';
import BookCover from './components/BookCover.jsx';
import Book from './components/Book.jsx';
import Jukebox from './components/Jukebox.jsx';
import backgroundMusic from './assets/audio/Your_name.mp3';


import { profile } from './data/profile.js';
import { experiences } from './data/experiences.js';
import { projects } from './data/projects.js';
import { achievements } from './data/achievements.js';
import { techStack } from './data/techStack.js';
import { extracurriculars } from './data/extracurriculars.js';

import { buildFlatPages, buildSpreads } from './utils/paginate.js';


function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 768px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');

    const handler = (e) => {
      setIsMobile(e.matches);
    };

    mq.addEventListener('change', handler);

    return () => {
      mq.removeEventListener('change', handler);
    };
  }, []);

  return isMobile;
}


export default function App() {

  const [phase, setPhase] = useState('front');

  const [index, setIndex] = useState(0);

  const [direction, setDirection] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const isMobile = useIsMobile();


  /* =====================================================
     BUILD ALL PAGES
  ===================================================== */

  const flatPages = useMemo(
    () =>
      buildFlatPages({
        experiences,
        techStack,
        projects,
        achievements,
        extracurriculars,
      }),
    []
  );


  /* =====================================================
     DESKTOP SPREADS
  ===================================================== */

  const spreads = useMemo(
    () => buildSpreads(flatPages),
    [flatPages]
  );


  /* =====================================================
     MOBILE / DESKTOP UNITS
  ===================================================== */

  const units = useMemo(
    () =>
      isMobile
        ? flatPages.map((p) => ({
          left: p,
          right: null,
        }))
        : spreads,
    [isMobile, flatPages, spreads]
  );


  /* =====================================================
     OPEN BOOK
  ===================================================== */

  const openBook = () => {
    setIndex(0);
    setDirection(1);
    setPhase('open');
  };


  /* =====================================================
     NEXT
  ===================================================== */

  const next = () => {

    if (index < units.length - 1) {

      setDirection(1);

      setIndex((i) => i + 1);

    } else {

      setPhase('back');

    }
  };


  /* =====================================================
     PREVIOUS
  ===================================================== */

  const prev = () => {

    if (index > 0) {

      setDirection(-1);

      setIndex((i) => i - 1);

    }

  };


  /* =====================================================
     JUMP TO BOOKMARK
  ===================================================== */

  const jumpTo = (targetIndex) => {

    if (
      targetIndex < 0 ||
      targetIndex >= units.length
    ) {
      return;
    }


    if (targetIndex === index) {
      return;
    }


    setDirection(
      targetIndex > index ? 1 : -1
    );

    setIndex(targetIndex);

  };


  /* =====================================================
     CONVERT FLAT PAGE → BOOK UNIT
     
     Desktop:
       2 flat pages = 1 spread

     Mobile:
       1 flat page = 1 unit
  ===================================================== */

  const getBookmarkTarget = (pageTypes) => {
    const types = Array.isArray(pageTypes)
      ? pageTypes
      : [pageTypes];

    const flatIndex = flatPages.findIndex(
      (page) => types.includes(page?.type)
    );

    if (flatIndex === -1) {
      return null;
    }

    if (isMobile) {
      return flatIndex;
    }

    return Math.floor(flatIndex / 2);
  };


  /* =====================================================
     BOOKMARK TARGETS
  ===================================================== */

  const bookmarkTargets = useMemo(() => {
    return {
      intro: getBookmarkTarget('intro-left'),

      work: getBookmarkTarget('experience-list'),

      skills: getBookmarkTarget('techstack-grid'),

      projects: getBookmarkTarget('project-notes'),

      wins: getBookmarkTarget('achievement-grid'),

      // Works whether your pagination uses
      // extracurricular-left or extracurricular-grid
      life: getBookmarkTarget([
        'extracurricular-left',
        'extracurricular-grid',
      ]),

      // Works with either contact page
      contact: getBookmarkTarget([
        'contact-left',
        'contact-right',
      ]),
    };
  }, [flatPages, isMobile]);


  /* =====================================================
     CLOSE / REOPEN
  ===================================================== */

  const closeBook = () => {
    setPhase('back');
  };


  const readAgain = () => {
    setIndex(0);
    setDirection(1);
    setPhase('front');
  };

  
  const handleIndexChange = (nextIndex) => {
    setIndex(nextIndex);
  };

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <Loader key="loader" />
      ) : (
        <div className="app-root" key="portfolio">
          {phase === 'front' && (
            <BookCover
              profile={profile}
              onOpen={openBook}
              side="front"
            />
          )}

          {phase === 'open' && (
            <Book
              units={units}
              index={index}
              onIndexChange={handleIndexChange}
              direction={direction}
              isMobile={isMobile}
              profile={profile}
              onPrev={prev}
              onNext={next}
              onJump={jumpTo}
              onClose={closeBook}
              bookmarkTargets={bookmarkTargets}
            />
          )}

          {phase === 'back' && (
            <BookCover
              profile={profile}
              onOpen={readAgain}
              side="back"
            />
          )}

          <Jukebox music={{ src: backgroundMusic }} />
        </div>
      )}
    </AnimatePresence>
  );
}

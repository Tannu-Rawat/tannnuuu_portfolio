import { useEffect, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { forwardRef } from 'react';

import PageRenderer from '../pages/PageRenderer.jsx';
import Navigation from './Navigation.jsx';

const bookmarkSections = [
  { label: 'intro', key: 'intro', color: 'coral', side: 'left' },
  { label: 'work', key: 'work', color: 'sky', side: 'right' },
  { label: 'skills', key: 'skills', color: 'sage', side: 'right' },
  { label: 'projects', key: 'projects', color: 'mustard', side: 'right' },
  { label: 'wins', key: 'wins', color: 'pink', side: 'right' },
  { label: 'Life Outside', key: 'life', color: 'lavender', side: 'left' },
  { label: 'Contact', key: 'contact', color: 'mustard', side: 'left' },
];

const BookLeaf = forwardRef(function BookLeaf(
  { page, profile },
  ref
) {
  return (
    <div className="flip-leaf" ref={ref}>
      <div className="spread__page">
        <PageRenderer page={page} profile={profile} />
      </div>
    </div>
  );
});

export default function Book({
  units,
  index,
  isMobile,
  profile,
  onPrev,
  onNext,
  onJump,
  onClose,
  bookmarkTargets,
  onIndexChange,
}) {
  const bookRef = useRef(null);

const [screenSize, setScreenSize] = useState({
  width: window.innerWidth,
  height: window.innerHeight,
});

useEffect(() => {
  const updateSize = () => {
    setScreenSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  };

  window.addEventListener('resize', updateSize);
  window.addEventListener('orientationchange', updateSize);

  return () => {
    window.removeEventListener('resize', updateSize);
    window.removeEventListener('orientationchange', updateSize);
  };
}, []);

const pageWidth = isMobile
  ? Math.min(screenSize.width - 48, 460)
  : Math.min((screenSize.width - 112) / 2, 600);

const pageHeight = Math.min(
  screenSize.height - (isMobile ? 150 : 180),
  isMobile ? 680 : 700
);

const lastRequestedIndex = useRef(index);

  // Each physical page becomes an individual flipbook leaf.
  // Desktop spreads are converted back into left/right pages.
  const pages = isMobile
    ? units.map((unit) => unit.left)
    : units.flatMap((unit) => [unit.left, unit.right]);

  const targetPage = isMobile ? index : index * 2;

  // Navigate the physical book when React state changes.
  useEffect(() => {
    const flipBook = bookRef.current?.pageFlip();

    if (!flipBook || index === lastRequestedIndex.current) {
      return;
    }

    const previousIndex = lastRequestedIndex.current;
    lastRequestedIndex.current = index;

    if (index === previousIndex + 1) {
      flipBook.flipNext();
    } else if (index === previousIndex - 1) {
      flipBook.flipPrev();
    } else {
      flipBook.turnToPage(targetPage);
    }
  }, [index, targetPage]);

  // Synchronize physical page turns with React state.
  const handleFlip = (event) => {
    const pageNumber = event.data;

    const nextIndex = isMobile
      ? pageNumber
      : Math.floor(pageNumber / 2);

    lastRequestedIndex.current = nextIndex;
    onIndexChange(nextIndex);
  };

  // Keyboard navigation.
  useEffect(() => {
    const handler = (event) => {
      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName))
      ) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
      }
    };

    window.addEventListener('keydown', handler);

    return () => window.removeEventListener('keydown', handler);
  }, [onNext, onPrev]);

  const handleBookmarkClick = (key) => {
    const target = bookmarkTargets?.[key];

    if (target !== null && target !== undefined) {
      onJump(target);
    }
  };

    return (
    <div className="book-open-scene">
      <div
  className={`book-frame ${isMobile ? 'book-frame--mobile' : ''}`}
  style={{
  width: isMobile ? `${pageWidth}px` : `${pageWidth * 2}px`,
  height: `${pageHeight}px`,
}}
>
        {!isMobile && (
          <>
            <div className="book-page-stack book-page-stack--left">
              <span /><span /><span /><span />
            </div>

            <div className="book-page-stack book-page-stack--right">
              <span /><span /><span /><span />
            </div>

            <div className="bookmarks bookmarks--left">
              {bookmarkSections
                .filter((item) => item.side === 'left')
                .map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`bookmark bookmark--${item.color}`}
                    onClick={() => handleBookmarkClick(item.key)}
                    title={`Go to ${item.label}`}
                  >
                    {item.label}
                  </button>
                ))}
            </div>

            <div className="bookmarks bookmarks--right">
              {bookmarkSections
                .filter((item) => item.side === 'right')
                .map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`bookmark bookmark--${item.color}`}
                    onClick={() => handleBookmarkClick(item.key)}
                    title={`Go to ${item.label}`}
                  >
                    {item.label}
                  </button>
                ))}
            </div>
          </>
        )}

 <HTMLFlipBook
  ref={bookRef}
  key={isMobile ? 'portrait-book' : 'landscape-book'}
  width={pageWidth}
  height={pageHeight}
  size="fixed"
  minWidth={pageWidth}
  maxWidth={pageWidth}
  minHeight={pageHeight}
  maxHeight={pageHeight}
  maxShadowOpacity={0.15}
  flippingTime={850}
  usePortrait={isMobile}
  startPage={targetPage}
  showCover={false}
  showPageCorners={false}
  drawShadow={false}
  useMouseEvents={false}
  mobileScrollSupport={true}
  clickEventForward={true}
  swipeDistance={0}
  disableFlip={false}
  className="portfolio-flipbook"
  onFlip={handleFlip}
>
  {pages.map((page, i) => (
    <BookLeaf
      key={`${page?.type ?? 'blank'}-${i}`}
      page={page}
      profile={profile}
    />
  ))}
</HTMLFlipBook>

        {!isMobile && <div className="book-inner-shadow" />}
      </div>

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

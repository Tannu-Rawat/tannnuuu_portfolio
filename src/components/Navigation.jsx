export default function Navigation({ index, total, onPrev, onNext, onClose }) {
  return (
    <div className="nav-bar">
      <button className="nav-arrow" onClick={onPrev} disabled={index === 0} aria-label="Previous page">
        ‹
      </button>
      <div className="nav-progress">
        <span>{index + 1}</span> / <span>{total}</span>
      </div>
      <button className="nav-arrow" onClick={onNext} aria-label="Next page">
        ›
      </button>
      <button className="nav-close" onClick={onClose} aria-label="Close book">
        close book ✕
      </button>
    </div>
  );
}

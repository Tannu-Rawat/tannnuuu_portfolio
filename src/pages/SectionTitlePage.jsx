import Doodle from '../components/Doodle.jsx';

export default function SectionTitlePage({ page }) {
  const images = page.images || [];

  return (
    <div className="page page--title">

      {/* Decorative doodles */}
      <Doodle
        kind="star"
        style={{
          top: '18%',
          left: '20%',
          fontSize: '60px'
        }}
        color="var(--mustard)"
      />

      <Doodle
        kind="flower"
        style={{
          bottom: '20%',
          right: '15%',
          fontSize: '60px'
        }}

        color = 'var(--coral)'
      />

      {/* Section heading */}
      <h2 className="page-title">
        {page.heading} <span>{page.emoji}</span>
      </h2>

      <Doodle
        kind="arrow"
        style={{
          bottom: '30%',
          left: '40%',
          width: '180px',
          height: '80px',
        }}
        color="var(--sky)"
      />

      {/* Optional scrapbook images */}
      {images.map((image, index) => (
        <div
          key={index}
          className={`section-photo section-photo--${index + 1}`}
        >
          <div className="section-photo__tape" />

          <img
            src={image.src}
            alt={image.alt || ''}
          />

          {image.caption && (
            <span>{image.caption}</span>
          )}
        </div>
      ))}

    </div>
  );
}
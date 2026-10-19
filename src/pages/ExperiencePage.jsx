import PaperCard from '../components/PaperCard.jsx';

const accents = ['coral', 'sky', 'sage', 'mustard'];

export default function ExperiencePage({ page }) {
  return (
    <div className="page page--list">
      <div className="card-stack">
        {page.items.map((exp, i) => (
          <PaperCard key={exp.company + i} rotate={i % 2 === 0 ? -1.5 : 1.5} accent={accents[i % accents.length]}>
            <div className="exp-card__head">
              <h4>{exp.company}</h4>
              {exp.duration && <span className="exp-card__duration">{exp.duration}</span>}
            </div>
            <p className="exp-card__role">
              {exp.role}
              {exp.location ? ` · ${exp.location}` : ''}
            </p>
            {exp.bullets?.length > 0 && (
              <ul>
                {exp.bullets.map((b, bi) => (
                  <li key={bi}>{b}</li>
                ))}
              </ul>
            )}
            {exp.annotation && <span className="handwritten-note">{exp.annotation}</span>}
          </PaperCard>
        ))}
      </div>
    </div>
  );
}

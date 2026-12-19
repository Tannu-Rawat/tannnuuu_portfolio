import { motion } from 'framer-motion';

const accents = ['coral', 'sky', 'sage', 'mustard'];

export default function AchievementPage({ page }) {
  return (
    <div className="page page--achievements">
      <div className="achievement-grid">
        {page.items.map((a, i) => (
          <motion.div
            key={i}
            className={`achievement-card achievement-card--${accents[i % accents.length]}`}
            whileHover={{ y: -3, rotate: 0 }}
            style={{
              '--r': `${i % 2 === 0 ? -1.2 : 1.2}deg`,
            }}
          >
            <span className="achievement-card__tape" />

            {a.tag && (
              <span className="achievement-card__tag">
                {a.tag}
              </span>
            )}

            <p>{a.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}


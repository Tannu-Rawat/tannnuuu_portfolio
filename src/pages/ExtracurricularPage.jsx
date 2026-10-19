import { motion } from 'framer-motion';

const rotations = [-1.5, 1.8, -1, 1.4];

export default function ExtracurricularPage({ page }) {
  return (
    <div className="page page--extracurricular">

      <div className="diary-page">

        {/* little journal heading */}
        <div className="diary-heading">
          <span className="diary-heading__tiny">
            some of my so many hobbies
          </span>

          <h2>
            things I do when I'm not debugging
            <span>✨</span>
          </h2>

          <div className="diary-heading__line" />
        </div>


        {/* diary cards */}
        <div className="diary-grid">

          {page.items.map((item, i) => (
            <motion.article
              key={item.title}
              className={`diary-card diary-card--${i + 1}`}
              style={{
                '--rotate': `${rotations[i % rotations.length]}deg`,
              }}
              whileHover={{
                y: -5,
                rotate: 0,
                scale: 1.02,
              }}
            >

              {/* tape */}
              <span className="diary-card__tape" />

              {/* little number */}
              <span className="diary-card__number">
                0{i + 1}
              </span>

              {/* emoji */}
              <div className="diary-card__emoji">
                {item.emoji}
              </div>

              {/* title */}
              <h3>{item.title}</h3>

              {/* description */}
              <p>{item.description}</p>

              {/* handwritten thought */}
              <span className="diary-card__note">
                {item.note}
              </span>

            </motion.article>
          ))}

        </div>


        {/* bottom diary line */}
        <div className="diary-footer">
          <span>currently collecting little moments ✦</span>
        </div>

      </div>

    </div>
  );
}

import Sticker from '../components/Sticker.jsx';

export default function TechStackPage({ page }) {
  const categories = [...new Set(page.items.map((i) => i.category))];

  return (
    <div className="page page--techstack">
      {categories.map((cat) => (
        <div key={cat} className="tech-category">
          <h4 className="tech-category__label">{cat}</h4>

          <div className="sticker-row">
            {page.items
              .filter((i) => i.category === cat)
              .map((item, i) => (
                <Sticker
                  key={item.name}
                  label={item.name}
                  color={item.color}
                  rotate={(i % 2 === 0 ? -1 : 1) * (i + 1)}
                />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

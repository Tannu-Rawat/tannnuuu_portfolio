import Polaroid from '../components/Polaroid.jsx';
import Doodle from '../components/Doodle.jsx';
import PaperCard from '../components/PaperCard.jsx';
import introImage from '../assets/images/intro_image1.jpg';

export function IntroLeft({ profile }) {
  return (
    <div className="page page--intro-left">
      <h2 className="page-title">{profile.greeting}</h2>
      <div className="polaroid-wrap">
        <Doodle kind="note" text="this is me →" style={{ top: '2%', left: '-3%', rotate: '-4deg' }} color='var(--pink)' />
        <Doodle kind="note" text="hello!" style={{ top: '-6%', right: '2%', rotate: '6deg' }} color="var(--coral)" />
        <Polaroid src={introImage} caption="Tannu ✿" rotate={-4} size="lg" />
        <Doodle kind="note" text="nice to meet you :)" style={{ bottom: '-20%', left: '32%', rotate: '0deg' }} />
        <Doodle kind="smiley" style={{ top: '5%', right: '5%' }} color="var(--mustard)" />
      </div>
    </div>
  );
}

export function IntroRight({ profile }) {
  return (
    <div className="page page--intro-right">

      <h2 className="page-title">
        A little about me...
      </h2>

      <Doodle
        kind="arrow"
        style={{ top: '2%', right: '4%' }}
      />

      <div className="about-text">
        {profile.bio.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {/* ONE EDUCATION STICKER */}
      <div className="education-sticker">

        <div className="education-sticker__header">
          <span className="education-sticker__pin">📌</span>
          <span>EDUCATION</span>
        </div>

        <div className="education-sticker__content">

          {profile.education.map((edu, index) => (
            <div
              className="education-entry"
              key={index}
            >

              <h4>{edu.school}</h4>

              <p className="education-entry__duration">
                {edu.duration}
              </p>

              <p>
                {edu.degree}
              </p>

              <p className="education-entry__score">
                {edu.score}
              </p>

            </div>
          ))}

        </div>

      </div>

      <Doodle
        kind="star"
        style={{
          bottom: '8%',
          right: '3%',
        }}
        color="var(--coral)"
      />

    </div>
  );
}
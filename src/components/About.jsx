import React from 'react';
import Calendar from './Calendar';

export default function About({ data }) {
  const { tag, headingText, photo, photoLabel, thematicDays, calendar } = data;

  return (
    <section className="pad" id="about">
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2 id="abh">
          <span className="abt grad">{headingText}</span>
          <span id="abw" className="grad">
            <i className="wm" role="img" aria-label="AKCSSC"></i>
          </span>
        </h2>
        <div className="split">
          <div className="photo" role="img" aria-label={photoLabel || 'AKCSSC group photo'}>
            {photo ? (
              <img
                src={photo}
                alt={photoLabel || 'AKCSSC group photo'}
                loading="lazy"
              />
            ) : (
              <span>{photoLabel}</span>
            )}
          </div>
          <div className="copy">
            <p>
              The <strong>All Kerala Computer Society Student Convention (AKCSSC) 2026</strong> marks the <strong>12th</strong> edition of the flagship convention of the <strong>IEEE Computer Society Kerala Chapter</strong>. Organized annually, the convention serves as a platform for collaboration, learning, and innovation among students and professionals across the state. This year’s edition holds special significance as it celebrates the 80th anniversary of the IEEE Computer Society, reflecting its enduring legacy and continued commitment to advancing technological excellence and community growth. The event is structured across three thematic days:
            </p>
            <div className="days">
              {thematicDays.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
          </div>
        </div>
        <Calendar data={calendar} />
      </div>
    </section>
  );
}

import React from 'react';

export default function Akcssc2025({ data }) {
  const { tag, heading, photo, photoLabel, thematicDays } = data;

  return (
    <section
      className="pad"
      id="akcssc2025"
      style={{ position: 'relative', zIndex: 2, paddingTop: '20px' }}
    >
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2 className="grad">{heading}</h2>
        <div className="split">
          <div className="photo" role="img" aria-label={photoLabel || 'AKCSSC 2025 photo'}>
            {photo ? (
              <img
                src={photo}
                alt={photoLabel || 'AKCSSC 2025 photo'}
                loading="lazy"
              />
            ) : (
              <span>{photoLabel}</span>
            )}
          </div>
          <div className="copy">
            <p>
              The <strong>All Kerala Computer Society Student Convention (AKCSSC) 2025</strong> marked the <strong>11th</strong> edition of the flagship convention of the <strong>IEEE Computer Society Kerala Chapter</strong>, hosted by the <strong>IEEE Student Branch at Government Engineering College, Wayanad (GECW)</strong> from <strong>December 19 – 21, 2025</strong>. Coinciding with the <strong>40th anniversary</strong> of the IEEE CS Kerala Chapter, the convention brought together students and professionals across Kerala for keynote sessions, technical talks, hands-on workshops, networking, competitions, cultural events, and trekking across three thematic days:
            </p>
            <div className="days">
              {thematicDays.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


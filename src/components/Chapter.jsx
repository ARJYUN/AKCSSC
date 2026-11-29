import React from 'react';

export default function Chapter({ data }) {
  const { crossStyle, tag, heading, photo, photoLabel, photoAlt, paragraphs } = data;

  return (
    <section className="band" id="chapter">
      <span className="cross" style={crossStyle}></span>
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2>{heading}</h2>
        <div className="split">
          <div className="photo" role="img" aria-label={photoLabel || 'Chapter photo'}>
            {photo ? (
              <img
                src={photo}
                alt={photoAlt || photoLabel || 'IEEE Computer Society Kerala Chapter photo'}
                loading="lazy"
              />
            ) : (
              <span>{photoLabel}</span>
            )}
          </div>
          <div className="copy">
            {paragraphs.map((p, index) => (
              <p key={index}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

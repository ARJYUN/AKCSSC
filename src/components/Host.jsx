import React from 'react';

export default function Host({ data }) {
  const { tag, heading, srHost, imageAriaLabel, campus, paragraphs } = data;

  return (
    <section className="pad hostp" id="host" style={{ padding: '150px 0 100px' }}>
      <div className="wrap">
        <p className="tag" style={{ textAlign: 'center' }}>{tag}</p>
        <h2 className="hp-t">
          {heading}
          <span className="sr">{srHost}</span>
        </h2>
      </div>
      <div className="hp-img" role="img" aria-label={imageAriaLabel}></div>
      <div className="wrap">
        <div className="hp-lab">
          <span className="hp-m">
            <span>{campus.main}</span>
          </span>
          <span className="hp-k">{campus.city}</span>
        </div>
        <div className="copy">
          {paragraphs.map((para, i) => (
            <p key={i}>
              {i === 0 ? (
                <>
                  The <strong>IEEE Student Branch at Mar Baselios Institute of Technology and Science (MBITS), Kothamangalam</strong> is a vibrant and committed community dedicated to promoting technical excellence, leadership, and innovation among students. Through a wide array of events, workshops, and competitions, the branch continually empowers learners in programming, emerging technologies, and essential professional skills.
                </>
              ) : (
                <>
                  <strong>IEEE SB MBITS</strong> proudly hosts AKCSSC 2026, uniting students across Kerala to learn, collaborate, and envision the future of technology.
                </>
              )}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

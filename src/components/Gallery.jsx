import React, { useState } from 'react';

export default function Gallery({ data }) {
  const { tag, heading, panels } = data;
  const [activeIdx, setActiveIdx] = useState(null);

  const handleActivate = (idx) => {
    setActiveIdx(idx);
  };

  const handleLeave = () => {
    setActiveIdx(null);
  };

  return (
    <section className="pad" id="gallery" style={{ paddingTop: '20px' }}>
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2 className="grad">{heading}</h2>
        <div
          className={`gx ${activeIdx !== null ? 'hov' : ''}`}
          id="gx"
          onMouseLeave={handleLeave}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              handleLeave();
            }
          }}
        >
          {panels.map((p, idx) => (
            <div
              key={idx}
              className={`${p.className} ${activeIdx === idx ? 'act' : ''}`}
              data-l={p.label}
              tabIndex={0}
              role="img"
              aria-label={p.ariaLabel}
              onMouseEnter={() => handleActivate(idx)}
              onFocus={() => handleActivate(idx)}
              onClick={() => handleActivate(idx)}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
}

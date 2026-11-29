import React from 'react';

export default function PoweredBy({ data }) {
  const { tag, heading, chips } = data;

  return (
    <section className="pad" style={{ paddingTop: '150px' }}>
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2 className="grad">{heading}</h2>
        <div className="pow">
          {chips.map((chip, index) => (
            <div className={`chip ${chip.logo ? 'has-logo' : ''}`} key={index}>
              {chip.logo ? (
                <img
                  src={chip.logo}
                  alt={chip.alt || chip.title || 'Powered by logo'}
                  className={`chip-logo ${chip.className || ''}`.trim()}
                  style={chip.logoStyle || {}}
                  loading="lazy"
                />
              ) : (
                <>
                  {chip.title}
                  {chip.sub && <em>{chip.sub}</em>}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

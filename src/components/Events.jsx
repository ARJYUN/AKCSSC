import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function Events({ data }) {
  const { tag, heading, items } = data;
  const [modalEvent, setModalEvent] = useState(null);

  useEffect(() => {
    if (!modalEvent) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalEvent(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalEvent]);

  return (
    <section className="pad events-sec" id="events">
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2 className="grad">{heading}</h2>
        <div className="ev-grid">
          {items.map((item, idx) => {
            const hasPoster = Boolean(item.poster);

            return (
              <article
                className="ev-card is-clickable"
                key={item.number || idx}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${item.title}`}
                onClick={() => setModalEvent(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setModalEvent(item);
                  }
                }}
              >
                <div className={`ev-poster ${hasPoster ? 'has-poster' : 'is-placeholder'}`}>
                  {hasPoster ? (
                    <img
                      src={item.poster}
                      alt={item.posterAlt || item.title}
                      className="ev-poster-img"
                      loading="lazy"
                    />
                  ) : (
                    <>
                      <div className="ev-poster-top">
                        <i className="wm ev-wm" aria-hidden="true"></i>
                        <span className="ev-num" aria-hidden="true">{item.number}</span>
                      </div>
                      <div className="ev-poster-bot">
                        <p className="ev-poster-title">{item.title}</p>
                      </div>
                    </>
                  )}
                </div>

                <div className="ev-meta">
                  <div className="ev-kicker">
                    <span className="ev-type">{item.category || '_workshop'}</span>
                    {item.number && <span className="ev-idx">_{item.number}</span>}
                  </div>
                  <h3>{item.title}</h3>
                  {item.description && <p className="ev-desc">{item.description}</p>}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {modalEvent &&
        createPortal(
          <div
            className="ev-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${modalEvent.title} event details`}
            onClick={() => setModalEvent(null)}
          >
            <div className="ev-modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="ev-modal-close"
                aria-label="Close event details"
                onClick={() => setModalEvent(null)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                  />
                </svg>
              </button>

              <div className="ev-modal-media">
                {modalEvent.poster ? (
                  <img
                    src={modalEvent.poster}
                    alt={modalEvent.posterAlt || modalEvent.title}
                    className="ev-modal-img"
                  />
                ) : (
                  <div className="ev-poster is-placeholder ev-modal-placeholder">
                    <div className="ev-poster-top">
                      <i className="wm ev-wm" aria-hidden="true"></i>
                      <span className="ev-num" aria-hidden="true">{modalEvent.number}</span>
                    </div>
                    <div className="ev-poster-bot">
                      <p className="ev-poster-title">{modalEvent.title}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="ev-modal-info">
                <p className="ev-modal-tag">
                  {modalEvent.number ? `_event.${modalEvent.number}` : '_event'}
                </p>
                <h3>{modalEvent.title}</h3>
                {(modalEvent.details || modalEvent.description) && (
                  <p className="ev-modal-desc">
                    {modalEvent.details || modalEvent.description}
                  </p>
                )}
                {modalEvent.modalSpeakers && modalEvent.modalSpeakers.length > 0 && (
                  <div
                    className={`ev-modal-speakers ${
                      modalEvent.modalSpeakers.length > 1 ? 'has-two' : ''
                    }`}
                  >
                    {modalEvent.modalSpeakers.map((sp, sIdx) => (
                      <div className="ev-modal-speaker" key={sIdx}>
                        {sp.name && <p className="ev-modal-sp-name">{sp.name}</p>}
                        {sp.role && <p className="ev-modal-sp-role">{sp.role}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

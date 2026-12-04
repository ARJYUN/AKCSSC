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
              <article className="ev-card" key={item.number || idx}>
                <div
                  className={`ev-poster ${hasPoster ? 'has-poster' : 'is-placeholder'}`}
                  role={hasPoster ? 'button' : undefined}
                  tabIndex={hasPoster ? 0 : undefined}
                  aria-label={hasPoster ? `View ${item.posterAlt || item.title}` : undefined}
                  onClick={hasPoster ? () => setModalEvent(item) : undefined}
                  onKeyDown={
                    hasPoster
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setModalEvent(item);
                          }
                        }
                      : undefined
                  }
                >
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
            className="gal-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modalEvent.posterAlt || modalEvent.title}
            onClick={() => setModalEvent(null)}
          >
            <button
              type="button"
              className="gal-close"
              aria-label="Close poster preview"
              onClick={() => setModalEvent(null)}
            >
              ×
            </button>
            <div className="gal-modal-body" onClick={(e) => e.stopPropagation()}>
              <img
                src={modalEvent.poster}
                alt={modalEvent.posterAlt || modalEvent.title}
                className="gal-modal-img"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

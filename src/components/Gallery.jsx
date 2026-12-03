import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { galleryPhotos } from '../assets/galleryImages';

const PANEL_FALLBACK_SRC = [
  galleryPhotos.p1,
  galleryPhotos.p2,
  galleryPhotos.p3,
  galleryPhotos.p4,
  galleryPhotos.p5,
  galleryPhotos.p6,
  galleryPhotos.p7,
  galleryPhotos.p8,
  galleryPhotos.p9
];

export default function Gallery({ data }) {
  const { tag, heading, panels } = data;
  const [activeIdx, setActiveIdx] = useState(null);
  const [modalIdx, setModalIdx] = useState(null);

  const handleActivate = (idx) => {
    setActiveIdx(idx);
  };

  const handleLeave = () => {
    setActiveIdx(null);
  };

  const openModal = (idx) => {
    setModalIdx(idx);
  };

  const closeModal = () => {
    setModalIdx(null);
    setActiveIdx(null);
  };

  useEffect(() => {
    if (modalIdx === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalIdx]);

  const modalPanel = modalIdx !== null ? panels[modalIdx] : null;
  const modalSrc = modalPanel ? (modalPanel.src || PANEL_FALLBACK_SRC[modalIdx] || galleryPhotos.grp) : '';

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
              style={p.src ? { backgroundImage: `url(${p.src})` } : undefined}
              tabIndex={0}
              role="button"
              aria-label={`View ${p.ariaLabel}`}
              onMouseEnter={() => handleActivate(idx)}
              onFocus={() => handleActivate(idx)}
              onClick={() => openModal(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal(idx);
                }
              }}
            ></div>
          ))}
        </div>
      </div>

      {modalPanel &&
        createPortal(
          <div
            className="gal-modal"
            role="dialog"
            aria-modal="true"
            aria-label={modalPanel.ariaLabel}
            onClick={closeModal}
          >
            <div className="gal-modal-bar" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="gal-modal-close"
                aria-label="Close image preview"
                onClick={closeModal}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="gal-modal-body" onClick={closeModal}>
              <img
                src={modalSrc}
                alt={modalPanel.ariaLabel}
                className="gal-modal-img"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

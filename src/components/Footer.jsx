import React from 'react';

const SOCIAL_ICONS = {
  ig: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  wa: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3.39 15.51A9.5 9.5 0 1 1 6.55 19.28L2.5 20.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 7.6C8.7 7.6 8.3 7.9 8.1 8.4C7.8 9.2 8.0 10.6 9.3 12.4C10.7 14.3 12.5 15.4 14.0 15.5C14.8 15.6 15.6 15.1 15.9 14.4C16.0 14.1 15.9 13.8 15.6 13.6L14.0 12.8C13.7 12.7 13.4 12.8 13.2 13.0L12.6 13.6C11.7 13.1 10.9 12.3 10.4 11.4L11.0 10.8C11.2 10.6 11.3 10.3 11.1 10.0L10.3 8.2C10.1 7.8 9.6 7.6 9.1 7.6Z"
        fill="currentColor"
      />
    </svg>
  )
};

export default function Footer({ data }) {
  const { logo, socialLinks, finePrint, usefulLinksTitle, usefulLinks } = data;

  return (
    <footer>
      <div className="wrap">
        <div>
          <div className="logo" aria-label={logo.ariaLabel}>
            {logo.src ? (
              <img src={logo.src} alt={logo.alt || "AKCSSC"} className="logo-img" />
            ) : (
              <i className="wm"></i>
            )}
            {logo.year && <small>{logo.year}</small>}
          </div>
          <div className="soc">
            {socialLinks.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                aria-label={soc.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SOCIAL_ICONS[soc.code] || soc.code}
              </a>
            ))}
          </div>
          <p className="fine">
            {finePrint.map((line, index) => (
              <React.Fragment key={index}>
                {index > 0 && <br />}
                {Array.isArray(line) ? (
                  line.map((part, partIndex) =>
                    typeof part === 'string' ? (
                      <React.Fragment key={partIndex}>{part}</React.Fragment>
                    ) : (
                      <a
                        key={partIndex}
                        href={part.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {part.label}
                      </a>
                    )
                  )
                ) : (
                  line
                )}
              </React.Fragment>
            ))}
          </p>
        </div>
        <div>
          <h5>{usefulLinksTitle}</h5>
          <ul>
            {usefulLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

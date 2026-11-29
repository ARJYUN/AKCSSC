import React from 'react';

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
              <a key={soc.name} href={soc.href} aria-label={soc.name}>
                {soc.code}
              </a>
            ))}
          </div>
          <p className="fine">
            {finePrint.map((line, index) => (
              <React.Fragment key={index}>
                {index > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </p>
        </div>
        <div>
          <h5>{usefulLinksTitle}</h5>
          <ul>
            {usefulLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

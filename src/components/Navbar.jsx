import React from 'react';
import { externalLinkProps } from '../utils/links';

export default function Navbar({ data }) {
  const { logo, links, ctaButton } = data;

  return (
    <nav>
      <div className="wrap">
        <a
          href={logo.href}
          className="logo"
          aria-label={logo.ariaLabel}
          {...externalLinkProps(logo.href)}
        >
          {logo.src ? (
            <img src={logo.src} alt={logo.alt || "AKCSSC"} className="logo-img" />
          ) : (
            <i className="wm"></i>
          )}
          {logo.year && <small>{logo.year}</small>}
        </a>
        <div className="links">
          {links.map((link) => (
            <a key={link.label} href={link.href} {...externalLinkProps(link.href)}>
              {link.label}
            </a>
          ))}
        </div>
        <a href={ctaButton.href} className="btn sm" {...externalLinkProps(ctaButton.href)}>
          {ctaButton.label}
        </a>
      </div>
    </nav>
  );
}

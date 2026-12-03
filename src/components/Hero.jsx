import React from 'react';
import Countdown from './Countdown';
import { externalLinkProps } from '../utils/links';

export default function Hero({ data }) {
  const {
    ghostText,
    partners,
    subtitle,
    ticketBadge,
    countdown,
    ctaButtons
  } = data;

  return (
    <header className="hero" id="home">
      <div className="ghost" aria-hidden="true">{ghostText}</div>
      <div className="wrap">
        <div className="partners">
          {partners.map((partner, index) => (
            <React.Fragment key={index}>
              {index > 0 && <i></i>}
              <span>
                {partner.text.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
              </span>
            </React.Fragment>
          ))}
        </div>
        <h1 className="mark" aria-label="AKCSSC">
          <span>
            <i className="wm"></i>
          </span>
        </h1>
        <div className="sub">
          <p>
            {subtitle.title.split('\n').map((line, i) => (
              <React.Fragment key={i}>
                {i > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </p>
          <b>{subtitle.year}</b>
        </div>
        <div className="ticket">
          <div>
            <p>{ticketBadge.dateTag}</p>
            <h3>{ticketBadge.dates}</h3>
            <p>{ticketBadge.hostTag} &nbsp;{ticketBadge.hostVenue}</p>
          </div>
          <Countdown targetDate={countdown.targetDate} ariaLabel={countdown.ariaLabel} />
        </div>
        <div className="cta-row">
          {ctaButtons.map((btn, i) => (
            <a key={i} className={btn.className} href={btn.href} {...externalLinkProps(btn.href)}>
              {btn.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

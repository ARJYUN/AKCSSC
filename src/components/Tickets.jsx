import React from 'react';
import { externalLinkProps } from '../utils/links';

export default function Tickets({ data }) {
  const { tag, heading, includesHeading, includes, tiers } = data;

  return (
    <section className="band" id="register">
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2>{heading}</h2>
        {includes && includes.length > 0 && (
          <div className="ticket-includes">
            {includesHeading && <h3>{includesHeading}</h3>}
            <ul>
              {includes.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="tiers">
          {tiers.map((tier, index) => (
            <article className="tier" key={index}>
              <div className="tier-head">
                <h3>{tier.title}</h3>
                <span className="tier-num" aria-hidden="true">_0{index + 1}</span>
              </div>
              <p className="price">{tier.price}</p>
              {tier.features && tier.features.length > 0 && (
                <ul>
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx}>{feature}</li>
                  ))}
                </ul>
              )}
              <div className="tier-act">
                <a className="btn" href={tier.href} {...externalLinkProps(tier.href)}>
                  {tier.btnText}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

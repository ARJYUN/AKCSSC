import React from 'react';
import { externalLinkProps } from '../utils/links';

export default function Tickets({ data }) {
  const { tag, heading, includesHeading, includes, tiers } = data;

  return (
    <section className="band" id="register">
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2>{heading}</h2>
        <div className="ticket-includes">
          <h3>{includesHeading}</h3>
          <ul>
            {includes.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="tiers">
          {tiers.map((tier, index) => (
            <article className="tier" key={index}>
              <h3>{tier.title}</h3>
              <p className="price">{tier.price}</p>
              <a className="btn" href={tier.href} {...externalLinkProps(tier.href)}>
                {tier.btnText}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

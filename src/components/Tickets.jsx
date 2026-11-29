import React from 'react';

export default function Tickets({ data }) {
  const { tag, heading, tiers } = data;

  return (
    <section className="band" id="register">
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2>{heading}</h2>
        <div className="tiers">
          {tiers.map((tier, index) => (
            <article className="tier" key={index}>
              <h3>{tier.title}</h3>
              <p className="price">{tier.price}</p>
              <ul>
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx}>{feature}</li>
                ))}
              </ul>
              <a className="btn" href={tier.href}>
                {tier.btnText}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

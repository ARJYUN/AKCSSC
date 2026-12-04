import React from 'react';

export default function Schedule({ data }) {
  const { tag, heading, days } = data;

  return (
    <section className="pad sched-sec" id="schedule">
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2 className="grad">{heading}</h2>
        <div className="sch-grid">
          {days.map((day, idx) => (
            <article className="sch-card" key={day.id || idx}>
              <div className="sch-head">
                <span className="sch-code">{day.dayCode}</span>
                <span className="sch-date">{day.date}</span>
              </div>
              <h3 className="sch-theme">{day.theme}</h3>
              <ul className="sch-list">
                {day.sessions.map((session, sIdx) => (
                  <li key={sIdx}>
                    <span className="sch-num">{session.time || `0${sIdx + 1}`}</span>
                    <span className="sch-title">{session.title}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

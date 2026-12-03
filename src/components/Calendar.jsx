import React, { useState } from 'react';
import anime from 'animejs';

export default function Calendar({ data }) {
  const { month, daysOfWeek, startDay, endDay, ariaLabel, defaultDayInfo } = data;
  const [selectedDay, setSelectedDay] = useState(null);
  const [infoText, setInfoText] = useState(defaultDayInfo || '_click.a.date');

  const thematicNames = ['Explore', 'Elevate', 'Endure'];

  const days = [];
  for (let d = startDay; d <= endDay; d++) {
    const status = d >= 20 && d <= 22 ? 'on' : (d >= 23 && d <= 26 ? '' : 'off');
    days.push({ day: d, status });
  }

  const handleDayClick = (e, d, onIdx) => {
    setSelectedDay(d);
    setInfoText(`_day.0${onIdx + 1} // ${thematicNames[onIdx]}`);

    const infoEl = document.querySelector('.dayinfo');
    if (infoEl) {
      anime({
        targets: infoEl,
        translateX: [-24, 0],
        opacity: [0, 1],
        duration: 600,
        easing: 'easeOutExpo'
      });
    }
    anime({
      targets: e.currentTarget,
      scale: [1, 1.15, 1],
      duration: 500,
      easing: 'easeOutQuad'
    });
  };

  let onIndex = 0;

  return (
    <div className="cal" aria-label={ariaLabel}>
      <div className="mo" aria-hidden="true">{month}</div>
      <div className="dow">
        {daysOfWeek.map((dow) => (
          <span key={dow}>{dow}</span>
        ))}
      </div>
      <div className="grid" id="grid">
        {days.map(({ day, status }) => {
          if (status === 'on') {
            const currentOnIdx = onIndex++;
            const isSelected = selectedDay === day;
            return (
              <div
                key={day}
                className={`on ${isSelected ? 'sel' : ''}`}
                tabIndex={0}
                role="button"
                onClick={(e) => handleDayClick(e, day, currentOnIdx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDayClick(e, day, currentOnIdx);
                  }
                }}
              >
                {day}
              </div>
            );
          }
          return (
            <div key={day} className={status}>
              {day}
            </div>
          );
        })}
      </div>
      <div className="dayinfo">{infoText}</div>
    </div>
  );
}

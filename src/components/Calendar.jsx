import React, { useCallback, useEffect, useRef, useState } from 'react';
import anime from 'animejs';

export default function Calendar({ data }) {
  const { month, daysOfWeek, startDay, endDay, ariaLabel, defaultDayInfo } = data;
  const [selectedDay, setSelectedDay] = useState(null);
  const [infoText, setInfoText] = useState(defaultDayInfo || '_click.a.date');
  const infoRef = useRef(null);
  const sliderRef = useRef(null);
  const cellRefs = useRef({});
  const hadSelectionRef = useRef(false);

  const thematicNames = ['Explore', 'Elevate', 'Endure'];

  const days = [];
  for (let d = startDay; d <= endDay; d++) {
    const status = d >= 20 && d <= 22 ? 'on' : (d >= 23 && d <= 26 ? '' : 'off');
    days.push({ day: d, status });
  }

  const positionSlider = useCallback((day, immediate = false) => {
    const slider = sliderRef.current;
    const cell = cellRefs.current[day];
    if (!slider || !cell) return;

    if (immediate) {
      slider.style.transition = 'none';
    }

    slider.style.width = `${cell.offsetWidth}px`;
    slider.style.height = `${cell.offsetHeight}px`;
    slider.style.transform = `translate3d(${cell.offsetLeft}px, ${cell.offsetTop}px, 0)`;

    if (immediate) {
      void slider.offsetWidth;
      slider.style.transition = '';
    }
  }, []);

  useEffect(() => {
    if (selectedDay === null) return undefined;
    const onResize = () => positionSlider(selectedDay, true);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [selectedDay, positionSlider]);

  const handleDayClick = (e, d, onIdx) => {
    Object.values(cellRefs.current).forEach((el) => {
      if (el) el.style.transform = '';
    });

    const prevDay = selectedDay;
    const isFirstClick = !hadSelectionRef.current;
    hadSelectionRef.current = true;

    setSelectedDay(d);
    setInfoText(`_day.0${onIdx + 1} // ${thematicNames[onIdx]}`);

    positionSlider(d, isFirstClick);

    if (infoRef.current) {
      const dir = prevDay === null || d >= prevDay ? 16 : -16;
      anime.remove(infoRef.current);
      anime({
        targets: infoRef.current,
        translateX: [dir, 0],
        opacity: [0.2, 1],
        duration: 420,
        easing: 'easeOutCubic'
      });
    }

    const numSpan = e.currentTarget.querySelector('span');
    if (numSpan) {
      anime.remove(numSpan);
      anime({
        targets: numSpan,
        scale: [0.9, 1],
        duration: 320,
        easing: 'easeOutCubic'
      });
    }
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
        <span
          ref={sliderRef}
          className={`cal-slider ${selectedDay !== null ? 'show' : ''}`}
          aria-hidden="true"
        />
        {days.map(({ day, status }) => {
          if (status === 'on') {
            const currentOnIdx = onIndex++;
            const isSelected = selectedDay === day;
            return (
              <div
                key={day}
                ref={(el) => {
                  if (el) cellRefs.current[day] = el;
                }}
                className={`on ${isSelected ? 'sel' : ''}`}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                onClick={(e) => handleDayClick(e, day, currentOnIdx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDayClick(e, day, currentOnIdx);
                  }
                }}
              >
                <span>{day}</span>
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
      <div className="dayinfo" ref={infoRef}>{infoText}</div>
    </div>
  );
}

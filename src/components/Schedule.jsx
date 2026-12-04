import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import anime from 'animejs';

export default function Schedule({ data }) {
  const { tag, heading, days } = data;
  const stageRef = useRef(null);
  const pinRefs = useRef([]);
  const glowPathRef = useRef(null);
  const hasDrawnRef = useRef(false);
  const [curve, setCurve] = useState({ width: 0, height: 0, d: '' });

  const updateCurve = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const pts = days
      .map((_, idx) => {
        const el = pinRefs.current[idx];
        if (!el) return null;

        let x = el.offsetWidth / 2;
        let y = el.offsetHeight / 2;
        let cur = el;
        while (cur && cur !== stage) {
          x += cur.offsetLeft;
          y += cur.offsetTop;
          cur = cur.offsetParent;
        }
        return { x, y };
      })
      .filter(Boolean);

    if (pts.length < 2) return;

    const isMobile = window.innerWidth <= 860;
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      if (isMobile) {
        const my = ((a.y + b.y) / 2).toFixed(1);
        d += ` C ${a.x.toFixed(1)} ${my}, ${b.x.toFixed(1)} ${my}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      } else {
        const mx = ((a.x + b.x) / 2).toFixed(1);
        d += ` C ${mx} ${a.y.toFixed(1)}, ${mx} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }
    }

    setCurve({
      width: stage.clientWidth,
      height: stage.clientHeight,
      d
    });
  }, [days]);

  useLayoutEffect(() => {
    updateCurve();
  }, [updateCurve]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => updateCurve());
      ro.observe(stage);
    }

    window.addEventListener('resize', updateCurve);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateCurve);
    }

    return () => {
      window.removeEventListener('resize', updateCurve);
      if (ro) ro.disconnect();
    };
  }, [updateCurve]);

  useEffect(() => {
    const stage = stageRef.current;
    const pathEl = glowPathRef.current;
    if (!stage || !pathEl || !curve.d || hasDrawnRef.current) return undefined;

    const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const len = pathEl.getTotalLength();
    if (!len) return undefined;

    if (rm) {
      pathEl.style.strokeDasharray = '';
      pathEl.style.strokeDashoffset = '';
      hasDrawnRef.current = true;
      return undefined;
    }

    pathEl.style.strokeDasharray = `${len}`;
    pathEl.style.strokeDashoffset = `${len}`;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !hasDrawnRef.current) {
          hasDrawnRef.current = true;
          io.disconnect();
          anime({
            targets: pathEl,
            strokeDashoffset: [len, 0],
            duration: 1200,
            easing: 'easeInOutCubic',
            complete: () => {
              pathEl.style.strokeDasharray = '';
              pathEl.style.strokeDashoffset = '';
            }
          });
        }
      },
      { threshold: 0.18 }
    );

    io.observe(stage);
    return () => io.disconnect();
  }, [curve.d]);

  return (
    <section className="pad sched-sec" id="schedule">
      <div className="wrap">
        <p className="tag">{tag}</p>
        <h2 className="grad">{heading}</h2>
        <div className="sch-stage" ref={stageRef}>
          {curve.d && curve.width > 0 && curve.height > 0 && (
            <svg
              className="sch-curve"
              width={curve.width}
              height={curve.height}
              viewBox={`0 0 ${curve.width} ${curve.height}`}
              fill="none"
              aria-hidden="true"
            >
              <path className="sch-track-base" d={curve.d} />
              <path ref={glowPathRef} className="sch-track-glow" d={curve.d} />
            </svg>
          )}
          <div className="sch-grid">
            {days.map((day, idx) => (
              <div className="sch-stop" key={day.id || idx}>
                <span
                  className="sch-pin"
                  ref={(el) => {
                    pinRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                />
                <article className="sch-card">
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

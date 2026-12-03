import React from 'react';

export default function Curtain({ data }) {
  const subtitle = data?.subtitle || 'ALL KERALA COMPUTER SOCIETY\nSTUDENT CONVENTION';
  const lines = subtitle.split('\n');

  return (
    <div className="curtain" aria-hidden="true">
      <span>
        <i className="wm"></i>
        <small>
          {lines.map((line, i) => (
            <React.Fragment key={i}>
              {i > 0 && (
                <>
                  <br className="curtain-br" />{' '}
                </>
              )}
              {line}
            </React.Fragment>
          ))}
        </small>
      </span>
    </div>
  );
}

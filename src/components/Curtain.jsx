import React from 'react';

export default function Curtain({ data }) {
  const subtitle = data?.subtitle || 'ALL KERALA COMPUTER SOCIETY STUDENT CONVENTION';

  return (
    <div className="curtain" aria-hidden="true">
      <span>
        <i className="wm"></i>
        <small>{subtitle}</small>
      </span>
    </div>
  );
}

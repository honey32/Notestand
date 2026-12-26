import * as React from 'react';

/** @public */
export const Cross: React.FC = () => {
  return (
    <svg className="icon cross" viewBox="0 0 100 100">
      <path d="M20 20 80 80" />
      <path d="M20 80 80 20" />
    </svg>
  );
};

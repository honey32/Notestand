import * as React from 'react';
import { LoadingSpinner } from '../commons/LoadingSpinner/LoadingSpinner';

export const LoadingSpinnerWrapper: React.FC<{ hidden: boolean }> = ({
  hidden,
}) => (
  <div className="score_loading_spinner_wrapper" hidden={hidden}>
    <LoadingSpinner />
  </div>
);

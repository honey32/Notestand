import * as React from 'react';

export const PopupMessage: React.FC<{ msg: string }> = ({ msg }) => (
  <div className="popup_message" hidden={!msg}>
    {msg}
  </div>
);

import React from 'react';

const MainBody = ({ children, className = '' }) => {
  // Bootstrap responsive container: uses container (responsive) with optional additional classes
  return (
    <div className={`container ${className}`.trim()}>
      {children}
    </div>
  );
};

export default MainBody;

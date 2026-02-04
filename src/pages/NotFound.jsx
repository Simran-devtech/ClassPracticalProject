import React from 'react';
import Home from './Home';

function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <Home /> {/* Reuse Home button */}
    </div>
  );
}

export default NotFound;

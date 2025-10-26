
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 my-8">
      <div className="w-16 h-16 border-4 border-brand-primary border-t-transparent border-solid rounded-full animate-spin"></div>
      <p className="text-brand-subtle text-lg animate-pulse">Analyzing reasoning...</p>
    </div>
  );
};

export default Loader;

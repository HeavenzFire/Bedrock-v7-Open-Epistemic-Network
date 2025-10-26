
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-8 md:py-12 border-b border-gray-700">
      <h1 className="text-4xl md:text-5xl font-bold text-brand-text mb-2">
        Bedrock v7
      </h1>
      <p className="text-lg md:text-xl text-brand-primary">
        An Open Epistemic Network
      </p>
      <p className="max-w-3xl mx-auto mt-4 text-brand-subtle">
        This platform doesn't just share information—it shares the <span className="text-brand-text font-semibold">reasoning about information</span>. Submit a claim to see its logical structure deconstructed.
      </p>
    </header>
  );
};

export default Header;

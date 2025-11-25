
import React from 'react';
import Spinner from './Spinner';

interface LogoGridProps {
  logos: string[];
  isLoading: boolean;
}

const SkeletonCard: React.FC = () => (
    <div className="aspect-square bg-[#1e1e3f] rounded-2xl p-4 animate-pulse border border-white/10">
        <div className="w-full h-full bg-gray-700 rounded-lg"></div>
    </div>
);

const LogoGrid: React.FC<LogoGridProps> = ({ logos, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (logos.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#1e1e3f] rounded-2xl p-8 text-center border-2 border-dashed border-gray-600">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
        <h3 className="text-xl font-semibold text-gray-300">Your logos will appear here</h3>
        <p className="text-gray-400 mt-2">Fill in the details on the left and click "Generate Logos" to start.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {logos.map((logo, index) => (
        <div key={index} className="group aspect-square bg-[#1e1e3f] rounded-2xl p-4 shadow-lg border border-white/10 transition-all duration-300 hover:shadow-pink-500/20 hover:border-pink-500/50 transform hover:-translate-y-1">
          <img src={logo} alt={`Generated logo ${index + 1}`} className="w-full h-full object-contain rounded-lg" />
        </div>
      ))}
    </div>
  );
};

export default LogoGrid;

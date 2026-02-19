import React from 'react';
import { Star, Bus, Coffee, ShieldCheck, TreePine } from 'lucide-react';

interface ScoreBarProps {
  label: string;
  score: number; // 0 to 5
  type: 'mobility' | 'lifestyle' | 'essentials' | 'environment';
}

const ScoreBar: React.FC<ScoreBarProps> = ({ label, score, type }) => {
  
  const getIcon = () => {
    switch(type) {
      case 'mobility': return <Bus className="w-4 h-4 text-blue-500" />;
      case 'lifestyle': return <Coffee className="w-4 h-4 text-orange-500" />;
      case 'essentials': return <ShieldCheck className="w-4 h-4 text-red-500" />;
      case 'environment': return <TreePine className="w-4 h-4 text-green-500" />;
      default: return <Star className="w-4 h-4 text-gray-500" />;
    }
  };

  const percentage = (score / 5) * 100;

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          {getIcon()}
          <span className="text-sm font-medium text-gray-700">{label}</span>
        </div>
        <span className="text-sm font-bold text-gray-900">{score} / 5</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000 ease-out" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ScoreBar;
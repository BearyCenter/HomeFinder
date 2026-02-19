import React from 'react';
import { Building2, Facebook, Mail, MessageCircle, Info } from 'lucide-react';

interface NavbarProps {
  onAboutClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAboutClick }) => {
  return (
    <nav className="h-16 bg-white shadow-md z-[1100] flex items-center justify-between px-4 md:px-6 relative">
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <Building2 size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900 leading-none">HomeFinder TH</h1>
          <p className="text-xs text-gray-500">บ้านในฝันบนทำเลศักยภาพ</p>
        </div>
      </div>

      {/* Right: Menu & Contacts */}
      <div className="flex items-center gap-3 md:gap-6">
        {/* Contact Icons (Desktop) */}
        <div className="hidden md:flex items-center gap-4 border-r border-gray-200 pr-6">
          <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors" title="Facebook">
            <Facebook size={20} />
          </a>
          <a href="#" className="text-gray-500 hover:text-[#06C755] transition-colors" title="Line">
            <MessageCircle size={20} />
          </a>
          <a href="mailto:contact@homefinder.th" className="text-gray-500 hover:text-red-500 transition-colors" title="Email">
            <Mail size={20} />
          </a>
        </div>

        {/* About Us Button */}
        <button 
          onClick={onAboutClick}
          className="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-full font-medium transition-colors text-sm md:text-base"
        >
          <Info size={18} className="text-blue-600" />
          <span>เกี่ยวกับเรา</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
import React, { useState, useEffect, useRef } from 'react';
import RealEstateMap from './components/RealEstateMap';
import DetailPanel from './components/DetailPanel';
import Navbar from './components/Navbar';
import AboutModal from './components/AboutModal';
import { Property } from './types';
import { Search, MapPin, XCircle } from 'lucide-react';
import { PROPERTIES } from './constants';

function App() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const handleMarkerClick = (property: Property) => {
    setSelectedProperty(property);
    setIsPanelOpen(true);
  };

  const handleClosePanel = () => {
    setIsPanelOpen(false);
  };
  
  // Close panel when pressing Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClosePanel();
        setIsSearchFocused(false);
        setIsAboutModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Handle clicks outside search to close suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter properties based on search query
  const filteredProperties = searchQuery.trim() === '' 
    ? [] 
    : PROPERTIES.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.zone.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const handleSearchSelect = (property: Property) => {
    handleMarkerClick(property);
    setIsSearchFocused(false);
    setSearchQuery(''); 
  };

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-gray-50">
      
      {/* Top Navigation Bar */}
      <Navbar onAboutClick={() => setIsAboutModalOpen(true)} />

      {/* Main Content Area (Map + Overlays) */}
      <div className="flex-1 relative w-full overflow-hidden">
        
        {/* Search Bar Overlay - Adjusted top position to sit nicely below Nav inside map area */}
        <div 
          ref={searchContainerRef}
          className="absolute top-4 left-4 right-4 md:left-4 md:w-96 z-[500] flex flex-col gap-2"
        >
          <div className="bg-white rounded-lg shadow-lg flex items-center p-3 border border-gray-100 relative transition-shadow focus-within:shadow-xl focus-within:border-blue-200">
            <Search className="text-gray-400 w-5 h-5 mr-3 shrink-0" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="ค้นหาทำเล, รหัสทรัพย์, ชื่อโครงการ..." 
              className="flex-1 outline-none text-gray-700 font-medium placeholder-gray-400 bg-transparent text-sm md:text-base"
            />
            {searchQuery && (
              <button 
                onClick={() => { setSearchQuery(''); setIsSearchFocused(true); }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Search Suggestions Dropdown */}
          {isSearchFocused && searchQuery && (
            <div className="bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden max-h-[60vh] overflow-y-auto custom-scrollbar animate-in fade-in slide-in-from-top-2 duration-200">
              {filteredProperties.length > 0 ? (
                <ul>
                  {filteredProperties.map((property) => (
                    <li key={property.id}>
                      <button
                        onClick={() => handleSearchSelect(property)}
                        className="w-full text-left p-3 hover:bg-blue-50 transition-colors flex items-start gap-3 border-b border-gray-50 last:border-none group"
                      >
                        <div className="bg-gray-100 rounded-md w-12 h-12 shrink-0 overflow-hidden">
                          <img 
                            src={property.media.images[0]} 
                            alt="" 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-gray-900 text-sm truncate pr-2">
                              {property.title}
                            </h4>
                            <span className="text-xs font-bold text-blue-600 whitespace-nowrap bg-blue-50 px-1.5 py-0.5 rounded">
                              {property.price}
                            </span>
                          </div>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <span className="font-medium mr-2 text-gray-400">#{property.id}</span>
                            <div className="flex items-center">
                              <MapPin size={10} className="mr-0.5" />
                              {property.location.zone}
                            </div>
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-4 text-center text-gray-500 text-sm">
                  ไม่พบผลลัพธ์สำหรับ "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>

        {/* Map Container */}
        <div className="absolute inset-0 z-0">
          <RealEstateMap 
            onMarkerClick={handleMarkerClick} 
            selectedPropertyId={selectedProperty?.id}
          />
        </div>

        {/* Detail Panel */}
        <DetailPanel 
          property={selectedProperty}
          isOpen={isPanelOpen}
          onClose={handleClosePanel}
        />
        
        {/* Background overlay for mobile when panel is open */}
        {isPanelOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-[900] md:hidden backdrop-blur-[1px]"
            onClick={handleClosePanel}
          ></div>
        )}
      </div>

      {/* About Modal */}
      <AboutModal 
        isOpen={isAboutModalOpen} 
        onClose={() => setIsAboutModalOpen(false)} 
      />

    </div>
  );
}

export default App;
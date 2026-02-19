import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import { Property } from '../types';
import { PROPERTIES, INITIAL_CENTER } from '../constants';
import { Home } from 'lucide-react';

// Import ReactDOMServer to render React components to static HTML for Leaflet icons
import ReactDOMServer from 'react-dom/server';

interface RealEstateMapProps {
  onMarkerClick: (property: Property) => void;
  selectedPropertyId?: string;
}

// Helper to update map view when selection changes
const MapController: React.FC<{ selectedProperty: Property | undefined }> = ({ selectedProperty }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedProperty) {
      map.flyTo(
        [selectedProperty.location.lat, selectedProperty.location.lng],
        16, // Zoom level on selection
        { animate: true, duration: 1.5 }
      );
    }
  }, [selectedProperty, map]);

  return null;
};

// Custom Marker Component
const CustomMarker: React.FC<{ 
  property: Property; 
  onClick: (p: Property) => void;
  isSelected: boolean;
}> = ({ property, onClick, isSelected }) => {
  
  // Create a custom icon using pure HTML/CSS structure
  const iconHtml = ReactDOMServer.renderToString(
    <div className={`
      relative group flex flex-col items-center justify-center cursor-pointer transition-all duration-300
      ${isSelected ? 'z-50 scale-110' : 'z-10 hover:z-40 hover:scale-105'}
    `}>
      {/* Price Bubble */}
      <div className={`
        px-3 py-1 rounded-full shadow-lg border-2 font-bold text-sm whitespace-nowrap
        ${isSelected 
          ? 'bg-blue-600 text-white border-white' 
          : 'bg-white text-gray-800 border-blue-500 hover:bg-blue-50'}
      `}>
        {property.price}
      </div>
      
      {/* Pointer Triangle */}
      <div className={`
        w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent
        ${isSelected ? 'border-t-blue-600' : 'border-t-blue-500'}
      `}></div>
      
      {/* Dot on the ground */}
      <div className="w-3 h-3 bg-black/20 rounded-full blur-[2px] mt-[-2px]"></div>
    </div>
  );

  const customIcon = new L.DivIcon({
    html: iconHtml,
    className: 'custom-leaflet-icon', // Handled in index.html or empty
    iconSize: [120, 50],
    iconAnchor: [60, 45], // Center horizontally, anchor near bottom
  });

  return (
    <Marker 
      position={[property.location.lat, property.location.lng]} 
      icon={customIcon}
      eventHandlers={{
        click: () => onClick(property),
      }}
    />
  );
};

const RealEstateMap: React.FC<RealEstateMapProps> = ({ onMarkerClick, selectedPropertyId }) => {
  const selectedProperty = PROPERTIES.find(p => p.id === selectedPropertyId);

  return (
    <MapContainer 
      center={[INITIAL_CENTER.lat, INITIAL_CENTER.lng]} 
      zoom={12} 
      zoomControl={false}
      className="outline-none"
      style={{ width: '100%', height: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      <ZoomControl position="bottomright" />

      <MapController selectedProperty={selectedProperty} />

      {PROPERTIES.map((property) => (
        <CustomMarker 
          key={property.id} 
          property={property} 
          onClick={onMarkerClick}
          isSelected={property.id === selectedPropertyId}
        />
      ))}
    </MapContainer>
  );
};

export default RealEstateMap;
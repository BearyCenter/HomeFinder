import React, { useState, useEffect } from 'react';
import { Property } from '../types';
import { 
  X, 
  Image as ImageIcon, 
  Video, 
  Rotate3d, 
  MapPin, 
  Share2, 
  BedDouble, 
  Bath, 
  Ruler, 
  Bus,
  Coffee,
  ShieldCheck,
  TreePine,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { LINE_OA_ID } from '../constants';

interface DetailPanelProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

type MediaType = 'images' | 'video' | '360';

const DetailPanel: React.FC<DetailPanelProps> = ({ property, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<MediaType>('images');
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Reset states when property changes
  useEffect(() => {
    if (property) {
      setActiveTab('images');
      setActiveImageIndex(0);
    }
  }, [property]);

  if (!property) return null;

  // Generate LINE Deep Link
  const lineMessage = `สวัสดีครับ สนใจบ้านรหัส ${property.id} - ${property.title}`;
  const lineLink = `https://line.me/R/ti/p/${LINE_OA_ID}?text=${encodeURIComponent(lineMessage)}`;

  // Determine container classes for transition
  // Updated: Changed to fixed position with top-16 (64px) for desktop to sit below Navbar
  const containerClasses = `
    fixed z-[1000] bg-white shadow-2xl transition-transform duration-500 ease-in-out
    md:top-16 md:left-0 md:right-auto md:h-[calc(100vh-64px)] md:w-[400px] md:border-r
    bottom-0 left-0 w-full h-[90vh] rounded-t-2xl md:rounded-none
    ${isOpen ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:-translate-x-full md:translate-y-0'}
  `;

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex < property.media.images.length - 1) {
      setActiveImageIndex(prev => prev + 1);
    } else {
      setActiveImageIndex(0); // Loop back
    }
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex > 0) {
      setActiveImageIndex(prev => prev - 1);
    } else {
      setActiveImageIndex(property.media.images.length - 1); // Loop to end
    }
  };

  return (
    <div className={containerClasses}>
      <div className="flex flex-col h-full relative">
        
        {/* Sticky Header: Title & Close */}
        <div className="flex items-start justify-between p-5 pb-2 bg-white z-10 rounded-t-2xl md:rounded-none">
          <h2 className="text-xl font-bold text-gray-900 leading-tight pr-4">
             {property.title}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 shrink-0"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar pb-24 px-5">
          
          {/* Price */}
          <div className="mb-3 mt-1">
             <h3 className="text-3xl font-extrabold text-blue-600">{property.price}</h3>
          </div>

          {/* Core Specs */}
          <div className="flex items-center gap-6 text-gray-700 mb-4">
            <div className="flex items-center gap-2">
              <BedDouble size={20} className="text-gray-400" />
              <span className="font-medium">{property.specs.bedrooms} ห้องนอน</span>
            </div>
            <div className="flex items-center gap-2">
              <Bath size={20} className="text-gray-400" />
              <span className="font-medium">{property.specs.bathrooms} ห้องน้ำ</span>
            </div>
            <div className="flex items-center gap-2">
              <Ruler size={20} className="text-gray-400" />
              <span className="font-medium">{property.specs.area}</span>
            </div>
          </div>

          {/* Divider */}
          <hr className="border-gray-100 mb-6" />

          {/* Media Section */}
          <div className="mb-6">
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden shadow-sm mb-3 relative group">
              {activeTab === 'images' && (
                <>
                  <img 
                    src={property.media.images[activeImageIndex]} 
                    alt={`${property.title} - ${activeImageIndex + 1}`} 
                    className="w-full h-full object-cover transition-opacity duration-300"
                  />
                  
                  {/* Image Navigation Overlays */}
                  {property.media.images.length > 1 && (
                    <>
                      <button 
                        onClick={handlePrevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-1.5 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button 
                        onClick={handleNextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-1.5 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ChevronRight size={20} />
                      </button>
                      
                      {/* Image Counter Badge */}
                      <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm">
                        {activeImageIndex + 1} / {property.media.images.length}
                      </div>
                    </>
                  )}
                </>
              )}
              {activeTab === 'video' && (
                <div className="w-full h-full flex items-center justify-center bg-black text-white">
                  <p>ตัวอย่างวิดีโอ (Placeholder)</p>
                </div>
              )}
               {activeTab === '360' && (
                <div className="w-full h-full flex items-center justify-center bg-gray-800 text-white">
                   <p>ตัวอย่างทัวร์ 360 (Placeholder)</p>
                </div>
              )}
            </div>

            {/* Thumbnail Strip (Only for Images tab) */}
            {activeTab === 'images' && property.media.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2 mb-3 custom-scrollbar snap-x">
                {property.media.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative shrink-0 w-20 h-14 rounded-md overflow-hidden border-2 transition-all snap-start ${
                      idx === activeImageIndex 
                        ? 'border-blue-600 ring-1 ring-blue-600 opacity-100' 
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Media Controls (Tab Selection) */}
            <div className="flex justify-center">
               <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                 <button 
                  onClick={() => setActiveTab('images')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'images' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                 >
                   <ImageIcon size={16} /> รูปภาพ
                 </button>
                 <button 
                  onClick={() => setActiveTab('video')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'video' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                 >
                   <Video size={16} /> วิดีโอ
                 </button>
                 <button 
                  onClick={() => setActiveTab('360')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === '360' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                 >
                   <Rotate3d size={16} /> 360°
                 </button>
               </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="flex items-center justify-between text-gray-500 text-sm mb-6 bg-gray-50 p-3 rounded-lg border border-gray-100">
             <div className="flex flex-col">
               <span className="text-xs text-gray-400 mb-0.5">รหัสทรัพย์</span>
               <span className="font-semibold text-gray-700">{property.id}</span>
             </div>
             <div className="w-px h-8 bg-gray-200"></div>
             <div className="flex flex-col items-end">
               <span className="text-xs text-gray-400 mb-0.5">โซน</span>
               <div className="flex items-center font-semibold text-gray-700">
                  <MapPin size={14} className="mr-1" />
                  {property.location.zone}
               </div>
             </div>
          </div>
          
          {/* Description Section */}
          <div className="mb-6">
            <h4 className="font-bold text-gray-900 text-lg mb-2">รายละเอียดทรัพย์</h4>
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Divider */}
          <hr className="border-gray-100 mb-6" />

          {/* Neighborhood Highlights */}
          <h4 className="font-bold text-gray-900 text-lg mb-4">จุดเด่นทำเล</h4>
          <div className="space-y-4">
             <div className="flex items-start gap-3">
               <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                 <Bus size={20} />
               </div>
               <div>
                 <h5 className="font-semibold text-gray-900 text-sm">การเดินทาง</h5>
                 <p className="text-sm text-gray-600 leading-relaxed">{property.highlights.mobility}</p>
               </div>
             </div>

             <div className="flex items-start gap-3">
               <div className="p-2 bg-orange-50 text-orange-600 rounded-lg shrink-0">
                 <Coffee size={20} />
               </div>
               <div>
                 <h5 className="font-semibold text-gray-900 text-sm">อาหารและไลฟ์สไตล์</h5>
                 <p className="text-sm text-gray-600 leading-relaxed">{property.highlights.lifestyle}</p>
               </div>
             </div>

             <div className="flex items-start gap-3">
               <div className="p-2 bg-red-50 text-red-600 rounded-lg shrink-0">
                 <ShieldCheck size={20} />
               </div>
               <div>
                 <h5 className="font-semibold text-gray-900 text-sm">ความอุ่นใจ</h5>
                 <p className="text-sm text-gray-600 leading-relaxed">{property.highlights.essentials}</p>
               </div>
             </div>

             <div className="flex items-start gap-3">
               <div className="p-2 bg-green-50 text-green-600 rounded-lg shrink-0">
                 <TreePine size={20} />
               </div>
               <div>
                 <h5 className="font-semibold text-gray-900 text-sm">สภาพแวดล้อม</h5>
                 <p className="text-sm text-gray-600 leading-relaxed">{property.highlights.environment}</p>
               </div>
             </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="absolute bottom-0 left-0 w-full p-4 bg-white border-t border-gray-100 pb-8 md:pb-4 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
          <div className="flex gap-3">
             <button className="p-3 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                <Share2 size={24} />
             </button>
            <a 
              href={lineLink}
              target="_blank"
              rel="noreferrer"
              className="flex-1 bg-[#06C755] hover:bg-[#05b34d] text-white font-bold rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-500/30 py-3 text-lg"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M22 10.5C22 15.19 17.52 19 12 19C11.13 19 10.28 18.91 9.47 18.73L6.5 20.5C6.18 20.69 5.79 20.46 5.79 20.09V17.37C2.93 15.96 1 13.4 1 10.5C1 5.81 5.48 2 11 2C16.52 2 21 5.81 21 10.5Z" />
              </svg>
              ติดต่อผ่าน LINE
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DetailPanel;
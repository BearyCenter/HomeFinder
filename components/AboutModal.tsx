import React from 'react';
import { X, Award, Users, Home, Facebook, Mail, MessageCircle } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-blue-600 p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
          <h2 className="text-2xl font-bold mb-1">เกี่ยวกับ HomeFinder TH</h2>
          <p className="text-blue-100 opacity-90">คู่คิดเรื่องบ้าน ตัวจริงเรื่องทำเล</p>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="text-gray-600 leading-relaxed mb-6">
            เราคือผู้นำด้านแพลตฟอร์มค้นหาที่อยู่อาศัยในเขตกรุงเทพฯ และปริมณฑล ด้วยประสบการณ์กว่า 10 ปี เรามุ่งมั่นคัดสรรบ้านและทาวน์โฮมคุณภาพดี บนทำเลที่เดินทางสะดวก สภาพแวดล้อมน่าอยู่ เพื่อให้คุณได้พบบ้านที่ใช่ในราคาที่คุ้มค่าที่สุด
          </p>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <Award className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <div className="font-bold text-gray-900">10+ ปี</div>
              <div className="text-xs text-gray-500">ประสบการณ์</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <Home className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div className="font-bold text-gray-900">500+</div>
              <div className="text-xs text-gray-500">โครงการ</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <Users className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div className="font-bold text-gray-900">10k+</div>
              <div className="text-xs text-gray-500">ลูกค้าไว้วางใจ</div>
            </div>
          </div>

          <hr className="border-gray-100 mb-6" />

          {/* Contact Channels List */}
          <h3 className="font-semibold text-gray-900 mb-4">ช่องทางติดต่อเรา</h3>
          <div className="space-y-3">
             <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group">
               <div className="bg-blue-100 text-blue-600 p-2 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                 <Facebook size={20} />
               </div>
               <span className="text-gray-700 font-medium">HomeFinder TH Official</span>
             </a>
             
             <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-50 transition-colors group">
               <div className="bg-green-100 text-[#06C755] p-2 rounded-full group-hover:bg-[#06C755] group-hover:text-white transition-colors">
                 <MessageCircle size={20} />
               </div>
               <span className="text-gray-700 font-medium">@homefinderth</span>
             </a>

             <a href="mailto:contact@homefinder.th" className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 transition-colors group">
               <div className="bg-red-100 text-red-500 p-2 rounded-full group-hover:bg-red-500 group-hover:text-white transition-colors">
                 <Mail size={20} />
               </div>
               <span className="text-gray-700 font-medium">contact@homefinder.th</span>
             </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;
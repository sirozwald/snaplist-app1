import React from 'react';
import { BrandIdentity as BrandIdentityType } from '../lib/gemini';
import { Palette, Feather, Users, Store } from 'lucide-react';
import { motion } from 'motion/react';

interface BrandIdentityProps {
  data: BrandIdentityType;
}

export function BrandIdentity({ data }: BrandIdentityProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-purple-50/50 to-white">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Store className="w-5 h-5 text-purple-600" />
          Brand Identity Kit
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Instant branding suggestions based on your product style.
        </p>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Shop Name & Slogan */}
        <div className="space-y-4">
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
            <h4 className="text-xs font-bold text-purple-700 uppercase tracking-wide mb-1">Suggested Shop Name</h4>
            <p className="text-xl font-bold text-gray-900">{data.shopName}</p>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Slogan</h4>
            <p className="text-lg font-medium text-gray-800 italic">"{data.slogan}"</p>
          </div>
        </div>

        {/* Brand Voice & Audience */}
        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
              <Feather className="w-4 h-4" />
              Brand Voice
            </h4>
            <p className="text-sm text-gray-700 bg-white border border-gray-200 p-3 rounded-lg">
              {data.brandVoice}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Target Audience
            </h4>
            <p className="text-sm text-gray-700 bg-white border border-gray-200 p-3 rounded-lg">
              {data.targetAudience}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Color Palette
            </h4>
            <div className="flex gap-2">
              {data.colors.map((color, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div 
                    className="w-10 h-10 rounded-full border border-gray-200 shadow-sm"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-[10px] font-mono text-gray-500">{color}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

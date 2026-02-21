import React from 'react';
import { SEOKeywords as SEOKeywordsType } from '../lib/gemini';
import { Search, TrendingUp, Key, Hash } from 'lucide-react';
import { motion } from 'motion/react';

interface SEOKeywordsProps {
  data: SEOKeywordsType;
}

export function SEOKeywords({ data }: SEOKeywordsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-blue-50/50 to-white">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Search className="w-5 h-5 text-blue-600" />
          SEO Keyword Magic
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          High-traffic search terms to boost your visibility.
        </p>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* High Traffic */}
        <div>
          <h4 className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            High Volume Terms
          </h4>
          <div className="flex flex-wrap gap-2">
            {data.highTraffic.map((kw, i) => (
              <span key={i} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-100">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Long Tail */}
        <div>
          <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-3 flex items-center gap-2">
            <Key className="w-4 h-4" />
            Long Tail (Low Competition)
          </h4>
          <div className="flex flex-wrap gap-2">
            {data.longTail.map((kw, i) => (
              <span key={i} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium border border-emerald-100">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Backend Keywords */}
        <div>
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <Search className="w-4 h-4" />
            Backend Search Terms (Hidden)
          </h4>
          <p className="text-xs text-gray-400 mb-2">Copy these into Amazon/eBay "Search Terms" field.</p>
          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600 font-mono break-all">
            {data.backendKeywords.join(' ')}
          </div>
        </div>

        {/* Hashtags */}
        <div>
          <h4 className="text-xs font-bold text-pink-600 uppercase tracking-wide mb-3 flex items-center gap-2">
            <Hash className="w-4 h-4" />
            Social Hashtags
          </h4>
          <div className="flex flex-wrap gap-2">
            {data.hashtags.map((tag, i) => (
              <span key={i} className="text-sm text-gray-600 hover:text-pink-600 transition-colors cursor-pointer">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

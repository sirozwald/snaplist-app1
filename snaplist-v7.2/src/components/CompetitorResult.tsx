import React from 'react';
import { CompetitorAnalysis } from '../lib/gemini';
import { motion } from 'motion/react';
import { Target, TrendingDown, TrendingUp, Lightbulb, AlertTriangle, Search } from 'lucide-react';

interface CompetitorResultProps {
  data: CompetitorAnalysis;
}

export function CompetitorResult({ data }: CompetitorResultProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Competitor Analysis</h2>
        </div>
        <p className="text-gray-500">
          Strategic breakdown of the uploaded listing. Use this intel to outrank them.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-emerald-700 uppercase tracking-wider flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4" />
            Their Strengths
          </h3>
          <ul className="space-y-3">
            {data.strengths.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-rose-700 uppercase tracking-wider flex items-center gap-2 mb-4">
            <TrendingDown className="w-4 h-4" />
            Their Weaknesses
          </h3>
          <ul className="space-y-3">
            {data.weaknesses.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Strategy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
          <h4 className="font-semibold text-indigo-900 mb-2 flex items-center gap-2">
            <Search className="w-4 h-4" />
            Keyword Gaps
          </h4>
          <p className="text-sm text-indigo-700 mb-3">Keywords they missed:</p>
          <div className="flex flex-wrap gap-2">
            {data.keywordGaps.map((kw, i) => (
              <span key={i} className="px-2 py-1 bg-white rounded-md text-xs font-medium text-indigo-600 border border-indigo-100">
                {kw}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
          <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Pricing Strategy
          </h4>
          <p className="text-sm text-amber-800 mb-3">
            {data.pricingStrategy}
          </p>
          <div className="pt-3 border-t border-amber-200/50">
             <h5 className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-1">Est. Sales Volume</h5>
             <p className="text-lg font-bold text-amber-900">{data.estimatedSales}</p>
          </div>
        </div>

        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
          <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            How to Win
          </h4>
          <ul className="space-y-2">
            {data.improvementSuggestions.slice(0, 3).map((tip, i) => (
              <li key={i} className="text-xs text-blue-800 flex items-start gap-2">
                <span className="font-bold">•</span> {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

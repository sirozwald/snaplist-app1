import React from 'react';
import { ListingHealth as ListingHealthType } from '../lib/gemini';
import { CheckCircle2, AlertTriangle, XCircle, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface ListingHealthProps {
  data: ListingHealthType;
}

export function ListingHealth({ data }: ListingHealthProps) {
  let color = 'text-emerald-600';
  let bg = 'bg-emerald-50';
  let border = 'border-emerald-100';
  let icon = CheckCircle2;

  if (data.score < 70) {
    color = 'text-amber-600';
    bg = 'bg-amber-50';
    border = 'border-amber-100';
    icon = AlertTriangle;
  }
  if (data.score < 50) {
    color = 'text-rose-600';
    bg = 'bg-rose-50';
    border = 'border-rose-100';
    icon = XCircle;
  }

  const Icon = icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-semibold text-gray-900">Listing Health Score</h3>
        </div>
        <div className={cn("flex items-center gap-2 px-3 py-1 rounded-full border", bg, border, color)}>
          <span className="text-xl font-bold">{data.score}</span>
          <span className="text-xs font-medium uppercase">/ 100</span>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Issues */}
        <div>
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <XCircle className="w-4 h-4 text-rose-500" />
            Issues Found
          </h4>
          {data.issues.length > 0 ? (
            <ul className="space-y-2">
              {data.issues.map((issue, i) => (
                <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                  {issue}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500 italic">No major issues found.</p>
          )}
        </div>

        {/* Improvements */}
        <div>
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Quick Wins
          </h4>
          {data.improvements.length > 0 ? (
            <ul className="space-y-2">
              {data.improvements.map((imp, i) => (
                <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  {imp}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500 italic">Listing looks great!</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

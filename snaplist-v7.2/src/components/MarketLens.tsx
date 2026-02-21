import React from 'react';
import { MarketAnalysis } from '../lib/gemini';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TrendingUp, Users, Calendar, DollarSign, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

interface MarketLensProps {
  data: MarketAnalysis;
}

export function MarketLens({ data }: MarketLensProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-indigo-50/50 to-white">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-indigo-600" />
          Market Lens™
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Real-time market intelligence for this item category.
        </p>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Key Metrics */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
            <div className="flex items-center gap-2 text-emerald-700 mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wide">Demand</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{data.demandLevel}</div>
            <p className="text-xs text-emerald-600 mt-1">Based on search volume</p>
          </div>

          <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
            <div className="flex items-center gap-2 text-blue-700 mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wide">Competition</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{data.competitorCount}</div>
            <p className="text-xs text-blue-600 mt-1">Active listings found</p>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
            <div className="flex items-center gap-2 text-amber-700 mb-1">
              <Calendar className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wide">Seasonality</span>
            </div>
            <div className="text-sm font-medium text-gray-900 leading-snug">{data.seasonality}</div>
          </div>
        </div>

        {/* Price History Chart */}
        <div className="md:col-span-2 bg-gray-50 rounded-xl p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-gray-700">6-Month Price Trend</h4>
            <div className="flex items-center gap-1 text-xs font-medium text-gray-500 bg-white px-2 py-1 rounded-md shadow-sm">
              <DollarSign className="w-3 h-3" />
              Avg: ${data.averagePrice}
            </div>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.priceHistory}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 12, fill: '#6b7280'}} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 12, fill: '#6b7280'}} 
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  formatter={(value: number) => [`$${value}`, 'Avg Price']}
                />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#6366f1" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorPrice)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

import React, { useState, useEffect } from 'react';
import { ProfitCalculator as ProfitCalculatorType } from '../lib/gemini';
import { DollarSign, Calculator, TrendingUp, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ProfitCalculatorProps {
  initialData: ProfitCalculatorType;
}

export function ProfitCalculator({ initialData }: ProfitCalculatorProps) {
  const [cost, setCost] = useState(initialData.manufacturingCost);
  const [shipping, setShipping] = useState(initialData.shippingCost);
  const [price, setPrice] = useState(initialData.recommendedPrice);
  const [feePercent, setFeePercent] = useState(initialData.platformFeePercentage);

  const totalCost = cost + shipping + (price * (feePercent / 100));
  const profit = price - totalCost;
  const margin = (profit / price) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-emerald-50/50 to-white">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Calculator className="w-5 h-5 text-emerald-600" />
          Smart Profit Calculator
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Calculate your real profit after fees and costs.
        </p>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">
              Selling Price ($)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 text-sm">$</span>
              </div>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="block w-full pl-7 pr-3 py-2 border border-gray-200 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">
                Item Cost ($)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 text-sm">$</span>
                </div>
                <input
                  type="number"
                  value={cost}
                  onChange={(e) => setCost(Number(e.target.value))}
                  className="block w-full pl-7 pr-3 py-2 border border-gray-200 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">
                Shipping ($)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 text-sm">$</span>
                </div>
                <input
                  type="number"
                  value={shipping}
                  onChange={(e) => setShipping(Number(e.target.value))}
                  className="block w-full pl-7 pr-3 py-2 border border-gray-200 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1 uppercase tracking-wide">
              Platform Fee (%)
            </label>
            <div className="relative">
              <input
                type="number"
                value={feePercent}
                onChange={(e) => setFeePercent(Number(e.target.value))}
                className="block w-full pl-3 pr-8 py-2 border border-gray-200 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-gray-500 text-sm">%</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-1">eBay/Etsy typically charge 10-15%</p>
          </div>
        </div>

        {/* Results */}
        <div className="bg-gray-50 rounded-xl p-6 flex flex-col justify-center space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-gray-200">
             <span className="text-sm text-gray-600">Total Fees & Costs</span>
             <span className="font-medium text-gray-900">-${totalCost.toFixed(2)}</span>
          </div>
          
          <div>
            <div className="flex justify-between items-end mb-1">
              <span className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Net Profit</span>
              <span className={`text-3xl font-bold ${profit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                ${profit.toFixed(2)}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
              <div 
                className={`h-2.5 rounded-full ${profit >= 0 ? 'bg-emerald-500' : 'bg-rose-500'}`} 
                style={{ width: `${Math.min(Math.max(margin, 0), 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between mt-2 text-xs">
              <span className="text-gray-500">Margin</span>
              <span className={`font-medium ${margin >= 20 ? 'text-emerald-600' : 'text-amber-600'}`}>
                {margin.toFixed(1)}%
              </span>
            </div>
          </div>

          {margin < 15 && profit > 0 && (
            <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg text-amber-700 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>Low margin warning. Consider raising price or reducing shipping costs.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

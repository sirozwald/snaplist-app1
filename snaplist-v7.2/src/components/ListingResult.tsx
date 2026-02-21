import React, { useState } from 'react';
import { ListingData } from '../lib/gemini';
import { Copy, Check, Tag, DollarSign, Box, Sparkles, RefreshCw, Send, Download, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';
import { MarketLens } from './MarketLens';
import { ListingHealth } from './ListingHealth';
import { ProfitCalculator } from './ProfitCalculator';
import { BrandIdentity } from './BrandIdentity';
import { SEOKeywords } from './SEOKeywords';

interface ListingResultProps {
  data: ListingData;
  onRefine: (instruction: string) => void;
  isRefining: boolean;
}

type Platform = 'general' | 'ebay' | 'etsy' | 'shopify' | 'social';

export function ListingResult({ data, onRefine, isRefining }: ListingResultProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Platform>('general');
  const [refinementText, setRefinementText] = useState('');

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleExportCSV = () => {
    const headers = ['Title', 'Description', 'Price', 'Category', 'Condition', 'Keywords'];
    const row = [
      `"${data.general.title.replace(/"/g, '""')}"`,
      `"${data.general.description.replace(/"/g, '""')}"`,
      `"${data.priceEstimate}"`,
      `"${data.category}"`,
      `"${data.condition}"`,
      `"${data.general.keywords.join(', ')}"`
    ];
    
    const csvContent = "data:text/csv;charset=utf-8," + headers.join(',') + "\n" + row.join(',');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "listing_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    // Simple print trigger for now, in a real app would use jsPDF
    window.print();
  };

  const CopyButton = ({ text, field }: { text: string, field: string }) => (
    <button
      onClick={() => copyToClipboard(text, field)}
      className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
      title="Copy to clipboard"
    >
      {copiedField === field ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
    </button>
  );

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (refinementText.trim()) {
      onRefine(refinementText);
      setRefinementText('');
    }
  };

  const currentListing = activeTab === 'social' ? null : data[activeTab];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-6"
    >
      {/* Top Actions: Export */}
      <div className="flex justify-end gap-2">
        <button 
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-indigo-600 transition-colors"
        >
          <FileText className="w-4 h-4" />
          Export CSV
        </button>
        <button 
          onClick={handleExportPDF}
          className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-indigo-600 transition-colors"
        >
          <Download className="w-4 h-4" />
          Print / PDF
        </button>
      </div>

      {/* Platform Tabs */}
      <div className="flex p-1 bg-gray-100 rounded-xl overflow-x-auto">
        {(['general', 'ebay', 'etsy', 'shopify', 'social'] as Platform[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize whitespace-nowrap",
              activeTab === tab 
                ? "bg-white text-indigo-600 shadow-sm" 
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'social' ? (
        <div className="space-y-6">
           {/* Instagram */}
           <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-pink-600 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                  Instagram
                </h3>
                <CopyButton text={data.socialMedia.instagram} field="instagram" />
              </div>
              <p className="text-gray-600 whitespace-pre-wrap">{data.socialMedia.instagram}</p>
           </div>

           {/* TikTok */}
           <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-black uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-black"></span>
                  TikTok Script
                </h3>
                <CopyButton text={data.socialMedia.tiktok} field="tiktok" />
              </div>
              <p className="text-gray-600 whitespace-pre-wrap">{data.socialMedia.tiktok}</p>
           </div>

           {/* Twitter */}
           <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-blue-500 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  Twitter / X
                </h3>
                <CopyButton text={data.socialMedia.twitter} field="twitter" />
              </div>
              <p className="text-gray-600 whitespace-pre-wrap">{data.socialMedia.twitter}</p>
           </div>
        </div>
      ) : (
        <>
          {/* Header Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            {/* Detected Details Badge */}
            {data.detectedDetails && (data.detectedDetails.brand || data.detectedDetails.barcode) && (
              <div className="mb-4 p-3 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-3">
                <div className="p-1.5 bg-blue-100 rounded-lg text-blue-600">
                  <Box className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-0.5">
                    Scanner Detected
                  </p>
                  <div className="text-sm text-blue-900 flex flex-wrap gap-x-4 gap-y-1">
                    {data.detectedDetails.brand && (
                      <span><span className="font-medium text-blue-600">Brand:</span> {data.detectedDetails.brand}</span>
                    )}
                    {data.detectedDetails.model && (
                      <span><span className="font-medium text-blue-600">Model:</span> {data.detectedDetails.model}</span>
                    )}
                    {data.detectedDetails.barcode && (
                      <span><span className="font-medium text-blue-600">UPC:</span> {data.detectedDetails.barcode}</span>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wide">
                    {data.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                    {data.condition}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 leading-tight">
                  {currentListing!.title}
                </h2>
              </div>
              <CopyButton text={currentListing!.title} field="title" />
            </div>
            
            <div className="flex items-center gap-2 text-2xl font-light text-gray-900">
              <DollarSign className="w-6 h-6 text-emerald-500" strokeWidth={1.5} />
              {data.priceEstimate}
            </div>
          </div>

          {/* Description Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Description
              </h3>
              <CopyButton text={currentListing!.description} field="description" />
            </div>
            <div className="prose prose-sm prose-gray max-w-none text-gray-600">
              <ReactMarkdown>{currentListing!.description}</ReactMarkdown>
            </div>
          </div>

          {/* Features & Keywords Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Features (Shared across platforms) */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                  <Box className="w-4 h-4 text-indigo-500" />
                  Key Features
                </h3>
                <CopyButton text={data.features.join('\n')} field="features" />
              </div>
              <ul className="space-y-3">
                {data.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Keywords / Tags (Platform specific) */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                  <Tag className="w-4 h-4 text-rose-500" />
                  {activeTab === 'etsy' ? 'Tags' : 'Keywords'}
                </h3>
                {/* Handle different keyword structures */}
                {activeTab === 'shopify' && 'seoDescription' in currentListing! ? (
                   <CopyButton text={(currentListing as any).seoDescription} field="seoDescription" />
                ) : (
                   <CopyButton text={((currentListing as any).keywords || []).join(', ')} field="keywords" />
                )}
              </div>
              
              {activeTab === 'shopify' ? (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-2">SEO Description</p>
                  <p className="text-sm text-gray-600">{(currentListing as any).seoDescription}</p>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {((currentListing as any).keywords || []).map((keyword: string, i: number) => (
                    <span 
                      key={i}
                      className="px-3 py-1 rounded-lg bg-gray-50 text-gray-600 text-xs font-medium border border-gray-100"
                    >
                      #{keyword.replace(/\s+/g, '')}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Listing Health Score */}
      {data.listingHealth && <ListingHealth data={data.listingHealth} />}

      {/* Brand Identity Kit */}
      {data.brandIdentity && <BrandIdentity data={data.brandIdentity} />}

      {/* SEO Keywords */}
      {data.seoKeywords && <SEOKeywords data={data.seoKeywords} />}

      {/* Profit Calculator */}
      {data.profitCalculator && <ProfitCalculator initialData={data.profitCalculator} />}

      {/* Market Lens */}
      {data.marketAnalysis && <MarketLens data={data.marketAnalysis} />}

      {/* Refinement Section */}
      <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 shadow-sm border border-indigo-100">
        <h3 className="text-sm font-semibold text-indigo-900 uppercase tracking-wider flex items-center gap-2 mb-4">
          <RefreshCw className={cn("w-4 h-4", isRefining && "animate-spin")} />
          Refine Results
        </h3>
        <form onSubmit={handleRefineSubmit} className="flex gap-3">
          <input
            type="text"
            value={refinementText}
            onChange={(e) => setRefinementText(e.target.value)}
            placeholder="e.g., 'Make it sound more luxurious' or 'Add measurements'"
            className="flex-1 px-4 py-2.5 rounded-xl border border-indigo-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-indigo-300"
            disabled={isRefining}
          />
          <button
            type="submit"
            disabled={isRefining || !refinementText.trim()}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-xl transition-colors flex items-center gap-2"
          >
            {isRefining ? (
              <span className="text-sm font-medium">Updating...</span>
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
}

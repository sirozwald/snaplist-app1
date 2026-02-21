import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { ImageUploader } from './components/ImageUploader';
import { ListingResult } from './components/ListingResult';
import { PricingSection } from './components/PricingSection';
import { CompetitorResult } from './components/CompetitorResult';
import { SupportChat } from './components/SupportChat';
import { BrandSettings, BrandConfig, THEME_COLORS } from './components/BrandSettings';
import { generateListing, ListingData, removeBackground, enhanceImage, generateScene, GenerationMode } from './lib/gemini';
import { Loader2, Sparkles, ShoppingBag, Globe, Eraser, Wand2, Target, ScanLine, Image as ImageIcon, Download, Settings, LogOut, User, Layers, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from './lib/utils';
import { zipData } from './zipData';
import { Terms, Privacy } from './pages/Legal';
import { Auth } from './pages/Auth';
import { BulkUploader } from './components/BulkUploader';
import { Dashboard } from './pages/Dashboard';
import { LayoutDashboard } from 'lucide-react';

const LANGUAGES = [
  'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Japanese', 'Chinese'
];

const SCENES = [
  "Marble Countertop", "Cozy Living Room", "Nature Podium", "Minimalist Studio", "Urban Street", "Luxury Hotel"
];

function MainApp() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [listingData, setListingData] = useState<ListingData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState('English');
  const [mode, setMode] = useState<GenerationMode>('listing');
  const [showSceneMenu, setShowSceneMenu] = useState(false);
  const [loadingText, setLoadingText] = useState('Analyzing...');
  const [showBrandSettings, setShowBrandSettings] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [brandConfig, setBrandConfig] = useState<BrandConfig>({
    shopName: '',
    brandVoice: 'Professional',
    defaultHashtags: '',
    themeColor: 'indigo'
  });
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    // Check auth status
    fetch('/api/me')
      .then(res => {
        if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
          return res.json();
        }
        throw new Error('Not a JSON response');
      })
      .then(data => {
        if (data.user) setUser(data.user);
      })
      .catch(() => {
        // Silently fail if API is unreachable (e.g. static hosting)
      });

    const savedData = localStorage.getItem('snaplist_data');
    const savedMode = localStorage.getItem('snaplist_mode');
    const savedBrand = localStorage.getItem('snaplist_brand');
    
    if (savedData) setListingData(JSON.parse(savedData));
    if (savedMode) setMode(savedMode as GenerationMode);
    if (savedBrand) setBrandConfig(JSON.parse(savedBrand));
  }, []);

  useEffect(() => {
    if (listingData) localStorage.setItem('snaplist_data', JSON.stringify(listingData));
    if (mode) localStorage.setItem('snaplist_mode', mode);
    localStorage.setItem('snaplist_brand', JSON.stringify(brandConfig));
  }, [listingData, mode, brandConfig]);

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    setUser(null);
    window.location.href = '/login';
  };

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setListingData(null);
    setError(null);
    localStorage.removeItem('snaplist_data');
  };

  const handleClear = () => {
    setSelectedImage(null);
    setListingData(null);
    setError(null);
    localStorage.removeItem('snaplist_data');
  };

  const cycleLoadingText = () => {
    const texts = [
      "Analyzing image details...",
      "Identifying brand & model...",
      "Researching market prices...",
      "Spying on competitors...",
      "Writing SEO descriptions...",
      "Optimizing keywords...",
      "Calculating profit margins...",
      "Finalizing your listing..."
    ];
    let i = 0;
    return setInterval(() => {
      setLoadingText(texts[i % texts.length]);
      i++;
    }, 2000);
  };

  const handleGenerate = async (instruction?: string) => {
    if (!selectedImage) return;

    setIsGenerating(true);
    setError(null);
    const interval = cycleLoadingText();

    try {
      const data = await generateListing(selectedImage, instruction, language, mode, brandConfig);
      setListingData(data);
      
      // Save to DB if logged in
      if (user) {
        await fetch('/api/listings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: data.general.title,
            content: data,
            imageUrl: 'placeholder' // In a real app we'd upload to S3/Cloudinary
          })
        });
      }
    } catch (err) {
      setError("Failed to generate results. Please try again.");
      console.error(err);
    } finally {
      setIsGenerating(false);
      clearInterval(interval);
      setLoadingText('Analyzing...');
    }
  };

  const handleRemoveBackground = async () => {
    if (!selectedImage) return;
    
    setIsProcessingImage(true);
    try {
      const newImageBase64 = await removeBackground(selectedImage);
      const res = await fetch(newImageBase64);
      const blob = await res.blob();
      const file = new File([blob], "processed_image.png", { type: "image/png" });
      setSelectedImage(file);
    } catch (err) {
      console.error(err);
      setError("Failed to remove background.");
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleEnhanceImage = async () => {
    if (!selectedImage) return;
    
    setIsProcessingImage(true);
    try {
      const newImageBase64 = await enhanceImage(selectedImage);
      const res = await fetch(newImageBase64);
      const blob = await res.blob();
      const file = new File([blob], "enhanced_image.png", { type: "image/png" });
      setSelectedImage(file);
    } catch (err) {
      console.error(err);
      setError("Failed to enhance image.");
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleGenerateScene = async (scene: string) => {
    if (!selectedImage) return;
    
    setIsProcessingImage(true);
    setShowSceneMenu(false);
    try {
      const newImageBase64 = await generateScene(selectedImage, scene);
      const res = await fetch(newImageBase64);
      const blob = await res.blob();
      const file = new File([blob], `scene_${scene.replace(/\s/g, '_')}.png`, { type: "image/png" });
      setSelectedImage(file);
    } catch (err) {
      console.error(err);
      setError("Failed to generate scene.");
    } finally {
      setIsProcessingImage(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans selection:bg-indigo-100 selection:text-indigo-900 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12 relative">
          <div className="absolute right-0 top-0 flex gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>
            <button
              onClick={() => setShowBrandSettings(true)}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all"
              title="Brand Settings"
            >
              <Settings className="w-6 h-6" />
            </button>
            {user ? (
              <>
                <Link to="/dashboard" className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-full transition-all" title="Dashboard">
                  <LayoutDashboard className="w-6 h-6" />
                </Link>
                <Link to="/bulk" className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-full transition-all" title="Bulk Upload">
                  <Layers className="w-6 h-6" />
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                  title="Logout"
                >
                  <LogOut className="w-6 h-6" />
                </button>
              </>
            ) : (
              <Link to="/login" className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-full hover:bg-indigo-100 transition-colors">
                Sign In
              </Link>
            )}
          </div>

          <div className="inline-flex items-center justify-center p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-sm mb-6 border border-gray-100 dark:border-gray-800">
            <ShoppingBag className={cn("w-8 h-8", `text-${brandConfig.themeColor}-600`)} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            {brandConfig.shopName || 'SnapList'}
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Turn product photos into professional e-commerce listings in seconds. 
            Powered by Gemini AI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-24">
          
          {/* Left Column: Upload & Controls */}
          <div className="lg:col-span-5 space-y-6 sticky top-8">
            
            {/* Mode Switcher */}
            <div className="bg-white dark:bg-gray-900 p-1.5 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex">
              <button
                onClick={() => { setMode('listing'); setListingData(null); }}
                className={cn(
                  "flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2",
                  mode === 'listing' 
                    ? `bg-${brandConfig.themeColor}-50 dark:bg-${brandConfig.themeColor}-900/30 text-${brandConfig.themeColor}-700 dark:text-${brandConfig.themeColor}-300 shadow-sm` 
                    : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                )}
              >
                <ScanLine className="w-4 h-4" />
                Create Listing
              </button>
              <button
                onClick={() => { setMode('competitor'); setListingData(null); }}
                className={cn(
                  "flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2",
                  mode === 'competitor' 
                    ? "bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 shadow-sm" 
                    : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                )}
              >
                <Target className="w-4 h-4" />
                Competitor Spy
              </button>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl p-2 shadow-sm border border-gray-100 dark:border-gray-800">
              <ImageUploader 
                onImageSelect={handleImageSelect}
                selectedImage={selectedImage}
                onClear={handleClear}
                isGenerating={isGenerating || isProcessingImage}
              />
            </div>

            {/* Controls */}
            {selectedImage && !listingData && (
              <div className="space-y-4">
                {/* Language Selector */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium">
                    <Globe className="w-5 h-5 text-indigo-500" />
                    <span>Language</span>
                  </div>
                  <select 
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none"
                  >
                    {LANGUAGES.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>

                {/* Image Tools - Only in Listing Mode */}
                {mode === 'listing' && (
                  <div className="grid grid-cols-3 gap-2">
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={handleRemoveBackground}
                      disabled={isProcessingImage || isGenerating}
                      className="py-3 px-2 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 rounded-2xl font-semibold text-xs shadow-sm transition-all flex flex-col items-center justify-center gap-2 h-24"
                    >
                      {isProcessingImage ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Eraser className="w-5 h-5 text-indigo-500" />
                      )}
                      Remove BG
                    </motion.button>

                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={handleEnhanceImage}
                      disabled={isProcessingImage || isGenerating}
                      className="py-3 px-2 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 rounded-2xl font-semibold text-xs shadow-sm transition-all flex flex-col items-center justify-center gap-2 h-24"
                    >
                      {isProcessingImage ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Wand2 className="w-5 h-5 text-amber-500" />
                      )}
                      Enhance
                    </motion.button>

                    <div className="relative">
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => setShowSceneMenu(!showSceneMenu)}
                        disabled={isProcessingImage || isGenerating}
                        className="w-full py-3 px-2 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 rounded-2xl font-semibold text-xs shadow-sm transition-all flex flex-col items-center justify-center gap-2 h-24"
                      >
                        {isProcessingImage ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-emerald-500" />
                        )}
                        AI Studio
                      </motion.button>
                      
                      {showSceneMenu && (
                        <div className="absolute bottom-full left-0 w-48 mb-2 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden z-20">
                          {SCENES.map((scene) => (
                            <button
                              key={scene}
                              onClick={() => handleGenerateScene(scene)}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                            >
                              {scene}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Generate Button */}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => handleGenerate()}
                  disabled={isGenerating || isProcessingImage}
                  className={cn(
                    "w-full py-4 px-6 text-white rounded-2xl font-semibold text-lg shadow-lg transition-all flex items-center justify-center gap-2 group",
                    mode === 'listing' 
                      ? `bg-${brandConfig.themeColor}-600 hover:bg-${brandConfig.themeColor}-700 shadow-${brandConfig.themeColor}-200 disabled:bg-${brandConfig.themeColor}-400`
                      : "bg-rose-600 hover:bg-rose-700 shadow-rose-200 disabled:bg-rose-400"
                  )}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {loadingText}
                    </>
                  ) : (
                    <>
                      {mode === 'listing' ? <Sparkles className="w-5 h-5" /> : <Target className="w-5 h-5" />}
                      {mode === 'listing' ? 'Generate Listing' : 'Analyze Competitor'}
                    </>
                  )}
                </motion.button>
              </div>
            )}

            {error && (
              <div className="p-4 rounded-xl bg-red-50 text-red-600 text-sm font-medium border border-red-100">
                {error}
              </div>
            )}
            
            {/* Tips */}
            {!listingData && !isGenerating && !isProcessingImage && (
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Pro Tips</h3>
                <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-gray-400" />
                    {mode === 'listing' ? 'Use good lighting for better accuracy' : 'Upload a clear screenshot of the listing'}
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-gray-400" />
                    {mode === 'listing' ? 'Capture the entire product in the frame' : 'Include price and title in screenshot'}
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-gray-400" />
                    {mode === 'listing' ? 'Neutral backgrounds work best' : 'Capture reviews if possible'}
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7">
            {listingData ? (
              mode === 'listing' ? (
                <ListingResult 
                  data={listingData} 
                  onRefine={(instruction) => handleGenerate(instruction)}
                  isRefining={isGenerating}
                />
              ) : (
                listingData.competitorAnalysis && <CompetitorResult data={listingData.competitorAnalysis} />
              )
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl bg-gray-50/50 dark:bg-gray-900/50">
                <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-2xl shadow-sm flex items-center justify-center mb-4">
                  {mode === 'listing' ? <Sparkles className="w-8 h-8 text-gray-300 dark:text-gray-600" /> : <Target className="w-8 h-8 text-gray-300 dark:text-gray-600" />}
                </div>
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">
                  {mode === 'listing' ? 'Ready to Magic?' : 'Ready to Spy?'}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-xs">
                  {mode === 'listing' 
                    ? 'Upload a photo and hit generate to see your listing appear here.' 
                    : 'Upload a competitor screenshot to reveal their secrets.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <PricingSection />
      <SupportChat />
      
      <BrandSettings 
        isOpen={showBrandSettings}
        onClose={() => setShowBrandSettings(false)}
        config={brandConfig}
        onSave={setBrandConfig}
      />

      {/* Footer */}
      <div className="text-center py-8 text-sm text-gray-400">
        <p className="mb-2">© 2026 SnapList AI. All rights reserved.</p>
        <div className="flex justify-center gap-4 mb-4">
          <Link to="/terms" className="hover:text-gray-600">Terms</Link>
          <Link to="/privacy" className="hover:text-gray-600">Privacy</Link>
        </div>
        <a 
          href={zipData}
          download="snaplist-v7.zip"
          className="inline-flex items-center gap-1 text-indigo-500 hover:text-indigo-600 font-medium transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Source Code (v7)
        </a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainApp />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/bulk" element={<BulkUploader />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

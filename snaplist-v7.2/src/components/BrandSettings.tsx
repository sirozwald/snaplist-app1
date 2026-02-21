import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Store, MessageSquare, Hash, Palette, Check } from 'lucide-react';

export interface BrandConfig {
  shopName: string;
  brandVoice: string;
  defaultHashtags: string;
  themeColor: string;
}

interface BrandSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  config: BrandConfig;
  onSave: (config: BrandConfig) => void;
}

export const THEME_COLORS = [
  { name: 'Indigo', value: 'indigo', class: 'bg-indigo-500' },
  { name: 'Emerald', value: 'emerald', class: 'bg-emerald-500' },
  { name: 'Violet', value: 'violet', class: 'bg-violet-500' },
  { name: 'Rose', value: 'rose', class: 'bg-rose-500' },
  { name: 'Amber', value: 'amber', class: 'bg-amber-500' },
  { name: 'Slate', value: 'slate', class: 'bg-slate-500' },
];

export function BrandSettings({ isOpen, onClose, config, onSave }: BrandSettingsProps) {
  const [localConfig, setLocalConfig] = React.useState(config);

  React.useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  const handleSave = () => {
    onSave(localConfig);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 m-auto w-full max-w-lg h-fit bg-white rounded-3xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                <Palette className="w-5 h-5 text-gray-500" />
                Brand Settings
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Shop Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Store className="w-4 h-4" />
                  Shop Name
                </label>
                <input
                  type="text"
                  value={localConfig.shopName}
                  onChange={(e) => setLocalConfig({ ...localConfig, shopName: e.target.value })}
                  placeholder="e.g. Vintage Finds Co."
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                />
              </div>

              {/* Brand Voice */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Brand Voice
                </label>
                <select
                  value={localConfig.brandVoice}
                  onChange={(e) => setLocalConfig({ ...localConfig, brandVoice: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
                >
                  <option value="Professional">Professional & Clean</option>
                  <option value="Friendly">Friendly & Approachable</option>
                  <option value="Luxury">Luxury & Sophisticated</option>
                  <option value="Minimalist">Minimalist & Modern</option>
                  <option value="Excited">Excited & Energetic</option>
                  <option value="Vintage">Vintage & Nostalgic</option>
                </select>
              </div>

              {/* Default Hashtags */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Hash className="w-4 h-4" />
                  Default Hashtags
                </label>
                <input
                  type="text"
                  value={localConfig.defaultHashtags}
                  onChange={(e) => setLocalConfig({ ...localConfig, defaultHashtags: e.target.value })}
                  placeholder="#myshop #vintage #style"
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                />
                <p className="text-xs text-gray-500">These will be added to your social media posts automatically.</p>
              </div>

              {/* App Theme */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-700">App Theme Color</label>
                <div className="flex gap-3">
                  {THEME_COLORS.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setLocalConfig({ ...localConfig, themeColor: color.value })}
                      className={`w-10 h-10 rounded-full ${color.class} flex items-center justify-center transition-transform hover:scale-110 ${
                        localConfig.themeColor === color.value ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''
                      }`}
                      title={color.name}
                    >
                      {localConfig.themeColor === color.value && (
                        <Check className="w-5 h-5 text-white" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

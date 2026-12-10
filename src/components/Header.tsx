import React from 'react';
import { Language, AdsterraAdsConfig } from '../types';
import { t } from '../data/translations';
import { Search } from 'lucide-react';
import { AdBanner } from './ads/AdBanner';

interface HeaderProps {
  lang: Language;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  ads: AdsterraAdsConfig;
  onHomeClick: () => void;
  onOpenAdvertise?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  searchQuery,
  onSearchChange,
  ads,
  onHomeClick,
  onOpenAdvertise
}) => {
  const bannerAd = ads?.banner_728;

  return (
    <header id="main-site-header" className="bg-[#fffdf8] dark:bg-slate-900 border-b border-[#eae2d3] dark:border-slate-800 py-3 sm:py-4 shadow-xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Logo & Tagline */}
          <div className="w-full lg:w-auto flex items-center justify-between">
            <div
              id="brand-logo-container"
              onClick={onHomeClick}
              className="cursor-pointer flex items-center gap-3 select-none text-left"
            >
              <img
                src="/assets/logo-main-light.png"
                alt="এলাকালেন্স | ElakaLens"
                className="h-14 sm:h-16 w-auto max-w-[280px] sm:max-w-[340px] object-contain hover:opacity-95 transition dark:hidden"
              />
              <img
                src="/assets/logo-main.png"
                alt="এলাকালেন্স | ElakaLens"
                className="hidden dark:block h-14 sm:h-16 w-auto max-w-[280px] sm:max-w-[340px] object-contain hover:opacity-95 transition"
              />
            </div>
          </div>

          {/* Search Box */}
          <div className="w-full lg:max-w-md flex items-center gap-2">
            <div className="relative flex-1">
              <input
                id="header-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t('header.search_placeholder', lang)}
                className="w-full bg-[#f3ede1] dark:bg-slate-800 hover:bg-[#f6efe3] dark:hover:bg-slate-750 focus:bg-[#fffdf8] dark:focus:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-400 text-sm rounded-full pl-10 pr-10 py-2.5 border border-[#ddd2bd] dark:border-slate-700 focus:border-sky-500 dark:focus:border-sky-400 focus:ring-2 focus:ring-sky-200 dark:focus:ring-sky-900/50 outline-none transition"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              {searchQuery && (
                <button
                  id="clear-search-btn"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-full w-5 h-5 flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Top Banner Ad Slot 728x90 */}
          <div id="top-banner-ad-slot" className="hidden xl:block w-[430px] 2xl:w-[490px]">
            <AdBanner
              slot={bannerAd}
              googleConfig={ads?.google_adsense}
              placementName={lang === 'bn' ? 'হেডার টপ ব্যানার (728x90)' : 'Header Top Banner (728x90)'}
              size="leaderboard"
              lang={lang}
              onOpenAdvertise={onOpenAdvertise}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

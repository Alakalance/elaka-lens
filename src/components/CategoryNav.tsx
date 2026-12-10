import React, { useRef } from 'react';
import { Language } from '../types';
import { t } from '../data/translations';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

interface CategoryNavProps {
  lang: Language;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
}

export const CATEGORIES_LIST = [
  { id: 'all', key: 'categories.all' },
  { id: 'জাতীয়', key: 'categories.national' },
  { id: 'রাজনীতি', key: 'categories.politics' },
  { id: 'স্থানীয় সংবাদ', key: 'categories.local_news' },
  { id: 'আন্তর্জাতিক', key: 'categories.international' },
  { id: 'অর্থনীতি', key: 'categories.economy' },
  { id: 'প্রযুক্তি', key: 'categories.tech' },
  { id: 'বিনোদন', key: 'categories.entertainment' },
  { id: 'খেলাধুলা', key: 'categories.sports' },
  { id: 'সরকারি নোটিশ', key: 'categories.govt_notice' },
  { id: 'চাকরি', key: 'categories.jobs' },
  { id: 'শিক্ষা', key: 'categories.education' },
  { id: 'ডাক্তার/হাসপাতাল', key: 'categories.doctors' },
  { id: 'ব্যবসা প্রতিষ্ঠান', key: 'categories.business' },
  { id: 'বাজার দর', key: 'categories.market' },
  { id: 'জরুরি নাম্বার', key: 'categories.emergency' },
  { id: 'রক্তদাতা', key: 'categories.blood' },
  { id: 'বাস/লঞ্চ/ট্রেন সময়সূচি', key: 'categories.transport' },
  { id: 'হারানো-পাওয়া', key: 'categories.lost_found' },
  { id: 'ইউনিয়ন/পৌরসভা আপডেট', key: 'categories.union_update' },
  { id: 'ভাড়া বাসা/জমি/সার্ভিস', key: 'categories.rent_service' },
  { id: 'পেইড প্রমোশন', key: 'categories.sponsored' }
];

export const CategoryNav: React.FC<CategoryNavProps> = ({
  lang,
  selectedCategory,
  onSelectCategory
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -250 : 250;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <nav
      id="category-navigation-bar"
      className="sticky top-0 z-30 bg-slate-900 text-white shadow-md border-b border-slate-800 select-none"
    >
      <div className="max-w-7xl mx-auto px-2 sm:px-4 flex items-center">
        {/* Scroll Left Button */}
        <button
          onClick={() => handleScroll('left')}
          aria-label="Scroll Categories Left"
          className="hidden md:flex items-center justify-center p-2 text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Categories Horizontal List */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none no-scrollbar scroll-smooth w-full"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CATEGORIES_LIST.map((item) => {
            const isSelected = selectedCategory === item.id;
            return (
              <button
                key={item.id}
                id={`cat-nav-${item.id}`}
                onClick={() => onSelectCategory(item.id)}
                className={`whitespace-nowrap px-3.5 py-2 text-sm font-semibold rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {item.id === 'all' && <Home className="w-3.5 h-3.5" />}
                {t(item.key, lang)}
              </button>
            );
          })}
        </div>

        {/* Scroll Right Button */}
        <button
          onClick={() => handleScroll('right')}
          aria-label="Scroll Categories Right"
          className="hidden md:flex items-center justify-center p-2 text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
};

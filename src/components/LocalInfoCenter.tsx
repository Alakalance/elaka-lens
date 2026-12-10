import React, { useState } from 'react';
import { LocalInfoItem, Language, LocalInfoCategory } from '../types';
import { t, translateCategory, formatBilingualLocation } from '../data/translations';
import {
  FileText,
  Briefcase,
  GraduationCap,
  Stethoscope,
  ShoppingCart,
  CloudSun,
  Search,
  PhoneCall,
  Droplet,
  Bus,
  Home,
  Building,
  CheckCircle,
  ExternalLink,
  MapPin,
  Clock,
  ChevronRight
} from 'lucide-react';

interface LocalInfoCenterProps {
  items: LocalInfoItem[];
  lang: Language;
  onItemClick: (item: LocalInfoItem) => void;
}

export const LocalInfoCenter: React.FC<LocalInfoCenterProps> = ({
  items,
  lang,
  onItemClick
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const tabs: { id: string; label_bn: string; label_en: string; icon: React.ReactNode }[] = [
    { id: 'all', label_bn: 'সকল দরকারি তথ্য', label_en: 'All Local Info', icon: <Building className="w-4 h-4" /> },
    { id: 'notice', label_bn: 'সরকারি নোটিশ', label_en: 'Govt Notices', icon: <FileText className="w-4 h-4 text-amber-500" /> },
    { id: 'doctor', label_bn: 'ডাক্তার ও হাসপাতাল', label_en: 'Doctors', icon: <Stethoscope className="w-4 h-4 text-emerald-500" /> },
    { id: 'market', label_bn: 'দৈনিক বাজার দর', label_en: 'Market Price', icon: <ShoppingCart className="w-4 h-4 text-indigo-500" /> },
    { id: 'emergency', label_bn: 'জরুরি নাম্বার', label_en: 'Emergency', icon: <PhoneCall className="w-4 h-4 text-red-500" /> },
    { id: 'blood', label_bn: 'রক্তদাতা তালিকা', label_en: 'Blood Donors', icon: <Droplet className="w-4 h-4 text-rose-500" /> },
    { id: 'job', label_bn: 'চাকরি ও শিক্ষা', label_en: 'Jobs & Admissions', icon: <Briefcase className="w-4 h-4 text-blue-500" /> },
    { id: 'transport', label_bn: 'বাস/ট্রেন সময়সূচি', label_en: 'Transit Schedule', icon: <Bus className="w-4 h-4 text-teal-500" /> },
    { id: 'lost_found', label_bn: 'হারানো-পাওয়া', label_en: 'Lost & Found', icon: <Search className="w-4 h-4 text-orange-500" /> }
  ];

  const filteredItems = (items || []).filter((item) => {
    if (item.status !== 'published') return false;
    if (activeTab === 'all') return true;
    if (activeTab === 'job') return item.category === 'job' || item.category === 'education';
    return item.category === activeTab;
  });

  const getCategoryBadge = (cat: LocalInfoCategory) => {
    const label = translateCategory(cat, lang);
    switch (cat) {
      case 'notice':
        return <span className="bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[11px] font-bold px-2 py-0.5 rounded">{label}</span>;
      case 'doctor':
        return <span className="bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold px-2 py-0.5 rounded">{label}</span>;
      case 'market':
        return <span className="bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 text-[11px] font-bold px-2 py-0.5 rounded">{label}</span>;
      case 'emergency':
        return <span className="bg-red-100 dark:bg-red-950/70 text-red-800 dark:text-red-300 text-[11px] font-bold px-2 py-0.5 rounded">{label}</span>;
      case 'blood':
        return <span className="bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-[11px] font-bold px-2 py-0.5 rounded">{label}</span>;
      case 'transport':
        return <span className="bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 text-[11px] font-bold px-2 py-0.5 rounded">{label}</span>;
      case 'job':
        return <span className="bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 text-[11px] font-bold px-2 py-0.5 rounded">{label}</span>;
      case 'lost_found':
        return <span className="bg-orange-100 dark:bg-orange-950/70 text-orange-800 dark:text-orange-300 text-[11px] font-bold px-2 py-0.5 rounded">{label}</span>;
      default:
        return <span className="bg-[#f3ede1] dark:bg-slate-800 text-slate-800 dark:text-slate-300 text-[11px] font-bold px-2 py-0.5 rounded">{label}</span>;
    }
  };

  return (
    <section id="local-info-center-section" className="my-8 p-5 sm:p-7 bg-slate-100/75 dark:bg-slate-900/50 rounded-2xl border border-[#eae2d3] dark:border-slate-800 shadow-xs transition-colors">
      <div>
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-6 bg-emerald-600 rounded-xs"></span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                {t('sections.local_info_hub', lang)}
              </h2>
              <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                {lang === 'bn' ? 'দরকারি সেবা' : 'Essentials'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              {t('sections.local_info_desc', lang)}
            </p>
          </div>

          <span className="text-xs text-slate-500 dark:text-slate-300 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-md border border-[#eae2d3] dark:border-slate-700 shadow-xs">
            {lang === 'bn' ? '✓ ১০০% ভেরিফাইড নাগরিক সেবা' : '✓ 100% Verified Community Data'}
          </span>
        </div>

        {/* Tab Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-xs border ${
                  isActive
                    ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900 dark:border-sky-600 ring-2 ring-sky-400/50'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-[#eae2d3] dark:border-slate-700 hover:bg-[#f6efe3] dark:hover:bg-slate-700/80 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.icon}
                <span>{lang === 'bn' ? tab.label_bn : tab.label_en}</span>
              </button>
            );
          })}
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const title = lang === 'bn' ? item.title_bn : (item.title_en || item.title_bn);
            const details = lang === 'bn' ? item.details_bn : (item.details_en || item.details_bn);

            return (
              <div
                key={item.id}
                id={`info-card-${item.id}`}
                onClick={() => onItemClick(item)}
                className="group cursor-pointer bg-[#fffdf8] dark:bg-slate-900 rounded-2xl border border-[#eae2d3] dark:border-slate-800 hover:border-sky-400 dark:hover:border-sky-500 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    {getCategoryBadge(item.category)}
                    {item.is_verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                        <CheckCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        {t('local_info_detail.verified', lang)}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition leading-snug mb-2 line-clamp-2">
                    {title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                    {details}
                  </p>

                  {/* Highlights / Meta pills depending on category */}
                  {item.category === 'market' && item.extra_data?.items && (
                    <div className="bg-[#f6efe3] dark:bg-slate-800/80 p-2.5 rounded-lg border border-[#eae2d3] dark:border-slate-700 mb-3 space-y-1 text-xs">
                      {item.extra_data.items.slice(0, 3).map((comm: any, idx: number) => (
                        <div key={idx} className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                          <span>{lang === 'bn' ? comm.name_bn : comm.name_en}</span>
                          <span className="font-bold text-slate-900 dark:text-slate-100">{comm.price}</span>
                        </div>
                      ))}
                      {item.extra_data.items.length > 3 && (
                        <div className="text-[10px] text-sky-600 dark:text-sky-400 text-right font-medium">
                          +{item.extra_data.items.length - 3} {lang === 'bn' ? 'টি আরো পণ্য...' : 'more items...'}
                        </div>
                      )}
                    </div>
                  )}

                  {item.category === 'doctor' && item.extra_data && (
                    <div className="bg-emerald-50/70 dark:bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-100 dark:border-emerald-850 mb-3 text-xs text-emerald-950 dark:text-emerald-200">
                      <div className="font-semibold">🩺 {item.extra_data.specialty}</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                        {lang === 'bn' ? 'ফি:' : 'Fee:'} <span className="font-bold text-slate-900 dark:text-slate-100">{item.extra_data.fee}</span>
                      </div>
                    </div>
                  )}

                  {item.category === 'job' && item.extra_data && (
                    <div className="bg-blue-50/70 dark:bg-blue-950/40 p-2.5 rounded-lg border border-blue-100 dark:border-blue-850 mb-3 text-xs text-blue-950 dark:text-blue-200 flex justify-between">
                      <span>{lang === 'bn' ? 'পদসংখ্যা:' : 'Vacancies:'} <strong>{item.extra_data.vacancies} {lang === 'bn' ? 'জন' : ''}</strong></span>
                      <span className="text-red-600 dark:text-red-400 font-semibold">{lang === 'bn' ? 'শেষ তারিখ:' : 'Deadline:'} {item.extra_data.deadline}</span>
                    </div>
                  )}

                  {item.category === 'emergency' && item.extra_data?.contacts && (
                    <div className="bg-red-50/70 dark:bg-red-950/40 p-2.5 rounded-lg border border-red-100 dark:border-red-850 mb-3 text-xs text-red-950 dark:text-red-200">
                      <div className="font-bold text-red-700 dark:text-red-400 flex items-center gap-1">
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'জরুরি টোল-ফ্রি: ৯৯৯' : 'Emergency Toll-Free: 999'}</span>
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                        {lang === 'bn' ? 'পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স সার্বক্ষণিক সেবা' : 'Police, Fire Service & 24/7 Ambulance'}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer of Card */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400 truncate max-w-[180px]">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">
                      {formatBilingualLocation(item.location, lang)}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400 group-hover:text-sky-700 dark:group-hover:text-sky-300">
                    <span>{lang === 'bn' ? 'বিস্তারিত দেখুন' : 'View Details'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12 bg-[#fffdf8] dark:bg-slate-900 rounded-2xl border border-[#eae2d3] dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              {lang === 'bn'
                ? 'এই ক্যাটাগরিতে বর্তমানে কোনো তথ্য পাওয়া যায়নি।'
                : 'No information items found in this category.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

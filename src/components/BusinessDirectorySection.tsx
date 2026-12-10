import React from 'react';
import { BusinessListing, Language } from '../types';
import { t, formatBilingualLocation } from '../data/translations';
import { Store, Phone, MapPin, ExternalLink, Sparkles, Award } from 'lucide-react';

interface BusinessDirectorySectionProps {
  businesses: BusinessListing[];
  lang: Language;
  onOpenPage: (page: string) => void;
}

export const BusinessDirectorySection: React.FC<BusinessDirectorySectionProps> = ({
  businesses,
  lang,
  onOpenPage
}) => {
  return (
    <section id="business-directory-homepage-section" className="my-8 p-5 sm:p-7 bg-[#fffdf8] dark:bg-slate-900/60 rounded-2xl border border-[#eae2d3] dark:border-slate-800 shadow-xs transition-colors">
      <div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-6 bg-amber-500 rounded-xs"></span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <span>{t('sections.business_directory', lang)}</span>
                <span className="bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 text-[11px] font-bold px-2 py-0.5 rounded-full border border-amber-300/40">
                  {lang === 'bn' ? 'স্থানীয় বাণিজ্য' : 'Local Trade'}
                </span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              {lang === 'bn'
                ? 'আপনার এলাকার নির্ভরযোগ্য দোকান, প্রতিষ্ঠান ও জরুরি সেবা প্রদানকারী প্রতিষ্ঠানসমূহ'
                : 'Verified local shops, institutions, healthcare centers and commercial establishments'}
            </p>
          </div>

          <button
            onClick={() => onOpenPage('advertise')}
            className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3.5 py-1.5 rounded-lg text-xs shadow-xs transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? '+ আপনার ব্যবসা যোগ করুন' : '+ Add Your Business'}</span>
          </button>
        </div>

        {/* Business Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(businesses || []).map((biz) => {
            const name = lang === 'bn' ? biz.name_bn : (biz.name_en || biz.name_bn);
            const desc = lang === 'bn' ? biz.description_bn : (biz.description_en || biz.description_bn);
            const category = lang === 'bn' ? biz.category_bn : (biz.category_en || biz.category_bn);
            const address = lang === 'bn' ? biz.address_bn : (biz.address_en || biz.address_bn);

            return (
              <div
                key={biz.id}
                id={`biz-card-${biz.id}`}
                className="bg-[#f6efe3] dark:bg-slate-800/60 hover:bg-[#fffdf8] dark:hover:bg-slate-800 rounded-xl border border-[#eae2d3] dark:border-slate-700/80 hover:border-amber-400 dark:hover:border-amber-500 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  {/* Top package tag & Image */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-sky-800 dark:text-sky-300 bg-sky-100 dark:bg-sky-950/70 px-2.5 py-0.5 rounded">
                      {category}
                    </span>
                    {biz.package_type === 'sponsored' && (
                      <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        {lang === 'bn' ? 'স্পন্সরড' : 'SPONSORED'}
                      </span>
                    )}
                    {biz.package_type === 'featured' && (
                      <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        {lang === 'bn' ? 'ফিচার্ড' : 'FEATURED'}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-3 mb-3">
                    <img
                      src={biz.image_url}
                      alt={name}
                      className="w-16 h-16 rounded-lg object-cover border border-[#eae2d3] dark:border-slate-700 shrink-0"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&auto=format&fit=crop&q=80';
                      }}
                    />
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                        {name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mt-1">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">{formatBilingualLocation(biz.location, lang)}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm line-clamp-2 mb-4 leading-relaxed">
                    {desc}
                  </p>

                  <div className="bg-[#fffdf8] dark:bg-slate-900/80 p-2.5 rounded-lg border border-[#eae2d3] dark:border-slate-700 text-xs space-y-1 mb-3">
                    <div className="flex items-start gap-1.5 text-slate-700 dark:text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{address}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-[#eae2d3] dark:border-slate-700 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${biz.phone}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-3 rounded-lg text-xs transition"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{biz.phone}</span>
                  </a>

                  {biz.map_url && (
                    <a
                      href={biz.map_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-semibold py-2 px-3 rounded-lg text-xs transition"
                      title={t('local_info_detail.view_map', lang)}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <ExternalLink className="w-3 h-3 ml-0.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

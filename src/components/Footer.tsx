import React from 'react';
import { Language, SiteSettings } from '../types';
import { t } from '../data/translations';
import { Phone, Mail, MapPin, Heart, ShieldCheck, ArrowUp } from 'lucide-react';

interface FooterProps {
  lang: Language;
  onOpenPage: (pageId: string) => void;
  onSelectCategory: (cat: string) => void;
  settings: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onOpenPage,
  onSelectCategory,
  settings
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-site-footer" className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      {/* Top Footer with Brand Info & Quick Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1 & 2: Brand & About */}
          <div className="lg:col-span-2 space-y-4">
            <img
              src="/assets/logo-main.png"
              alt="এলাকালেন্স | ElakaLens"
              className="h-14 sm:h-16 w-auto object-contain"
            />
            <p className="text-slate-300 font-medium text-sm leading-relaxed">
              {lang === 'bn' ? settings.tagline_bn : settings.tagline_en}
            </p>
            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              {lang === 'bn'
                ? 'এলাকালেন্স বাংলাদেশের স্থানীয় জনপদ, জেলা, উপজেলা ও ইউনিয়ন পর্যায়ের মানুষের প্রাত্যহিক তথ্য, নাগরিক অধিকার এবং সত্য খবরের উন্মুক্ত ডিজিটাল পোর্টাল।'
                : 'ElakaLens is a modern bilingual portal for grassroots Bangladesh, providing reliable local news, verified public services, market prices and civic notices.'}
            </p>

            <div className="space-y-1.5 pt-2 text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{lang === 'bn' ? 'হটলাইন:' : 'Hotline:'} {settings.contact_phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{settings.contact_email}</span>
              </div>
            </div>
          </div>

          {/* Col 3: Local News & Categories */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              {lang === 'bn' ? 'সংবাদ বিভাগ' : 'News Sections'}
            </h4>
            <ul className="space-y-2">
              {[
                { bn: 'স্থানীয় সংবাদ', en: 'Local News' },
                { bn: 'জাতীয়', en: 'National' },
                { bn: 'আন্তর্জাতিক', en: 'International' },
                { bn: 'রাজনীতি', en: 'Politics' },
                { bn: 'খেলাধুলা', en: 'Sports' },
                { bn: 'শিক্ষা', en: 'Education' },
                { bn: 'চাকরি', en: 'Jobs' },
                { bn: 'সরকারি নোটিশ', en: 'Govt Notices' },
                { bn: 'প্রযুক্তি', en: 'Technology' }
              ].map((cat) => (
                <li key={cat.bn}>
                  <button
                    onClick={() => onSelectCategory(cat.bn)}
                    className="hover:text-sky-400 transition cursor-pointer text-left"
                  >
                    {lang === 'bn' ? cat.bn : cat.en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Local Information Hub */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              {lang === 'bn' ? 'দরকারি সেবা ও তথ্য' : 'Civic Services'}
            </h4>
            <ul className="space-y-2">
              {[
                { bn: 'সরকারি নোটিশ', en: 'Govt Notices' },
                { bn: 'চাকরি', en: 'Jobs' },
                { bn: 'ডাক্তার/হাসপাতাল', en: 'Doctors & Hospitals' },
                { bn: 'বাজার দর', en: 'Market Prices' },
                { bn: 'জরুরি নাম্বার', en: 'Emergency Hotlines' },
                { bn: 'রক্তদাতা', en: 'Blood Donors' },
                { bn: 'বাস/লঞ্চ/ট্রেন সময়সূচি', en: 'Transit Schedules' },
                { bn: 'ব্যবসা প্রতিষ্ঠান', en: 'Business Directory' }
              ].map((cat) => (
                <li key={cat.bn}>
                  <button
                    onClick={() => onSelectCategory(cat.bn)}
                    className="hover:text-emerald-400 transition cursor-pointer text-left"
                  >
                    {lang === 'bn' ? cat.bn : cat.en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Legal & Information Pages */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              {lang === 'bn' ? 'নীতিমালা ও তথ্য' : 'Pages & Policies'}
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onOpenPage('about')} className="hover:text-white transition cursor-pointer">
                  {t('footer.pages.about', lang)}
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPage('contact')} className="hover:text-white transition cursor-pointer">
                  {t('footer.pages.contact', lang)}
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPage('advertise')} className="hover:text-amber-400 font-semibold transition cursor-pointer">
                  {t('footer.pages.advertise', lang)}
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPage('privacy')} className="hover:text-white transition cursor-pointer">
                  {t('footer.pages.privacy', lang)}
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPage('terms')} className="hover:text-white transition cursor-pointer">
                  {t('footer.pages.terms', lang)}
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPage('disclaimer')} className="hover:text-white transition cursor-pointer">
                  {t('footer.pages.disclaimer', lang)}
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPage('editorial')} className="hover:text-white transition cursor-pointer">
                  {t('footer.pages.editorial', lang)}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-slate-900 bg-slate-950 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>
              © {new Date().getFullYear()} {settings.site_name_bn} ({settings.site_name_en}). {t('footer.rights_reserved', lang)}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-400">
              {lang === 'bn' ? 'ভার্সন ২.১ (Netlify ও স্ট্যাটিক রেডী)' : 'Version 2.1 (Netlify & Static Ready)'}
            </span>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
              title={lang === 'bn' ? 'শীর্ষে যান' : 'Back to Top'}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

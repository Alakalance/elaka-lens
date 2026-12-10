import React, { useState, useEffect, useMemo } from 'react';
import {
  CommunityRequestCategory,
  CommunityRequestItem,
  Language,
  LocationHierarchy
} from '../types';
import { formatBilingualLocation } from '../data/translations';
import {
  BANGLADESH_DIVISIONS,
  BANGLADESH_STANDARD_WARDS_BN,
  getUpazilaSubAreas
} from '../data/bangladeshAreas';
import {
  Droplet,
  Search,
  Home,
  Map as MapIcon,
  Wrench,
  Megaphone,
  Plus,
  X,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  User,
  Sparkles,
  Check
} from 'lucide-react';

export interface CommunityCategoryMeta {
  id: CommunityRequestCategory;
  label_bn: string;
  label_en: string;
  desc_bn: string;
  desc_en: string;
  badgeCls: string;
  accentBg: string;
  titlePlaceholderBn: string;
  titlePlaceholderEn: string;
  detailsPlaceholderBn: string;
  detailsPlaceholderEn: string;
}

export const COMMUNITY_REQUEST_CATEGORIES: CommunityCategoryMeta[] = [
  {
    id: 'blood',
    label_bn: 'রক্তদাতা',
    label_en: 'Blood Donor',
    desc_bn: 'জরুরি রক্তদাতা আবেদন বা স্বেচ্ছাসেবী ডোনার নিবন্ধন',
    desc_en: 'Blood donor registration or urgent blood request',
    badgeCls: 'bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border border-rose-300/60 dark:border-rose-700/50',
    accentBg: 'from-rose-600 to-red-600',
    titlePlaceholderBn: 'যেমন: সাভার এলাকায় O+ রক্তদাতা / জরুরি A+ রক্ত প্রয়োজন',
    titlePlaceholderEn: 'e.g. O+ Blood Donor available in Savar / Urgent A+ needed',
    detailsPlaceholderBn: 'রোগীর অবস্থা, হাসপাতালের নাম অথবা রক্তদানের সময়সূচি লিখুন...',
    detailsPlaceholderEn: 'Enter hospital name, availability or donor details...'
  },
  {
    id: 'lost_found',
    label_bn: 'হারানো-পাওয়া',
    label_en: 'Lost & Found',
    desc_bn: 'হারানো কাগজপত্র, মোবাইল, ব্যক্তি বা পাওয়া জিনিসের বিজ্ঞপ্তি',
    desc_en: 'Lost ID cards, documents, items or found notices',
    badgeCls: 'bg-orange-100 dark:bg-orange-950/80 text-orange-800 dark:text-orange-300 border border-orange-300/60 dark:border-orange-700/50',
    accentBg: 'from-orange-500 to-amber-600',
    titlePlaceholderBn: 'যেমন: জাতীয় পরিচয়পত্র ও মানিব্যাগ পাওয়া গেছে / হারানো বিজ্ঞপ্তি',
    titlePlaceholderEn: 'e.g. Lost NID card / Found wallet near Bus Stand',
    detailsPlaceholderBn: 'কবে, কোথায় হারিয়েছে বা পাওয়া গেছে এবং শনাক্তকরণের তথ্য লিখুন...',
    detailsPlaceholderEn: 'Describe when, where and how to identify or claim...'
  },
  {
    id: 'house_rent',
    label_bn: 'বাসা ভাড়া',
    label_en: 'House Rent',
    desc_bn: 'ফ্যামিলি বাসা, ব্যাচেলর সিট, সাবলেট বা দোকান ভাড়ার বিজ্ঞপ্তি',
    desc_en: 'Family flat, bachelor seat, sublet or shop rental',
    badgeCls: 'bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 border border-sky-300/60 dark:border-sky-700/50',
    accentBg: 'from-sky-600 to-blue-600',
    titlePlaceholderBn: 'যেমন: মিরপুর ১০-এ ২ বেডরুমের ফ্যামিলি ফ্ল্যাট ভাড়া হবে',
    titlePlaceholderEn: 'e.g. 2-Bedroom Family Flat for Rent in Mirpur',
    detailsPlaceholderBn: 'তলা, রুম সংখ্যা, গ্যাস/পানি/লিফট সুবিধা ও শর্তাবলি লিখুন...',
    detailsPlaceholderEn: 'Describe floor, rooms, utilities and rental terms...'
  },
  {
    id: 'land',
    label_bn: 'জমি',
    label_en: 'Land / Plot',
    desc_bn: 'বসতবাড়ি বা বাণিজ্যিক জমি, প্লট ক্রয়-বিক্রয়ের তথ্য',
    desc_en: 'Residential or commercial land & plot buy/sell listing',
    badgeCls: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300/60 dark:border-emerald-700/50',
    accentBg: 'from-emerald-600 to-teal-600',
    titlePlaceholderBn: 'যেমন: ৫ শতাংশ নিষ্কণ্টক বসতভিটা জমি বিক্রয় হবে',
    titlePlaceholderEn: 'e.g. 5 Decimal Residential Plot for Sale',
    detailsPlaceholderBn: 'জমির পরিমাণ, রাস্তার প্রশস্ততা, কাগজপত্র ও অবস্থান লিখুন...',
    detailsPlaceholderEn: 'Specify land area, road access, documents and location...'
  },
  {
    id: 'service',
    label_bn: 'সার্ভিস',
    label_en: 'Local Service',
    desc_bn: 'ইলেকট্রিশিয়ান, এসি/ফ্রিজ মেরামত, টিউশনি, আইটি বা হোম সার্ভিস',
    desc_en: 'Electrician, AC repair, tuition, plumbing & home services',
    badgeCls: 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-300 border border-indigo-300/60 dark:border-indigo-700/50',
    accentBg: 'from-indigo-600 to-violet-600',
    titlePlaceholderBn: 'যেমন: অভিজ্ঞ এসি ও ফ্রিজ টেকনিশিয়ান হোম সার্ভিস',
    titlePlaceholderEn: 'e.g. Certified AC & Refrigerator Home Repair Service',
    detailsPlaceholderBn: 'সেবার ধরন, অভিজ্ঞতা, সার্ভিস চার্জ ও কর্মএলাকা লিখুন...',
    detailsPlaceholderEn: 'Describe service details, experience, rates & coverage area...'
  },
  {
    id: 'paid_promotion',
    label_bn: 'পেইড প্রমোশন',
    label_en: 'Paid Promotion',
    desc_bn: 'ব্যবসা, শোরুম, কোচিং বা পণ্যের পেইড প্রমোশন ও স্পন্সর পোস্ট',
    desc_en: 'Sponsored post, shop launch or business paid promotion',
    badgeCls: 'bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-purple-300 border border-purple-300/60 dark:border-purple-700/50',
    accentBg: 'from-purple-600 to-fuchsia-600',
    titlePlaceholderBn: 'যেমন: নতুন ফ্যাশন হাউজ গ্র্যান্ড ওপেনিং বিশেষ ছাড়',
    titlePlaceholderEn: 'e.g. Grand Opening Discount at City Fashion House',
    detailsPlaceholderBn: 'প্রমোশনের বিবরণ, অফার, সময়সীমা ও ওয়েবসাইট/পেজ লিংক লিখুন...',
    detailsPlaceholderEn: 'Describe your promotion campaign, offer details and links...'
  }
];

export function getCommunityCategoryMeta(cat: CommunityRequestCategory): CommunityCategoryMeta {
  return (
    COMMUNITY_REQUEST_CATEGORIES.find((c) => c.id === cat) ||
    COMMUNITY_REQUEST_CATEGORIES[0]
  );
}

export function renderCommunityCategoryIcon(cat: CommunityRequestCategory, className = 'w-4 h-4') {
  switch (cat) {
    case 'blood':
      return <Droplet className={className} />;
    case 'lost_found':
      return <Search className={className} />;
    case 'house_rent':
      return <Home className={className} />;
    case 'land':
      return <MapIcon className={className} />;
    case 'service':
      return <Wrench className={className} />;
    case 'paid_promotion':
      return <Megaphone className={className} />;
  }
}

/* ==================== PUBLIC SECTION ON WEBSITE ==================== */
interface CommunityRequestSectionProps {
  items: CommunityRequestItem[];
  lang: Language;
  activeCategoryFilter?: CommunityRequestCategory | 'all';
  onOpenRequestModal: (defaultCategory?: CommunityRequestCategory) => void;
}

export const CommunityRequestSection: React.FC<CommunityRequestSectionProps> = ({
  items,
  lang,
  activeCategoryFilter,
  onOpenRequestModal
}) => {
  const [selectedTab, setSelectedTab] = useState<'all' | CommunityRequestCategory>(
    activeCategoryFilter || 'all'
  );

  useEffect(() => {
    if (activeCategoryFilter) {
      setSelectedTab(activeCategoryFilter);
    }
  }, [activeCategoryFilter]);

  const approvedItems = useMemo(
    () => (items || []).filter((item) => item.status === 'approved'),
    [items]
  );

  const visibleItems = useMemo(() => {
    if (selectedTab === 'all') return approvedItems;
    return approvedItems.filter((item) => item.category === selectedTab);
  }, [approvedItems, selectedTab]);

  return (
    <section
      id="community-request-portal-section"
      className="my-8 p-5 sm:p-7 bg-[#fffdf8] dark:bg-slate-900/60 rounded-2xl border border-[#eae2d3] dark:border-slate-800 shadow-xs transition-colors"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-2.5 h-6 bg-sky-600 rounded-xs"></span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {lang === 'bn'
                ? 'কমিউনিটি সেবা ও রিকোয়েস্ট পোর্টাল'
                : 'Community Services & Request Portal'}
            </h2>
            <span className="bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-sky-300/50 dark:border-sky-700/50">
              {lang === 'bn' ? 'পাবলিক পোস্ট ও আবেদন' : 'Public Submissions'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            {lang === 'bn'
              ? 'রক্তদাতা, হারানো-পাওয়া, বাসা ভাড়া, জমি, সার্ভিস ও পেইড প্রমোশনের জন্য সরাসরি রিকোয়েস্ট পাঠান — অ্যাডমিন যাচাই করে প্রকাশ করবেন।'
              : 'Submit requests for Blood Donors, Lost & Found, House Rent, Land, Local Services & Paid Promotions for admin review and publishing.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenRequestModal(selectedTab === 'all' ? 'blood' : selectedTab)}
          className="inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-sm transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'bn' ? 'নতুন রিকোয়েস্ট পাঠান' : 'Submit New Request'}</span>
        </button>
      </div>

      {/* 6 Quick Category Action Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {COMMUNITY_REQUEST_CATEGORIES.map((cat) => {
          const count = approvedItems.filter((i) => i.category === cat.id).length;
          return (
            <div
              key={cat.id}
              className="bg-[#f6efe3] dark:bg-slate-800/70 border border-[#eae2d3] dark:border-slate-700/80 rounded-xl p-3 flex flex-col justify-between gap-2.5 hover:border-sky-400 dark:hover:border-sky-500 transition"
            >
              <div
                onClick={() => setSelectedTab(cat.id)}
                className="cursor-pointer space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.accentBg} text-white flex items-center justify-center shadow-xs`}>
                    {renderCommunityCategoryIcon(cat.id, 'w-4 h-4')}
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 bg-[#fffdf8] dark:bg-slate-900 px-2 py-0.5 rounded-full border border-[#eae2d3] dark:border-slate-700">
                    {count}
                  </span>
                </div>
                <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100">
                  {lang === 'bn' ? cat.label_bn : cat.label_en}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenRequestModal(cat.id)}
                className="w-full py-1.5 px-2 rounded-lg bg-[#fffdf8] dark:bg-slate-900 hover:bg-sky-50 dark:hover:bg-sky-950/50 text-sky-700 dark:text-sky-300 border border-[#eae2d3] dark:border-slate-700 hover:border-sky-400 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition"
              >
                <Plus className="w-3 h-3" />
                <span>{lang === 'bn' ? 'রিকোয়েস্ট করুন' : 'Request'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5 scrollbar-none no-scrollbar">
        <button
          type="button"
          onClick={() => setSelectedTab('all')}
          className={`whitespace-nowrap px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition cursor-pointer border ${
            selectedTab === 'all'
              ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900 dark:border-sky-600'
              : 'bg-[#f3ede1] dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-[#eae2d3] dark:border-slate-700 hover:bg-slate-200/70 dark:hover:bg-slate-700'
          }`}
        >
          {lang === 'bn' ? `সকল (${approvedItems.length})` : `All (${approvedItems.length})`}
        </button>

        {COMMUNITY_REQUEST_CATEGORIES.map((cat) => {
          const count = approvedItems.filter((i) => i.category === cat.id).length;
          const isActive = selectedTab === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedTab(cat.id)}
              className={`whitespace-nowrap px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition flex items-center gap-1.5 cursor-pointer border ${
                isActive
                  ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900 dark:border-sky-600'
                  : 'bg-[#f3ede1] dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-[#eae2d3] dark:border-slate-700 hover:bg-slate-200/70 dark:hover:bg-slate-700'
              }`}
            >
              {renderCommunityCategoryIcon(cat.id, 'w-3.5 h-3.5')}
              <span>
                {lang === 'bn' ? cat.label_bn : cat.label_en} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Approved Listings Grid */}
      {visibleItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item) => {
            const meta = getCommunityCategoryMeta(item.category);
            return (
              <div
                key={item.id}
                className="bg-[#f6efe3] dark:bg-slate-800/60 hover:bg-[#fffdf8] dark:hover:bg-slate-800 rounded-xl border border-[#eae2d3] dark:border-slate-700/80 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded ${meta.badgeCls}`}>
                      {renderCommunityCategoryIcon(item.category, 'w-3 h-3')}
                      <span>{lang === 'bn' ? meta.label_bn : meta.label_en}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{lang === 'bn' ? 'অনুমোদিত' : 'Approved'}</span>
                    </span>
                  </div>

                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-36 object-cover rounded-lg border border-[#eae2d3] dark:border-slate-700"
                      loading="lazy"
                    />
                  )}

                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {item.title}
                  </h3>

                  {/* Category-specific highlight pill */}
                  {item.category === 'blood' && item.blood_group && (
                    <div className="inline-flex items-center gap-1.5 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 px-2.5 py-1 rounded-lg text-xs font-extrabold">
                      <Droplet className="w-3.5 h-3.5" />
                      <span>রক্তের গ্রুপ: {item.blood_group}</span>
                    </div>
                  )}
                  {item.category === 'lost_found' && item.lost_found_type && (
                    <div className="inline-flex items-center gap-1.5 bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 px-2.5 py-1 rounded-lg text-xs font-bold">
                      <span>{item.lost_found_type === 'lost' ? '⚠️ হারানো বিজ্ঞপ্তি' : '✅ পাওয়া গেছে'}</span>
                    </div>
                  )}
                  {(item.category === 'house_rent' || item.category === 'land') && item.price_or_rent && (
                    <div className="inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-lg text-xs font-bold">
                      <span>{item.category === 'house_rent' ? 'ভাড়া:' : 'মূল্য/পরিমাণ:'} {item.price_or_rent}</span>
                    </div>
                  )}
                  {item.category === 'service' && item.service_type && (
                    <div className="inline-flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 px-2.5 py-1 rounded-lg text-xs font-bold">
                      <span>সেবা: {item.service_type}</span>
                    </div>
                  )}
                  {item.category === 'paid_promotion' && item.promotion_budget && (
                    <div className="inline-flex items-center gap-1.5 bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 px-2.5 py-1 rounded-lg text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>প্রমোশন: {item.promotion_budget}</span>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {item.details}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#eae2d3] dark:border-slate-700 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2 text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                      <span className="truncate">
                        {formatBilingualLocation(item.location, lang)}
                        {item.location.address_detail ? `, ${item.location.address_detail}` : ''}
                      </span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300 font-medium truncate">
                      <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{item.applicant_name}</span>
                    </span>

                    <a
                      href={`tel:${item.phone}`}
                      className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition shrink-0"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{item.phone}</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-10 bg-slate-50 dark:bg-slate-900 rounded-xl border border-dashed border-[#ddd2bd] dark:border-slate-700 space-y-3">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            {lang === 'bn'
              ? 'এই ক্যাটাগরিতে এখনো কোনো অনুমোদিত পোস্ট নেই। আপনি প্রথম রিকোয়েস্ট পাঠাতে পারেন!'
              : 'No approved listings in this category yet. Be the first to submit a request!'}
          </p>
          <button
            type="button"
            onClick={() => onOpenRequestModal(selectedTab === 'all' ? 'blood' : selectedTab)}
            className="inline-flex items-center gap-1.5 bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-lg text-xs cursor-pointer transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'রিকোয়েস্ট পাঠান' : 'Submit Request'}</span>
          </button>
        </div>
      )}
    </section>
  );
};

/* ==================== PUBLIC SUBMISSION MODAL ==================== */
interface CommunityRequestModalProps {
  isOpen: boolean;
  initialCategory?: CommunityRequestCategory;
  lang: Language;
  onClose: () => void;
  onSubmitRequest: (
    payload: Omit<CommunityRequestItem, 'id' | 'status' | 'created_at' | 'reviewed_at'>
  ) => void;
}

export const CommunityRequestModal: React.FC<CommunityRequestModalProps> = ({
  isOpen,
  initialCategory = 'blood',
  lang,
  onClose,
  onSubmitRequest
}) => {
  const [category, setCategory] = useState<CommunityRequestCategory>(initialCategory);
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // Category-specific fields
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [lostFoundType, setLostFoundType] = useState<'lost' | 'found'>('lost');
  const [priceOrRent, setPriceOrRent] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [promotionBudget, setPromotionBudget] = useState('');

  // Location fields
  const [division, setDivision] = useState('Dhaka');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [municipality, setMunicipality] = useState('');
  const [union, setUnion] = useState('');
  const [ward, setWard] = useState('');
  const [addressDetail, setAddressDetail] = useState('');
  const [useCustomArea, setUseCustomArea] = useState(false);

  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setCategory(initialCategory || 'blood');
      setSubmittedSuccess(false);
    }
  }, [isOpen, initialCategory]);

  const selectedDivObj = useMemo(
    () => BANGLADESH_DIVISIONS.find((d) => d.name_en === division || d.name_bn === division),
    [division]
  );

  const districtList = useMemo(
    () => (selectedDivObj ? selectedDivObj.districts : BANGLADESH_DIVISIONS.flatMap((d) => d.districts)),
    [selectedDivObj]
  );

  const selectedDistObj = useMemo(
    () => districtList.find((d) => d.name_en === district || d.name_bn === district),
    [districtList, district]
  );

  const upazilaList = useMemo(() => selectedDistObj?.upazilas || [], [selectedDistObj]);

  const selectedUpazilaObj = useMemo(
    () => upazilaList.find((u) => u.name_en === upazila || u.name_bn === upazila),
    [upazilaList, upazila]
  );

  const subAreas = useMemo(
    () => getUpazilaSubAreas(selectedUpazilaObj, upazila, 'bn'),
    [selectedUpazilaObj, upazila]
  );

  if (!isOpen) return null;

  const activeMeta = getCommunityCategoryMeta(category);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !details.trim() || !applicantName.trim() || !phone.trim()) return;

    const location: LocationHierarchy & { address_detail?: string } = {
      country: 'Bangladesh',
      division: division.trim() || 'Dhaka',
      district: district.trim() || division.trim() || 'Dhaka',
      upazila: upazila.trim() || undefined,
      municipality: municipality.trim() || undefined,
      union: union.trim() || undefined,
      ward: ward.trim() || undefined,
      address_detail: addressDetail.trim() || undefined
    };

    onSubmitRequest({
      category,
      title: title.trim(),
      details: details.trim(),
      applicant_name: applicantName.trim(),
      phone: phone.trim(),
      location,
      blood_group: category === 'blood' ? bloodGroup : undefined,
      lost_found_type: category === 'lost_found' ? lostFoundType : undefined,
      price_or_rent: category === 'house_rent' || category === 'land' ? priceOrRent.trim() || undefined : undefined,
      service_type: category === 'service' ? serviceType.trim() || undefined : undefined,
      promotion_budget: category === 'paid_promotion' ? promotionBudget.trim() || undefined : undefined,
      image_url: imageUrl.trim() || undefined
    });

    setSubmittedSuccess(true);
    setTitle('');
    setDetails('');
    setPriceOrRent('');
    setServiceType('');
    setPromotionBudget('');
    setImageUrl('');
    setAddressDetail('');
  };

  return (
    <div
      id="community-request-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex justify-center p-3 sm:p-6"
    >
      <div className="relative w-full max-w-3xl bg-[#fffdf8] dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden my-auto border border-[#eae2d3] dark:border-slate-800">
        {/* Modal Header */}
        <div className="sticky top-0 z-20 bg-slate-900 dark:bg-slate-950 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
            <div>
              <h2 className="text-base sm:text-lg font-bold">
                {lang === 'bn'
                  ? 'সেবা ও কমিউনিটি রিকোয়েস্ট ফর্ম'
                  : 'Submit Community / Service Request'}
              </h2>
              <p className="text-[11px] text-slate-400">
                {lang === 'bn'
                  ? 'আপনার রিকোয়েস্ট অ্যাডমিন যাচাই করে অনুমোদন দিলে ওয়েবসাইটে প্রকাশিত হবে'
                  : 'Requests are reviewed by our admin team before publishing'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-7 max-h-[82vh] overflow-y-auto space-y-5 text-xs sm:text-sm">
          {submittedSuccess && (
            <div className="p-4 bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200 rounded-xl flex items-start gap-2.5 text-xs sm:text-sm">
              <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">
                  {lang === 'bn'
                    ? 'আপনার রিকোয়েস্ট সফলভাবে অ্যাডমিন পোর্টালে পাঠানো হয়েছে!'
                    : 'Your request has been sent to the Admin Portal!'}
                </div>
                <div className="text-xs opacity-90 mt-0.5">
                  {lang === 'bn'
                    ? 'অ্যাডমিন প্যানেল থেকে যাচাই ও অনুমোদনের পর এটি ওয়েবসাইটে প্রকাশিত হবে।'
                    : 'Once approved by the admin, it will appear live on the portal.'}
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Category Picker */}
          <div className="space-y-2">
            <label className="font-bold text-slate-800 dark:text-slate-200 block text-xs sm:text-sm">
              ১. কিসের জন্য রিকোয়েস্ট করতে চান? (ক্যাটাগরি নির্বাচন করুন) *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {COMMUNITY_REQUEST_CATEGORIES.map((cat) => {
                const isSelected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer flex items-center gap-2.5 ${
                      isSelected
                        ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-500 ring-2 ring-sky-400/40 text-sky-900 dark:text-sky-100'
                        : 'bg-[#f6efe3] dark:bg-slate-800/70 border-[#eae2d3] dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.accentBg} text-white flex items-center justify-center shrink-0`}>
                      {renderCommunityCategoryIcon(cat.id, 'w-4 h-4')}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-xs truncate">
                        {lang === 'bn' ? cat.label_bn : cat.label_en}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                        {isSelected ? 'নির্বাচিত' : 'বাছাই করুন'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Category-specific fields + Title */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {category === 'blood' && (
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs">
                  রক্তের গ্রুপ (Blood Group) *
                </label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full bg-[#f6efe3] dark:bg-slate-800 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-400"
                >
                  {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {category === 'lost_found' && (
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs">
                  বিজ্ঞপ্তির ধরন *
                </label>
                <select
                  value={lostFoundType}
                  onChange={(e) => setLostFoundType(e.target.value as 'lost' | 'found')}
                  className="w-full bg-[#f6efe3] dark:bg-slate-800 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-400"
                >
                  <option value="lost">হারানো গিয়েছে (Lost)</option>
                  <option value="found">পাওয়া গেছে (Found)</option>
                </select>
              </div>
            )}

            {(category === 'house_rent' || category === 'land') && (
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs">
                  {category === 'house_rent' ? 'মাসিক ভাড়া ও রুম (ঐচ্ছিক)' : 'জমির পরিমাণ ও মূল্য (ঐচ্ছিক)'}
                </label>
                <input
                  type="text"
                  value={priceOrRent}
                  onChange={(e) => setPriceOrRent(e.target.value)}
                  placeholder={category === 'house_rent' ? 'যেমন: ৳ ১২,০০০ / মাস (২ রুম)' : 'যেমন: ৫ শতাংশ - ৳ ২০ লক্ষ'}
                  className="w-full bg-[#f6efe3] dark:bg-slate-800 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
            )}

            {category === 'service' && (
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs">
                  সেবার ধরন (Service Type)
                </label>
                <input
                  type="text"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  placeholder="যেমন: ইলেকট্রিশিয়ান / এসি মেরামত / টিউশনি"
                  className="w-full bg-[#f6efe3] dark:bg-slate-800 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
            )}

            {category === 'paid_promotion' && (
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs">
                  প্রমোশন প্যাকেজ / বাজেট (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  value={promotionBudget}
                  onChange={(e) => setPromotionBudget(e.target.value)}
                  placeholder="যেমন: ৭ দিন স্পন্সরড পোস্ট - ৳ ১,৫০০"
                  className="w-full bg-[#f6efe3] dark:bg-slate-800 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
            )}

            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs">
                ছবির লিংক (ঐচ্ছিক)
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://... (থাকলে দিতে পারেন)"
                className="w-full bg-[#f6efe3] dark:bg-slate-800 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
          </div>

          {/* Title & Details */}
          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs">
              শিরোনাম (Title) *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={lang === 'bn' ? activeMeta.titlePlaceholderBn : activeMeta.titlePlaceholderEn}
              className="w-full bg-[#f6efe3] dark:bg-slate-800 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs">
              বিস্তারিত বিবরণ (Details) *
            </label>
            <textarea
              rows={3}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder={lang === 'bn' ? activeMeta.detailsPlaceholderBn : activeMeta.detailsPlaceholderEn}
              className="w-full bg-[#f6efe3] dark:bg-slate-800 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          {/* Step 3: Location Selection */}
          <div className="bg-[#f6efe3] dark:bg-slate-800/60 border border-[#eae2d3] dark:border-slate-700 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="font-bold text-xs text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-500" />
                <span>এলাকা নির্বাচন করুন</span>
              </span>
              <button
                type="button"
                onClick={() => setUseCustomArea((prev) => !prev)}
                className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
              >
                {useCustomArea ? 'তালিকা থেকে সিলেক্ট করুন' : 'তালিকায় না পেলে কাস্টম লিখুন'}
              </button>
            </div>

            {useCustomArea ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <input
                  type="text"
                  value={division}
                  onChange={(e) => setDivision(e.target.value)}
                  placeholder="বিভাগ (যেমন: ঢাকা)"
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="জেলা (যেমন: গাজীপুর)"
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  value={upazila}
                  onChange={(e) => setUpazila(e.target.value)}
                  placeholder="উপজেলা/থানা"
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value)}
                  placeholder="পৌরসভা (ঐচ্ছিক)"
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  value={union}
                  onChange={(e) => setUnion(e.target.value)}
                  placeholder="ইউনিয়ন (ঐচ্ছিক)"
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  placeholder="ওয়ার্ড (ঐচ্ছিক)"
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <select
                  value={division}
                  onChange={(e) => {
                    setDivision(e.target.value);
                    setDistrict('');
                    setUpazila('');
                    setMunicipality('');
                    setUnion('');
                    setWard('');
                  }}
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                >
                  {BANGLADESH_DIVISIONS.map((d) => (
                    <option key={d.name_en} value={d.name_en}>
                      {d.name_bn} বিভাগ
                    </option>
                  ))}
                </select>

                <select
                  value={district}
                  onChange={(e) => {
                    setDistrict(e.target.value);
                    setUpazila('');
                    setMunicipality('');
                    setUnion('');
                    setWard('');
                  }}
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                >
                  <option value="">— জেলা নির্বাচন করুন —</option>
                  {districtList.map((d) => (
                    <option key={d.name_en} value={d.name_en}>
                      {d.name_bn}
                    </option>
                  ))}
                </select>

                <select
                  value={upazila}
                  onChange={(e) => {
                    setUpazila(e.target.value);
                    setMunicipality('');
                    setUnion('');
                    setWard('');
                  }}
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                >
                  <option value="">— উপজেলা/থানা (ঐচ্ছিক) —</option>
                  {upazilaList.map((u) => (
                    <option key={u.name_en} value={u.name_en}>
                      {u.name_bn}
                    </option>
                  ))}
                </select>

                <select
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value)}
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                >
                  <option value="">— পৌরসভা (ঐচ্ছিক) —</option>
                  {subAreas.municipalities.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>

                <select
                  value={union}
                  onChange={(e) => setUnion(e.target.value)}
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                >
                  <option value="">— ইউনিয়ন (ঐচ্ছিক) —</option>
                  {subAreas.unions.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>

                <select
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                >
                  <option value="">— ওয়ার্ড (ঐচ্ছিক) —</option>
                  {(subAreas.wards.length ? subAreas.wards : BANGLADESH_STANDARD_WARDS_BN).map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <input
              type="text"
              value={addressDetail}
              onChange={(e) => setAddressDetail(e.target.value)}
              placeholder="সুনির্দিষ্ট ঠিকানা বা রাস্তার নাম (ঐচ্ছিক, যেমন: ব্যাংক টাউন রোড নং ২)"
              className="w-full bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white text-xs"
            />
          </div>

          {/* Step 4: Applicant Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs">
                আবেদনকারীর নাম *
              </label>
              <input
                type="text"
                required
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="আপনার পূর্ণ নাম"
                className="w-full bg-[#f6efe3] dark:bg-slate-800 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1 text-xs">
                যোগাযোগের মোবাইল নম্বর *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full bg-[#f6efe3] dark:bg-slate-800 border border-[#ddd2bd] dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
          </div>

          {/* Submit Footer */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#eae2d3] dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs cursor-pointer"
            >
              {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'রিকোয়েস্ট পাঠান' : 'Submit Request'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

import { Language } from '../types';

export const TRANSLATIONS = {
  site_title: {
    bn: 'এলাকালেন্স',
    en: 'ElakaLens'
  },
  site_tagline: {
    bn: 'আপনার এলাকার খবর, তথ্য ও দৃষ্টি',
    en: 'Your Local News & Information Lens'
  },
  top_bar: {
    live: { bn: 'লাইভ', en: 'LIVE' },
    select_lang: { bn: 'English', en: 'বাংলা' },
    admin_panel: { bn: 'অ্যাডমিন প্যানেল', en: 'Admin Portal' },
    contact_us: { bn: 'যোগাযোগ', en: 'Contact' },
    advertise: { bn: 'বিজ্ঞাপন দিন', en: 'Advertise' },
    epaper: { bn: 'ই-পেপার', en: 'e-Paper' }
  },
  header: {
    search_placeholder: { bn: 'এলাকার খবর, ডাক্তার, বাজার দর বা নোটিশ খুঁজুন...', en: 'Search local news, doctors, market rates, notices...' },
    area_selector_title: { bn: 'আপনার এলাকা নির্বাচন করুন', en: 'Select Your Area' },
    all_bangladesh: { bn: 'সমগ্র বাংলাদেশ', en: 'All Bangladesh' },
    division: { bn: 'বিভাগ', en: 'Division' },
    district: { bn: 'জেলা', en: 'District' },
    upazila: { bn: 'উপজেলা/থানা', en: 'Upazila/Thana' },
    union: { bn: 'ইউনিয়ন/ওয়ার্ড', en: 'Union/Ward' },
    filter_active: { bn: 'নির্বাচিত এলাকা', en: 'Selected Area' },
    clear_filter: { bn: 'সব এলাকা দেখুন', en: 'View All Areas' }
  },
  categories: {
    all: { bn: 'সকল', en: 'All' },
    local_news: { bn: 'স্থানীয় সংবাদ', en: 'Local News' },
    national: { bn: 'জাতীয়', en: 'National' },
    international: { bn: 'আন্তর্জাতিক', en: 'International' },
    economy: { bn: 'অর্থনীতি', en: 'Economy' },
    govt_notice: { bn: 'সরকারি নোটিশ', en: 'Govt Notice' },
    education: { bn: 'শিক্ষা', en: 'Education' },
    jobs: { bn: 'চাকরি', en: 'Jobs' },
    health: { bn: 'স্বাস্থ্য', en: 'Health' },
    doctors: { bn: 'ডাক্তার/হাসপাতাল', en: 'Doctors & Hospitals' },
    business: { bn: 'ব্যবসা প্রতিষ্ঠান', en: 'Business Directory' },
    market: { bn: 'বাজার দর', en: 'Market Price' },
    weather: { bn: 'আবহাওয়া', en: 'Weather' },
    lost_found: { bn: 'হারানো-পাওয়া', en: 'Lost & Found' },
    emergency: { bn: 'জরুরি নাম্বার', en: 'Emergency Contacts' },
    blood: { bn: 'রক্তদাতা', en: 'Blood Donors' },
    transport: { bn: 'বাস/লঞ্চ/ট্রেন সময়সূচি', en: 'Transport Schedule' },
    rent_service: { bn: 'ভাড়া বাসা/জমি/সার্ভিস', en: 'Rent & Services' },
    union_update: { bn: 'ইউনিয়ন/পৌরসভা আপডেট', en: 'Local Govt Updates' },
    sponsored: { bn: 'পেইড প্রমোশন', en: 'Sponsored' },
    politics: { bn: 'রাজনীতি', en: 'Politics' },
    sports: { bn: 'খেলাধুলা', en: 'Sports' },
    tech: { bn: 'প্রযুক্তি', en: 'Technology' },
    entertainment: { bn: 'বিনোদন', en: 'Entertainment' }
  },
  sections: {
    breaking_news: { bn: 'ব্রেকিং নিউজ', en: 'BREAKING NEWS' },
    featured_news: { bn: 'প্রধান খবর', en: 'Top Headlines' },
    latest_news: { bn: 'তাজা খবর', en: 'Latest Updates' },
    local_news_stream: { bn: 'এলাকাভিত্তিক সংবাদ প্রবাহ', en: 'Hyperlocal News Stream' },
    local_info_hub: { bn: 'এলাকা ইনফো সেন্টার', en: 'Local Information Hub' },
    local_info_desc: { bn: 'আপনার দৈনন্দিন দরকারি স্থানীয় তথ্য, সেবা ও নোটিশসমূহ', en: 'Verified daily community essentials, public notices & services' },
    govt_notices: { bn: 'সরকারি নোটিশ ও বিজ্ঞপ্তি', en: 'Official Gazettes & Notices' },
    jobs_education: { bn: 'চাকরি ও শিক্ষা ভর্তি তথ্য', en: 'Local Career & Admissions' },
    doctor_directory: { bn: 'ডাক্তার ও স্বাস্থ্যসেবা', en: 'Medical & Healthcare' },
    daily_market: { bn: 'দৈনিক বাজার দর ও আবহাওয়া', en: 'Daily Commodities & Weather' },
    lost_and_found: { bn: 'হারানো ও প্রাপ্তি বিজ্ঞপ্তি', en: 'Lost & Found Registry' },
    emergency_blood: { bn: 'জরুরি সেবা ও রক্তদাতা নেটওয়ার্ক', en: 'Emergency Numbers & Blood Line' },
    transport_schedule: { bn: 'বাস, ট্রেন ও লঞ্চ সময়সূচি', en: 'Transit & Ferry Timetable' },
    business_directory: { bn: 'স্থানীয় ব্যবসা ও সেবা ডিরেক্টরি', en: 'Local Business & Trade Directory' },
    sponsored_ads: { bn: 'বিজ্ঞাপন ও স্পন্সর', en: 'Sponsored & Advertisements' },
    popular_news: { bn: 'সর্বাধিক পঠিত', en: 'Most Read' },
    sample_notice: { bn: 'নমুনা সংবাদ/তথ্য', en: 'Demo / Sample Content' }
  },
  article: {
    author: { bn: 'প্রতিবেদক', en: 'Reporter' },
    source: { bn: 'মূল উৎস', en: 'Original Source' },
    reading_time: { bn: 'মিনিট পাঠ', en: 'min read' },
    views: { bn: 'বার পঠিত', en: 'views' },
    published_on: { bn: 'প্রকাশিত', en: 'Published' },
    share: { bn: 'শেয়ার করুন', en: 'Share' },
    copy_link: { bn: 'লিংক কপি', en: 'Copy Link' },
    link_copied: { bn: 'লিংক কপি হয়েছে!', en: 'Link copied to clipboard!' },
    comments_title: { bn: 'মন্তব্য ও প্রতিক্রিয়া', en: 'Comments & Feedback' },
    no_comments: { bn: 'এখনও কোনো মন্তব্য নেই। আপনার সুচিন্তিত মতামত দিন।', en: 'No comments yet. Be the first to share your thoughts.' },
    leave_comment: { bn: 'আপনার মন্তব্য লিখুন', en: 'Write a comment' },
    name_placeholder: { bn: 'আপনার নাম', en: 'Your Name' },
    comment_placeholder: { bn: 'সুশীল ও গঠনমূলক মন্তব্য লিখুন...', en: 'Write a constructive comment...' },
    submit_comment: { bn: 'মন্তব্য জমা দিন', en: 'Submit Comment' },
    comment_pending_note: { bn: 'মন্তব্যটি পর্যালোচনার পর ওয়েবসাইটে দৃশ্যমান হবে।', en: 'Your comment will appear after editorial moderation.' },
    related_news: { bn: 'সম্পর্কিত অন্যান্য খবর', en: 'Related Stories' },
    back_to_home: { bn: 'মূল পাতায় ফিরুন', en: 'Back to Home' }
  },
  local_info_detail: {
    contact: { bn: 'যোগাযোগ নম্বর', en: 'Contact Number' },
    address: { bn: 'ঠিকানা/লোকেশন', en: 'Address / Location' },
    view_map: { bn: 'গুগল ম্যাপে দেখুন', en: 'View on Google Maps' },
    timing: { bn: 'সময়সূচি', en: 'Operating Hours' },
    verified: { bn: 'যাচাইকৃত তথ্য', en: 'Verified Information' },
    unverified: { bn: 'অযাচাইকৃত তথ্য', en: 'Unverified Information' },
    last_updated: { bn: 'সর্বশেষ আপডেট', en: 'Last Updated' },
    report_correction: { bn: 'ভুল তথ্য রিপোর্ট করুন', en: 'Report a Correction' },
    report_sent: { bn: 'আপনার রিপোর্ট গ্রহণ করা হয়েছে। ধন্যবাদ!', en: 'Report received. Thank you for keeping local info accurate!' },
    call_now: { bn: 'সরাসরি কল করুন', en: 'Call Now' }
  },
  footer: {
    about_title: { bn: 'এলাকালেন্স সম্পর্কে', en: 'About ElakaLens' },
    about_text: {
      bn: 'এলাকালেন্স বাংলাদেশের প্রথম দ্বিভাষিক হাইপারলোকাল সংবাদ ও এলাকা-ভিত্তিক দরকারি তথ্যের প্ল্যাটফর্ম। বিভাগ, জেলা, উপজেলা থেকে শুরু করে ইউনিয়ন ও ওয়ার্ড পর্যায়ের প্রাত্যহিক তথ্য নাগরিকের হাতের নাগালে পৌঁছে দেওয়াই আমাদের লক্ষ্য।',
      en: 'ElakaLens is Bangladesh’s pioneer bilingual hyperlocal news and community essentials directory. Connecting citizens with verified grassroots information from divisions down to wards and unions.'
    },
    quick_links: { bn: 'প্রয়োজনীয় লিংক', en: 'Quick Links' },
    pages: {
      about: { bn: 'আমাদের সম্পর্কে', en: 'About Us' },
      contact: { bn: 'যোগাযোগ ও মতামত', en: 'Contact & Feedback' },
      advertise: { bn: 'বিজ্ঞাপন দিন', en: 'Advertise with Us' },
      privacy: { bn: 'গোপনীয়তা নীতি', en: 'Privacy Policy' },
      terms: { bn: 'ব্যবহারের শর্তাবলী', en: 'Terms & Conditions' },
      disclaimer: { bn: 'দাবিত্যাগ', en: 'Disclaimer' },
      editorial: { bn: 'সম্পাদকীয় নীতিমালা', en: 'Editorial Policy' }
    },
    copyright: {
      bn: '© ২০২৬ এলাকালেন্স। সর্বস্বত্ব সংরক্ষিত।',
      en: '© 2026 ElakaLens. All Rights Reserved.'
    },
    rights_reserved: {
      bn: 'সর্বস্বত্ব সংরক্ষিত।',
      en: 'All rights reserved.'
    }
  }
};

export const CATEGORY_MAP: Record<string, { bn: string; en: string }> = {
  'all': { bn: 'সকল', en: 'All' },
  'সকল': { bn: 'সকল', en: 'All' },
  'স্থানীয় সংবাদ': { bn: 'স্থানীয় সংবাদ', en: 'Local News' },
  'জাতীয়': { bn: 'জাতীয়', en: 'National' },
  'আন্তর্জাতিক': { bn: 'আন্তর্জাতিক', en: 'International' },
  'অর্থনীতি': { bn: 'অর্থনীতি', en: 'Economy' },
  'সরকারি নোটিশ': { bn: 'সরকারি নোটিশ', en: 'Govt Notice' },
  'শিক্ষা': { bn: 'শিক্ষা', en: 'Education' },
  'চাকরি': { bn: 'চাকরি', en: 'Jobs' },
  'স্বাস্থ্য': { bn: 'স্বাস্থ্য', en: 'Health' },
  'ডাক্তার/হাসপাতাল': { bn: 'ডাক্তার/হাসপাতাল', en: 'Doctors & Hospitals' },
  'ব্যবসা প্রতিষ্ঠান': { bn: 'ব্যবসা প্রতিষ্ঠান', en: 'Business Directory' },
  'বাণিজ্য': { bn: 'বাণিজ্য', en: 'Business & Trade' },
  'বাজার দর': { bn: 'বাজার দর', en: 'Market Price' },
  'আবহাওয়া': { bn: 'আবহাওয়া', en: 'Weather' },
  'হারানো-পাওয়া': { bn: 'হারানো-পাওয়া', en: 'Lost & Found' },
  'জরুরি নাম্বার': { bn: 'জরুরি নাম্বার', en: 'Emergency Contacts' },
  'রক্তদাতা': { bn: 'রক্তদাতা', en: 'Blood Donors' },
  'বাস/লঞ্চ/ট্রেন সময়সূচি': { bn: 'বাস/লঞ্চ/ট্রেন সময়সূচি', en: 'Transport Schedule' },
  'ভাড়া বাসা/জমি/সার্ভিস': { bn: 'ভাড়া বাসা/জমি/সার্ভিস', en: 'Rent & Services' },
  'ইউনিয়ন/পৌরসভা আপডেট': { bn: 'ইউনিয়ন/পৌরসভা আপডেট', en: 'Local Govt Updates' },
  'পেইড প্রমোশন': { bn: 'পেইড প্রমোশন', en: 'Sponsored' },
  'রাজনীতি': { bn: 'রাজনীতি', en: 'Politics' },
  'খেলাধুলা': { bn: 'খেলাধুলা', en: 'Sports' },
  'প্রযুক্তি': { bn: 'প্রযুক্তি', en: 'Technology' },
  'বিনোদন': { bn: 'বিনোদন', en: 'Entertainment' },
  'Local News': { bn: 'স্থানীয় সংবাদ', en: 'Local News' },
  'National': { bn: 'জাতীয়', en: 'National' },
  'International': { bn: 'আন্তর্জাতিক', en: 'International' },
  'Economy': { bn: 'অর্থনীতি', en: 'Economy' },
  'Govt Notice': { bn: 'সরকারি নোটিশ', en: 'Govt Notice' },
  'Education': { bn: 'শিক্ষা', en: 'Education' },
  'Jobs': { bn: 'চাকরি', en: 'Jobs' },
  'Health': { bn: 'স্বাস্থ্য', en: 'Health' },
  'Doctors & Hospitals': { bn: 'ডাক্তার/হাসপাতাল', en: 'Doctors & Hospitals' },
  'Business Directory': { bn: 'ব্যবসা প্রতিষ্ঠান', en: 'Business Directory' },
  'Market Price': { bn: 'বাজার দর', en: 'Market Price' },
  'Weather': { bn: 'আবহাওয়া', en: 'Weather' },
  'Lost & Found': { bn: 'হারানো-পাওয়া', en: 'Lost & Found' },
  'Emergency Contacts': { bn: 'জরুরি নাম্বার', en: 'Emergency Contacts' },
  'Blood Donors': { bn: 'রক্তদাতা', en: 'Blood Donors' },
  'Transport Schedule': { bn: 'বাস/লঞ্চ/ট্রেন সময়সূচি', en: 'Transport Schedule' },
  'Rent & Services': { bn: 'ভাড়া বাসা/জমি/সার্ভিস', en: 'Rent & Services' },
  'Local Govt Updates': { bn: 'ইউনিয়ন/পৌরসভা আপডেট', en: 'Local Govt Updates' },
  'Sponsored': { bn: 'পেইড প্রমোশন', en: 'Sponsored' },
  'Politics': { bn: 'রাজনীতি', en: 'Politics' },
  'Sports': { bn: 'খেলাধুলা', en: 'Sports' },
  'Technology': { bn: 'প্রযুক্তি', en: 'Technology' },
  'Entertainment': { bn: 'বিনোদন', en: 'Entertainment' }
};

export function translateCategory(cat: string, lang: Language): string {
  if (!cat) return '';
  const normalized = cat.normalize('NFC');
  const entry =
    CATEGORY_MAP[cat] ||
    Object.entries(CATEGORY_MAP).find(([key]) => key.normalize('NFC') === normalized)?.[1];
  if (entry) {
    return entry[lang] || (lang === 'bn' ? entry.bn : entry.en);
  }
  return cat;
}

// Area translation dictionary for fast lookup
const AREA_NAME_PAIRS: Record<string, { bn: string; en: string }> = {
  'Dhaka': { bn: 'ঢাকা', en: 'Dhaka' },
  'ঢাকা': { bn: 'ঢাকা', en: 'Dhaka' },
  'Chittagong': { bn: 'চট্টগ্রাম', en: 'Chattogram' },
  'Chattogram': { bn: 'চট্টগ্রাম', en: 'Chattogram' },
  'চট্টগ্রাম': { bn: 'চট্টগ্রাম', en: 'Chattogram' },
  'Rajshahi': { bn: 'রাজশাহী', en: 'Rajshahi' },
  'রাজশাহী': { bn: 'রাজশাহী', en: 'Rajshahi' },
  'Khulna': { bn: 'খুলনা', en: 'Khulna' },
  'খুলনা': { bn: 'খুলনা', en: 'Khulna' },
  'Barisal': { bn: 'বরিশাল', en: 'Barisal' },
  'বরিশাল': { bn: 'বরিশাল', en: 'Barisal' },
  'Sylhet': { bn: 'সিলেট', en: 'Sylhet' },
  'সিলেট': { bn: 'সিলেট', en: 'Sylhet' },
  'Rangpur': { bn: 'রংপুর', en: 'Rangpur' },
  'রংপুর': { bn: 'রংপুর', en: 'Rangpur' },
  'Mymensingh': { bn: 'ময়মনসিংহ', en: 'Mymensingh' },
  'ময়মনসিংহ': { bn: 'ময়মনসিংহ', en: 'Mymensingh' },
  'Gazipur': { bn: 'গাজীপুর', en: 'Gazipur' },
  'গাজীপুর': { bn: 'গাজীপুর', en: 'Gazipur' },
  'Narayanganj': { bn: 'নারায়ণগঞ্জ', en: 'Narayanganj' },
  'নারায়ণগঞ্জ': { bn: 'নারায়ণগঞ্জ', en: 'Narayanganj' },
  'Cox\'s Bazar': { bn: 'কক্সবাজার', en: 'Cox\'s Bazar' },
  'কক্সবাজার': { bn: 'কক্সবাজার', en: 'Cox\'s Bazar' },
  'Comilla': { bn: 'কুমিল্লা', en: 'Cumilla' },
  'Cumilla': { bn: 'কুমিল্লা', en: 'Cumilla' },
  'কুমিল্লা': { bn: 'কুমিল্লা', en: 'Cumilla' },
  'Bogra': { bn: 'বগুড়া', en: 'Bogura' },
  'Bogura': { bn: 'বগুড়া', en: 'Bogura' },
  'বগুড়া': { bn: 'বগুড়া', en: 'Bogura' },
  'Savar': { bn: 'সাভার', en: 'Savar' },
  'সাভার': { bn: 'সাভার', en: 'Savar' },
  'Mirpur': { bn: 'মিরপুর', en: 'Mirpur' },
  'মিরপুর': { bn: 'মিরপুর', en: 'Mirpur' },
  'Sreepur': { bn: 'শ্রীপুর', en: 'Sreepur' },
  'শ্রীপুর': { bn: 'শ্রীপুর', en: 'Sreepur' },
  'Kotwali': { bn: 'কোতোয়ালী', en: 'Kotwali' },
  'কোতোয়ালী': { bn: 'কোতোয়ালী', en: 'Kotwali' },
  'Cox\'s Bazar Sadar': { bn: 'কক্সবাজার সদর', en: 'Cox\'s Bazar Sadar' },
  'কক্সবাজার সদর': { bn: 'কক্সবাজার সদর', en: 'Cox\'s Bazar Sadar' },
  'Gazipur Sadar': { bn: 'গাজীপুর সদর', en: 'Gazipur Sadar' },
  'গাজীপুর সদর': { bn: 'গাজীপুর সদর', en: 'Gazipur Sadar' },
  'Sylhet Sadar': { bn: 'সিলেট সদর', en: 'Sylhet Sadar' },
  'সিলেট সদর': { bn: 'সিলেট সদর', en: 'Sylhet Sadar' },
  'Boalia': { bn: 'বোয়ালিয়া', en: 'Boalia' },
  'বোয়ালিয়া': { bn: 'বোয়ালিয়া', en: 'Boalia' }
};

export function translateAreaName(name: string | undefined, lang: Language): string {
  if (!name) return '';
  if (AREA_NAME_PAIRS[name]) {
    return AREA_NAME_PAIRS[name][lang] || (lang === 'bn' ? AREA_NAME_PAIRS[name].bn : AREA_NAME_PAIRS[name].en);
  }
  return name;
}

export function formatBilingualLocation(
  loc: { division?: string; district?: string; upazila?: string; union?: string },
  lang: Language
): string {
  if (!loc) return '';
  const parts: string[] = [];
  if (loc.union) parts.push(loc.union);
  if (loc.upazila) parts.push(translateAreaName(loc.upazila, lang));
  if (loc.district) parts.push(translateAreaName(loc.district, lang));
  else if (loc.division) parts.push(translateAreaName(loc.division, lang));

  return parts.filter(Boolean).join(lang === 'bn' ? ', ' : ', ');
}

export function t(keyPath: string, lang: Language): string {
  const parts = keyPath.split('.');
  let current: any = TRANSLATIONS;
  for (const part of parts) {
    if (current && current[part] !== undefined) {
      current = current[part];
    } else {
      return keyPath;
    }
  }
  if (current && typeof current === 'object') {
    return current[lang] || current['bn'] || keyPath;
  }
  return String(current || keyPath);
}

import { SiteDataState } from '../types';

export const INITIAL_SITE_DATA: SiteDataState = {
  settings: {
    name_bn: 'এলাকালেন্স',
    name_en: 'ElakaLens',
    tagline_bn: 'আপনার এলাকার খবর, তথ্য ও দৃষ্টি',
    tagline_en: 'Your Local News & Information Lens',
    contact_email: 'editor@elakalens.local',
    contact_phone: '+880 1711-000000',
    office_address_bn: 'প্লট নং ১২, ব্লক বি, মিরপুর রোড, ঢাকা-১২১৬, বাংলাদেশ',
    office_address_en: 'Plot 12, Block B, Mirpur Road, Dhaka-1216, Bangladesh',
    social: {
      facebook: 'https://facebook.com/ElakaLens',
      twitter: 'https://twitter.com/ElakaLens',
      youtube: 'https://youtube.com/@ElakaLens',
      whatsapp: 'https://wa.me/8801711000000',
      telegram: 'https://t.me/ElakaLens'
    },
    seo: {
      meta_title: 'এলাকালেন্স | ElakaLens - আপনার এলাকার খবর ও দরকারি তথ্য',
      meta_description: 'বাংলাদেশের ৮ বিভাগ, ৬৪ জেলা ও সকল উপজেলার বিশ্বস্ত স্থানীয় সংবাদ, সরকারি নোটিশ, জরুরি ডাক্তার, বাজার দর ও রক্তের সন্ধান।',
      keywords: 'local news bangladesh, elakalens, upazila news, dhaka local info, doctor list, market price, govt notices',
      canonical_url: 'https://elakalens.local/'
    },
    breaking_ticker_active: true
  },
  posts: [
    {
      id: 'post-breaking-1',
      slug: 'bay-of-bengal-depression-maritime-signal-3',
      title_bn: 'জরুরি আবহাওয়া বার্তা: বঙ্গোপসাগরে সুস্পষ্ট লঘুচাপ, সমুদ্রবন্দরসমূহে ৩ নম্বর সতর্ক সংকেত',
      title_en: 'Emergency Weather Alert: Well-Marked Low in Bay of Bengal, Local Cautionary Signal 3 Hoisted',
      excerpt_bn: 'উত্তর বঙ্গোপসাগর ও তৎসংলগ্ন উপকূলীয় এলাকায় গভীর সঞ্চারণশীল মেঘমালার সৃষ্টি হওয়ায় চট্টগ্রাম, কক্সবাজার, মোংলা ও পায়রা সমুদ্রবন্দরকে ৩ নম্বর স্থানীয় সতর্ক সংকেত দেখাতে বলা হয়েছে।',
      excerpt_en: 'Maritime ports of Chattogram, Coxs Bazar, Mongla and Payra have been advised to hoist local cautionary signal 3 due to a deep depression over North Bay.',
      body_bn: 'আবহাওয়া অধিদপ্তর এক বিশেষ সতর্কবার্তায় জানিয়েছে, উত্তর বঙ্গোপসাগর এবং সংলগ্ন বাংলাদেশ উপকূলীয় এলাকায় সৃষ্ট লঘুচাপটি আরও ঘনীভূত হয়ে নিম্নচাপে পরিণত হতে পারে। এর প্রভাবে উপকূলীয় জেলাগুলোসহ সারাদেশে বজ্রসহ ভারী বর্ষণের সম্ভাবনা রয়েছে। উত্তর বঙ্গোপসাগরে অবস্থানরত সকল মাছ ধরার নৌকা ও ট্রলারকে পরবর্তী নির্দেশ না দেওয়া পর্যন্ত উপকূলের কাছাকাছি থেকে সাবধানে চলাচল করতে বলা হয়েছে। দুর্যোগ ব্যবস্থাপনা কমিটি উপকূলীয় উপজেলাগুলোতে নিয়ন্ত্রণ কক্ষ চালু করেছে।',
      body_en: 'The Meteorological Department has issued an emergency bulletin warning of concentrated squally weather. Heavy rain and gusty winds are projected to buffet coastal belts. All fishing vessels operating in the North Bay are instructed to maintain immediate proximity to the shore.',
      image: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1000&auto=format&fit=crop&q=80',
      image_alt_bn: 'উপকূলবর্তী উত্তাল সমুদ্র ও মেঘলা আকাশ',
      image_alt_en: 'Turbulent sea and overcast skies at coast',
      category: 'আবহাওয়া',
      tags: ['আবহাওয়া', 'সতর্ক সংকেত', 'বঙ্গোপসাগর', 'কক্সবাজার'],
      type: 'news',
      location: {
        country: 'Bangladesh',
        division: 'Chittagong',
        district: 'Cox\'s Bazar',
        upazila: 'Cox\'s Bazar Sadar'
      },
      author: {
        name_bn: 'আবহাওয়া ডেস্ক',
        name_en: 'Weather Desk',
        role: 'বিশেষ প্রতিনিধি'
      },
      published_at: '2026-09-09T08:45:00Z',
      updated_at: '2026-09-09T08:45:00Z',
      is_breaking: true,
      is_featured: true,
      is_sponsored: false,
      is_sample: true,
      source_name: 'বাংলাদেশ আবহাওয়া অধিদপ্তর (BMD)',
      source_url: 'https://live.bmd.gov.bd/',
      views: 2340,
      reading_time_min: 2,
      status: 'published'
    },
    {
      id: 'post-breaking-2',
      slug: 'dhaka-metro-rail-operating-hours-extended-night',
      title_bn: 'মেট্রোরেল সময়সূচি আপডেট: আগামী শুক্রবার থেকে রাত ১১টা পর্যন্ত চলবে ঢাকা মেট্রোরেল',
      title_en: 'Dhaka Metro Rail Service Hours Extended Till 11:00 PM Starting This Friday',
      excerpt_bn: 'রাজধানীর যাত্রীদের বিপুল চাহিদার পরিপ্রেক্ষিতে উত্তরা উত্তর থেকে মতিঝিল রুটে ট্রেন চলাচলের সময়সীমা রাত ১১টা পর্যন্ত বৃদ্ধি করেছে ডিএমটিসিএল।',
      excerpt_en: 'Responding to immense commuter demand, Dhaka Mass Transit Company Limited has announced metro operations until 11:00 PM on the Uttara-Motijheel corridor.',
      body_bn: 'ঢাকা ম্যাস ট্রানজিট কোম্পানি লিমিটেড (ডিএমটিসিএল) কর্তৃপক্ষ জানিয়েছে, কর্মজীবী মানুষ ও শিক্ষার্থীদের সুবিধার্থে মতিঝিল থেকে শেষ ট্রেন রাত ১১টায় ছাড়বে এবং উত্তরা উত্তর থেকে শেষ ট্রেন ছাড়বে রাত ১০টা ৩০ মিনিটে। পিক আওয়ারে ট্রেনের ব্যবধান রাখা হবে ৫ থেকে ৬ মিনিট। এতে সন্ধ্যার পর নগরবাসীর যাতায়াতে নতুন দিগন্ত উন্মোচিত হবে।',
      body_en: 'DMTCL confirmed that the concluding train will depart Motijheel at 11:00 PM and Uttara North at 10:30 PM, maintaining headway intervals of five to six minutes during peak commuting windows.',
      image: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=1000&auto=format&fit=crop&q=80',
      image_alt_bn: 'ঢাকা মেট্রোরেল স্টেশন ও ট্রেন',
      image_alt_en: 'Dhaka Metro Rail platform and train',
      category: 'জাতীয়',
      tags: ['মেট্রোরেল', 'ঢাকা', 'ডিএমটিসিএল', 'যোগাযোগ'],
      type: 'news',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Mirpur'
      },
      author: {
        name_bn: 'রাশেদুল হাসান',
        name_en: 'Rashedul Hasan',
        role: 'যোগাযোগ ও নগর প্রতিবেদক'
      },
      published_at: '2026-09-09T08:20:00Z',
      updated_at: '2026-09-09T08:20:00Z',
      is_breaking: true,
      is_featured: true,
      is_sponsored: false,
      is_sample: true,
      source_name: 'ডিএমটিসিএল জনসংযোগ শাখা',
      source_url: 'https://dmtcl.gov.bd/',
      views: 3120,
      reading_time_min: 2,
      status: 'published'
    },
    {
      id: 'post-breaking-3',
      slug: 'teesta-barrage-flood-alert-water-level-rise',
      title_bn: 'উত্তরাঞ্চলে বন্যা সতর্কতা: তিস্তার পানি বিপৎসীমার কাছাকাছি, খুলে দেওয়া হয়েছে ৪৪টি জলকপাট',
      title_en: 'North Bengal Flood Alert: Teesta Water Level Surges Near Danger Mark in Lalmonirhat',
      excerpt_bn: 'উজানের পাহাড়ি ঢল ও টানা ভারী বৃষ্টিপাতে লালমনিরহাটের ডালিয়া ব্যারেজ পয়েন্টে তিস্তা নদীর পানি বৃদ্ধি পাওয়ায় তীরবর্তী চরাঞ্চলে রেড অ্যালার্ট জারি।',
      excerpt_en: 'Heavy upstream precipitation has swollen the Teesta River at Dalia Barrage, prompting water board authorities to raise 44 barrage sluice gates.',
      body_bn: 'তিস্তা নদীর পানি বৃদ্ধি পেয়ে ডালিয়া ব্যারেজ পয়েন্টে বিপৎসীমার মাত্র ৫ সেন্টিমিটার নিচ দিয়ে প্রবাহিত হচ্ছে। পরিস্থিতি নিয়ন্ত্রণে রাখতে ব্যারেজের সবগুলো (৪৪টি) জলকপাট খুলে দেওয়া হয়েছে। পানি উন্নয়ন বোর্ডের বন্যা পূর্বাভাস ও সতর্কীকরণ কেন্দ্র জানিয়েছে, আগামী ২৪ ঘণ্টায় লালমনিরহাট, নীলফামারী ও রংপুরের নিম্নাঞ্চল প্লাবিত হওয়ার আশঙ্কা রয়েছে। প্রশাসন থেকে পর্যাপ্ত শুকনো খাবার ও আশ্রায়কেন্দ্র প্রস্তুত রাখা হয়েছে।',
      body_en: 'Water Development Board teams have elevated all 44 sluice gates at Dalia Barrage as water levels surged to within 5 cm of the danger threshold. Low-lying river islands across Lalmonirhat and Nilphamari are on high preparedness.',
      image: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=1000&auto=format&fit=crop&q=80',
      image_alt_bn: 'তিস্তা ব্যারেজ পয়েন্টে পানি প্রবাহ',
      image_alt_en: 'Swollen water surging at Teesta Barrage',
      category: 'স্থানীয় সংবাদ',
      tags: ['তিস্তা', 'বন্যা সতর্কতা', 'লালমনিরহাট', 'রংপুর'],
      type: 'news',
      location: {
        country: 'Bangladesh',
        division: 'Rangpur',
        district: 'Lalmonirhat',
        upazila: 'Hatibandha'
      },
      author: {
        name_bn: 'এম কে মিলন',
        name_en: 'M K Milon',
        role: 'উত্তরাঞ্চল প্রতিনিধি'
      },
      published_at: '2026-09-09T07:50:00Z',
      updated_at: '2026-09-09T07:50:00Z',
      is_breaking: true,
      is_featured: false,
      is_sponsored: false,
      is_sample: true,
      source_name: 'বন্যা পূর্বাভাস ও সতর্কীকরণ কেন্দ্র (FFWC)',
      source_url: 'https://ffwc.gov.bd/',
      views: 1890,
      reading_time_min: 3,
      status: 'published'
    },
    {
      id: 'post-breaking-4',
      slug: 'dhaka-chittagong-expressway-electronic-toll-fast-pass',
      title_bn: 'ঢাকা-চট্টগ্রাম মহাসড়ক: মেঘনা ও গোমতী সেতুতে স্বয়ংক্রিয় ই-পাস লেনে দ্রুত টোল আদায় শুরু',
      title_en: 'Dhaka-Chittagong Corridor: Automated Smart E-Pass Lanes Commenced at Meghna and Gumti Bridges',
      excerpt_bn: 'ম্যানুয়াল টোলের দীর্ঘ জটলা এড়াতে স্বয়ংক্রিয় রেডিও ফ্রিকোয়েন্সি রিডার লেন চালু হওয়ায় মাত্র ৩ সেকেন্ডে টোল পরিশোধ করে পার হচ্ছে গাড়ি।',
      excerpt_en: 'Electronic fast-pass toll lanes with RFID automated detection have gone operational at Meghna and Gumti toll plazas, cutting transaction delay to under three seconds.',
      body_bn: 'ঢাকা-চট্টগ্রাম মহাসড়কের মেঘনা ও গোমতী সেতু টোলপ্লাজায় সম্পূর্ণ স্বয়ংক্রিয় ই-পাস এবং আরএফআইডি টোল লেন আনুষ্ঠানিকভাবে উন্মুক্ত করা হয়েছে। এর ফলে যানবাহনকে টোল বুথে থামতে হচ্ছে না। গাড়িতে থাকা স্মার্ট স্টিকার কিংবা ফাস্ট কার্ড রিড করে ডিজিটাল পদ্ধতিতে টোল কেটে সাথে সাথে স্বয়ংক্রিয় ব্যারিয়ার উঠে যাচ্ছে। এতে ব্যস্ততম এই জাতীয় মহাসড়কে যানজট উল্লেখযোগ্য হারে হ্রাস পাবে।',
      body_en: 'Motorists traveling between Dhaka and Chattogram can now pass Meghna and Gumti plazas without full vehicle stops through active RFID transponders that automatically lift barriers in three seconds.',
      image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1000&auto=format&fit=crop&q=80',
      image_alt_bn: 'মেঘনা টোলপ্লাজা স্মার্ট লেন',
      image_alt_en: 'Smart automated highway toll plaza',
      category: 'বাণিজ্য',
      tags: ['মহাসড়ক', 'টোলপ্লাজা', 'মেঘনা সেতু', 'কুমিল্লা'],
      type: 'news',
      location: {
        country: 'Bangladesh',
        division: 'Chittagong',
        district: 'Cumilla',
        upazila: 'Daudkandi'
      },
      author: {
        name_bn: 'জাহিদুল কবির',
        name_en: 'Zahidul Kabir',
        role: 'হাইওয়ে ও পরিবহন প্রতিবেদক'
      },
      published_at: '2026-09-09T07:15:00Z',
      updated_at: '2026-09-09T07:15:00Z',
      is_breaking: true,
      is_featured: false,
      is_sponsored: false,
      is_sample: true,
      source_name: 'সড়ক ও জনপথ অধিদপ্তর (RHD)',
      source_url: 'https://rhd.gov.bd/',
      views: 1670,
      reading_time_min: 2,
      status: 'published'
    },
    {
      id: 'post-breaking-5',
      slug: 'ssc-board-exam-routine-center-list-published-2026',
      title_bn: 'শিক্ষা বোর্ড বিজ্ঞপ্তি: ২০২৬ সালের মাধ্যমিক ও সমমান পরীক্ষার চূড়ান্ত রুটিন ও কেন্দ্র তালিকা প্রকাশ',
      title_en: 'Inter-Education Board: Comprehensive Examination Routine and Centers Published for SSC 2026',
      excerpt_bn: 'ঢাকা, রাজশাহী, চট্টগ্রামসহ সকল সাধারণ শিক্ষা বোর্ড এবং মাদ্রাসা ও কারিগরি বোর্ডের একীভূত চূড়ান্ত সময়সূচি বোর্ডের অফিশিয়াল ওয়েবসাইটে উন্মুক্ত।',
      excerpt_en: 'The Inter-Board Coordination Sub-Committee has officially published the unified examination schedule and designated center lists for upcoming exams.',
      body_bn: 'মাধ্যমিক ও উচ্চমাধ্যমিক শিক্ষা বোর্ডের আন্তঃবোর্ড সমন্বয় কমিটির পক্ষ থেকে ২০২৬ সালের মাধ্যমিক স্কুল সার্টিফিকেট (এসএসসি) ও সমমান পরীক্ষার চূড়ান্ত সময়সূচি ঘোষণা করা হয়েছে। প্রতিদিন সকাল ১০টা থেকে দুপুর ১টা পর্যন্ত পরীক্ষা অনুষ্ঠিত হবে। শিক্ষার্থীদের পরীক্ষা শুরুর অন্তত ৩০ মিনিট পূর্বে আসন গ্রহণের নির্দেশ দেওয়া হয়েছে। কেন্দ্রগুলোতে পূর্ণাঙ্গ সিসিটিভি নজরদারি এবং মোবাইল ফোন সম্পূর্ণ নিষিদ্ধ থাকবে।',
      body_en: 'The Inter-Education Board Coordination Sub-Committee released the authoritative schedule today. Exams will commence punctually at 10:00 AM. Strict compliance regulations including mobile electronic restrictions remain enforced across all regional centers.',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1000&auto=format&fit=crop&q=80',
      image_alt_bn: 'শিক্ষা বোর্ড পরীক্ষার রুটিন',
      image_alt_en: 'Examination routine desk with students notes',
      category: 'শিক্ষা',
      tags: ['শিক্ষা', 'এসএসসি', 'শিক্ষা বোর্ড', 'পরীক্ষা'],
      type: 'news',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Dhanmondi'
      },
      author: {
        name_bn: 'নাজমুন নাহার',
        name_en: 'Nazmun Nahar',
        role: 'শিক্ষা ও ক্যারিয়ার প্রতিবেদক'
      },
      published_at: '2026-09-09T06:30:00Z',
      updated_at: '2026-09-09T06:30:00Z',
      is_breaking: true,
      is_featured: false,
      is_sponsored: false,
      is_sample: true,
      source_name: 'ঢাকা মাধ্যমিক ও উচ্চমাধ্যমিক শিক্ষা বোর্ড',
      source_url: 'https://dhakaeducationboard.gov.bd/',
      views: 4210,
      reading_time_min: 3,
      status: 'published'
    },
    {
      id: 'post-1',
      slug: 'savar-upazila-road-expansion-project-approved',
      title_bn: 'সাভার পৌর এলাকায় ড্রেনেজ ও সড়ক প্রশস্তকরণে ৪০ কোটি টাকার প্রকল্প অনুমোদন',
      title_en: 'BDT 40 Crore Project Approved for Drainage and Road Expansion in Savar Municipality',
      excerpt_bn: 'সাভার পৌর এলাকার জলাবদ্ধতা নিরসন এবং যানজট মুক্ত চলাচলের লক্ষ্যে ড্রেনেজ ও ৫টি প্রধান সড়কের আধুনিকীকরণ কাজের অনুমোদন দেওয়া হয়েছে।',
      excerpt_en: 'A BDT 40 crore modernization project covering drainage networks and five key arterial roads in Savar has been formally greenlit.',
      body_bn: 'সাভার পৌর এলাকার দীর্ঘদিনের জলাবদ্ধতা নিরসন এবং স্থানীয় নাগরিকদের স্বাচ্ছন্দ্যে চলাচলের জন্য স্থানীয় সরকার প্রকৌশল অধিদপ্তরের অধীনে নতুন সড়ক ও আধুনিক আন্ডারগ্রাউন্ড ড্রেনেজ প্রকল্পের অনুমোদন হয়েছে। সংশ্লিষ্ট কর্তৃপক্ষ জানিয়েছেন, আগামী নভেম্বর থেকে মাঠ পর্যায়ে নির্মাণ কাজ শুরু হয়ে ২০২৬ সালের এপ্রিলের মধ্যে সম্পন্ন হবে। এতে পৌর এলাকার ১, ২ ও ৩ নম্বর ওয়ার্ডের অন্তত দুই লাখ বাসিন্দা প্রত্যক্ষভাবে উপকৃত হবেন।',
      body_en: 'To permanently resolve monsoon waterlogging and ease chronic congestion, Local Government authorities have authorized a comprehensive BDT 40 crore project. Officials confirmed that ground operations will commence in November and conclude by April 2026, benefiting over 200,000 residents across Wards 1, 2, and 3.',
      image: 'https://images.unsplash.com/photo-1574958269340-fa927503f3dd?w=1000&q=80',
      image_alt_bn: 'সাভারের সড়ক উন্নয়ন পরিকল্পনা মিটিং',
      image_alt_en: 'Savar road expansion coordination meeting',
      category: 'স্থানীয় সংবাদ',
      tags: ['সাভার', 'উন্নয়ন', 'পৌরসভা', 'সড়ক'],
      type: 'news',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Savar',
        municipality: 'সাভার পৌরসভা',
        ward: 'ওয়ার্ড ২'
      },
      author: {
        name_bn: 'কাজী মিজানুর রহমান',
        name_en: 'Kazi Mizanur Rahman',
        role: 'সাভার প্রতিনিধি',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80'
      },
      published_at: '2026-09-08T09:30:00Z',
      updated_at: '2026-09-08T10:15:00Z',
      is_breaking: true,
      is_featured: true,
      is_sponsored: false,
      is_sample: true,
      source_name: 'সাভার পৌরসভা ও প্রকৌশল বিভাগ',
      source_url: 'https://savarmunicipality.gov.bd/notice-40cr',
      views: 1420,
      reading_time_min: 3,
      status: 'published'
    },
    {
      id: 'post-2',
      slug: 'gazipur-farmers-bumper-organic-vegetable-yield',
      title_bn: 'গাজীপুরের শ্রীপুরে বিষমুক্ত নিরাপদ সবজি চাষে বিপ্লব, কৃষকদের মুখে হাসি',
      title_en: 'Safe Organic Vegetable Farming Revolution in Sreepur, Gazipur Delights Farmers',
      excerpt_bn: 'শ্রীপুরের মাওনা ও তেলিহাটি ইউনিয়নে ফেরোমোন ট্র্যাপ ও কেঁচো কম্পোস্ট সার ব্যবহার করে লাউ, করলা ও শসার বাম্পার ফলন হয়েছে।',
      excerpt_en: 'Farmers in Maona and Telihati unions have attained record yields of gourds, bitter gourds, and cucumbers utilizing organic composting.',
      body_bn: 'গাজীপুর জেলার শ্রীপুর উপজেলায় কৃষকেরা রাসায়নিক কীটনাশক পরিহার করে সম্পূর্ণ পরিবেশবান্ধব পদ্ধতিতে সবজি চাষ করে রেকর্ড মুনাফা অর্জন করছেন। কৃষি সম্প্রসারণ অধিদপ্তরের মাঠ পর্যায়ের কর্মকর্তাদের নিবিড় পরামর্শে উপজেলার প্রায় ৫০ একর জমিতে এবার সমন্বিত বালাই দমন ব্যবস্থাপনা (আইপিএম) প্রযুক্তির আওতায় নিরাপদ সবজি উৎপাদন হয়েছে। রাজধানী ঢাকার কাওরান বাজার ও পাইকারি আড়তগুলোতে এসব বিষমুক্ত সবজির ব্যাপক চাহিদা থাকায় কৃষকেরা ভালো দাম পাচ্ছেন।',
      body_en: 'Farmers across Sreepur upazila in Gazipur are harvesting bumper yields and securing lucrative profits by substituting chemical pesticides with Integrated Pest Management (IPM) and organic vermicompost. Dhaka markets are absorbing the produce with a 25% price premium for verified clean agriculture.',
      image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=1000&auto=format&fit=crop&q=80',
      image_alt_bn: 'শ্রীপুরে বিষমুক্ত সবজি ক্ষেত',
      image_alt_en: 'Organic vegetable farm in Sreepur',
      category: 'স্থানীয় সংবাদ',
      tags: ['গাজীপুর', 'শ্রীপুর', 'কৃষি', 'সবজি'],
      type: 'news',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Gazipur',
        upazila: 'Sreepur',
        union: 'মাওনা'
      },
      author: {
        name_bn: 'আসাদুজ্জামান রাসেল',
        name_en: 'Asaduzzaman Russel',
        role: 'গাজীপুর জেলা প্রতিনিধি'
      },
      published_at: '2026-09-08T08:15:00Z',
      updated_at: '2026-09-08T08:15:00Z',
      is_breaking: false,
      is_featured: true,
      is_sponsored: false,
      is_sample: true,
      source_name: 'উপজেলা কৃষি অফিস, শ্রীপুর',
      source_url: 'https://sreepur.gazipur.gov.bd/agriculture',
      views: 980,
      reading_time_min: 4,
      status: 'published'
    },
    {
      id: 'post-3',
      slug: 'chittagong-port-digitization-automation-milestone',
      title_bn: 'চট্টগ্রাম বন্দরে কনটেইনার ছাড়করণে পেপারলেস ডিজিটাল গেইট পাস চালু',
      title_en: 'Chattogram Port Deploys Paperless Automated Digital Gate Pass System',
      excerpt_bn: 'আমদানি-রপ্তানিকারকদের ভোগান্তি ও সময় বাঁচাতে স্বয়ংক্রিয় আরএফআইডি ভিত্তিক গেইটপাস চালু করেছে চট্টগ্রাম বন্দর কর্তৃপক্ষ।',
      excerpt_en: 'To slash turnaround duration and eliminate manual queuing, Chattogram Port Authority has introduced automated RFID gate passes.',
      body_bn: 'দেশের প্রধান সমুদ্রবন্দর চট্টগ্রাম বন্দরে কনটেইনার হ্যান্ডলিং ও খালাস কার্যক্রম শতভাগ ডিজিটাল ও স্বচ্ছ করতে আজ থেকে পেপারলেস স্বয়ংক্রিয় স্মার্ট গেইটপাস ব্যবস্থা সম্পূর্ণ কার্যকর হয়েছে। এর ফলে কাস্টমস ও বন্দর সংক্রান্ত আনুষ্ঠানিকতা মাত্র কয়েক মিনিটে সম্পন্ন হচ্ছে। আমদানি কারকেরা নিজ কার্যালয় থেকেই অনলাইন ভেরিফিকেশনের মাধ্যমে বারকোডসহ ছাড়পত্র ডাউনলোড করতে পারছেন।',
      body_en: 'The countrys primary maritime gateway, Chattogram Port, has officially enacted a paperless automated smart gate pass infrastructure. Clearance procedures that previously mandated multiple physical checkpoints now execute in under three minutes via online verified barcodes.',
      image: 'https://images.unsplash.com/photo-1518623489648-a173ef7824f3?w=1000&q=80',
      image_alt_bn: 'চট্টগ্রাম বন্দর কনটেইনার ইয়ার্ড',
      image_alt_en: 'Chattogram Port container handling yard',
      category: 'জাতীয়',
      tags: ['চট্টগ্রাম', 'বন্দর', 'ডিজিটাল', 'বাণিজ্য'],
      type: 'news',
      location: {
        country: 'Bangladesh',
        division: 'Chittagong',
        district: 'Chittagong',
        upazila: 'Kotwali',
        ward: 'ওয়ার্ড ২০'
      },
      author: {
        name_bn: 'ফারহানা ইসলাম',
        name_en: 'Farhana Islam',
        role: 'বাণিজ্য ও অর্থনীতি প্রতিবেদক'
      },
      published_at: '2026-09-08T07:45:00Z',
      updated_at: '2026-09-08T07:45:00Z',
      is_breaking: false,
      is_featured: false,
      is_sponsored: false,
      is_sample: true,
      source_name: 'চট্টগ্রাম বন্দর কর্তৃপক্ষ (CPA)',
      source_url: 'https://cpa.gov.bd/press-release',
      views: 2150,
      reading_time_min: 3,
      status: 'published'
    },
    {
      id: 'post-4',
      slug: 'sylhet-surma-river-bank-embankment-protection',
      title_bn: 'সিলেটে সুরমা নদীর ভাঙন রোধে স্থায়ী সিসি ব্লক ডাইক নির্মাণের কাজ শুরু',
      title_en: 'Permanent CC Block Embankment Construction Launched to Halt Surma River Erosion in Sylhet',
      excerpt_bn: 'সুরমার তীরে পানি উন্নয়ন বোর্ডের তত্ত্বাবধানে নদী রক্ষা বাঁধ নির্মাণের ফলে তীরবর্তী শতাধিক পরিবার স্বস্তিতে ফিরেছে।',
      excerpt_en: 'Water Development Board has mobilized concrete block embankment fortifications along vulnerable Surma riverbanks.',
      body_bn: 'সিলেট সদর উপজেলার খাদিমনগর ও টুকেরবাজার এলাকায় সুরমা নদীর তীব্র ভাঙন প্রতিরোধে জরুরি ভিত্তিতে আধুনিক রিভেডমেন্ট ও জিওব্যাগসহ কংক্রিট ব্লক স্থাপনের কাজ পুরোদমে এগিয়ে চলছে। স্থানীয় সংসদ সদস্য ও পানি উন্নয়ন বোর্ডের ঊর্ধ্বতন কর্মকর্তারা আজ প্রকল্প এলাকা পরিদর্শন করেন এবং বর্ষার আগেই প্রধান ঝুঁকিপূর্ণ পয়েন্টগুলোতে বাঁধের মজবুতীকরণ নিশ্চিত করার নির্দেশ দেন।',
      body_en: 'Emergency embankment fortifications combining geo-textile revetments and high-strength concrete blocks are in active execution along vulnerable riverbanks in Sylhet Sadar upazila. Local officials inspected critical nodes today to ensure flood-resilient defense before peak precipitation.',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1000&q=80',
      image_alt_bn: 'সুরমা নদী রক্ষা বাঁধ কাজ',
      image_alt_en: 'Surma riverbank reinforcement project',
      category: 'স্থানীয় সংবাদ',
      tags: ['সিলেট', 'সুরমা নদী', 'পানি উন্নয়ন বোর্ড', 'বাঁধ'],
      type: 'news',
      location: {
        country: 'Bangladesh',
        division: 'Sylhet',
        district: 'Sylhet',
        upazila: 'Sylhet Sadar',
        union: 'খাদিমনগর'
      },
      author: {
        name_bn: 'তারেক মাহমুদ',
        name_en: 'Tarek Mahmud',
        role: 'সিলেট ব্যুরো প্রধান'
      },
      published_at: '2026-09-07T16:20:00Z',
      updated_at: '2026-09-07T16:20:00Z',
      is_breaking: false,
      is_featured: false,
      is_sponsored: false,
      is_sample: true,
      source_name: 'বাংলাদেশ পানি উন্নয়ন বোর্ড (পাউবো)',
      source_url: 'https://bwdb.gov.bd/sylhet-surma-update',
      views: 730,
      reading_time_min: 3,
      status: 'published'
    },
    {
      id: 'post-5',
      slug: 'global-green-climate-summit-pledge',
      title_bn: 'বৈশ্বিক জলবায়ু সম্মেলনে উপকূলীয় এলাকার পুনর্বাসনে আন্তর্জাতিক তহবিলের ঘোষণা',
      title_en: 'International Climate Summit Pledges Global Adaptation Fund for Coastal Vulnerability',
      excerpt_bn: 'আন্তর্জাতিক ফোরামে ঝুঁকিপূর্ণ উপকূলবর্তী জনগোষ্ঠীর সুরক্ষায় নতুন নবায়নযোগ্য জ্বালানি ও সাইক্লোন শেল্টার তহবিলের প্রতিশ্রুতি।',
      excerpt_en: 'World leaders and multilateral agencies have ratified an emergency adaptation fund targeted at vulnerable deltaic regions.',
      body_bn: 'সুইজারল্যান্ডের জেনেভায় অনুষ্ঠিত আন্তর্জাতিক জলবায়ু সম্মেলনে বৈশ্বিক উষ্ণায়নের প্রভাবে ক্ষতিগ্রস্ত উপকূলীয় অঞ্চলের অবকাঠামো সুরক্ষা এবং পরিবেশবান্ধব কৃষির বিস্তারে বিশেষ আর্থিক বরাদ্দের ঘোষণা দেওয়া হয়েছে। প্রতিনিধি দলের সদস্যরা উল্লেখ করেন, উপকূলীয় জেলাগুলোতে দুর্যোগ সহনশীল বেড়িবাঁধ ও বিশুদ্ধ সুপেয় পানির প্ল্যান্ট নির্মাণে এ তহবিল ভূমিকা রাখবে।',
      body_en: 'Delegates at the international climate summit in Geneva have affirmed substantial financial tranches aimed at coastal defense structures, salinity-tolerant agro-practices, and community potable water treatment stations in climate-affected river deltas.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&q=80',
      image_alt_bn: 'জলবায়ু সম্মেলন অধিবেশন',
      image_alt_en: 'Global climate symposium plenary session',
      category: 'আন্তর্জাতিক',
      tags: ['আন্তর্জাতিক', 'জলবায়ু', 'পরিবেশ', 'তহবিল'],
      type: 'news',
      location: {
        country: 'Global',
        division: 'International',
        district: 'Geneva',
        upazila: 'UN HQ'
      },
      author: {
        name_bn: 'ডেস্ক রিপোর্ট',
        name_en: 'Desk Report',
        role: 'আন্তর্জাতিক বিভাগ'
      },
      published_at: '2026-09-07T14:10:00Z',
      updated_at: '2026-09-07T14:10:00Z',
      is_breaking: false,
      is_featured: false,
      is_sponsored: false,
      is_sample: true,
      source_name: 'জাতিসংঘ পরিবেশ কর্মসূচি (UNEP)',
      source_url: 'https://unep.org/news-and-stories/story/climate-adaptation-2026',
      views: 1120,
      reading_time_min: 3,
      status: 'published'
    }
  ],
  local_info: [
    {
      id: 'info-1',
      slug: 'savar-trade-license-renewal-camp-2026',
      category: 'notice',
      title_bn: 'সাভার পৌরসভা: ২০২৬-২৭ অর্থবছরের হোল্ডিং ট্যাক্স ও ট্রেড লাইসেন্স নবায়ন ক্যাম্প',
      title_en: 'Savar Municipality: Holding Tax & Trade License Renewal Outreach Camp 2026',
      details_bn: 'সাভার পৌরসভার নাগরিক ও ব্যবসায়ীদের সুবিধার জন্য ১ থেকে ৯ নং ওয়ার্ডে পর্যায়ক্রমে বিশেষ ক্যাম্পেইন পরিচালিত হচ্ছে। ক্যাম্প চলাকালীন ১৫% সারচার্জ মওকুফ সুবিধা মিলবে। প্রয়োজনীয় কাগজপত্র: পূর্ববর্তী ট্যাক্স রসিদ, জাতীয় পরিচয়পত্রের কপি ও সাম্প্রতিক ছবি।',
      details_en: 'Savar Municipality is convening dedicated one-stop booths across Wards 1 through 9. A 15% surcharge waiver is granted during this promotional period. Required documents: prior receipt, NID photocopy, and passport-size photographs.',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Savar',
        municipality: 'সাভার পৌরসভা',
        address_bn: 'পৌরসভা ভবন প্রাঙ্গণ ও ওয়ার্ড কাউন্সিলর অফিসসমূহ',
        address_en: 'Municipality Premises and Ward Councilor Offices'
      },
      contact_phone: '+880 2-7742111',
      contact_email: 'tax@savarmunicipality.gov.bd',
      map_url: 'https://maps.google.com/?q=Savar+Municipality',
      timing_bn: 'প্রতিদিন সকাল ৯:০০ টা হতে বিকাল ৪:০০ টা (শুক্রবার বন্ধ)',
      timing_en: 'Daily 9:00 AM to 4:00 PM (Closed on Friday)',
      is_verified: true,
      extra_data: {
        ref_no: 'SAV-POURO-2026/TAX-88',
        fee_structure: 'ব্যবসায়ের ধরন অনুযায়ী সরকারি গেজেট মোতাবেক'
      },
      last_updated: '2026-09-08T06:00:00Z',
      views: 640,
      status: 'published',
      is_sample: true
    },
    {
      id: 'info-2',
      slug: 'dr-tanvir-ahmed-cardiologist-mirpur',
      category: 'doctor',
      title_bn: 'ডা. তানভীর আহমেদ (এমবিবিএস, এফসিপিএস - হৃদরোগ ও মেডিসিন বিশেষজ্ঞ)',
      title_en: 'Dr. Tanvir Ahmed (MBBS, FCPS - Cardiologist & Medicine Specialist)',
      details_bn: 'জাতীয় হৃদরোগ ইনস্টিটিউটের প্রাক্তন কনসালটেন্ট। উচ্চ রক্তচাপ, হৃদস্পন্দন সমস্যা, এনজিওগ্রাম পরামর্শ ও বুক ব্যথার নির্ভরযোগ্য চিকিৎসা প্রদান করেন। চেম্বারে ইসিজি ও ইকো-কার্ডিওগ্রাফি সুবিধা রয়েছে।',
      details_en: 'Former Consultant, National Institute of Cardiovascular Diseases. Specializes in hypertension, cardiac rhythm management, and coronary diagnostics. In-house ECG and 2D Echocardiography available.',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Mirpur',
        ward: 'ওয়ার্ড ১০',
        address_bn: 'মিরপুর হার্ট কেয়ার অ্যান্ড ডায়াগনস্টিক, গোলচত্বর সংলগ্ন, ঢাকা-১২১৬',
        address_en: 'Mirpur Heart Care & Diagnostics, Near Circle-10, Dhaka-1216'
      },
      contact_phone: '+880 1819-123456',
      contact_email: 'appointment@mirpurheartcare.com',
      map_url: 'https://maps.google.com/?q=Mirpur+10+Dhaka',
      timing_bn: 'শনিবার হতে বৃহস্পতিবার: বিকাল ৫:০০ - রাত ৯:০০',
      timing_en: 'Sat to Thu: 5:00 PM - 9:00 PM',
      is_verified: true,
      extra_data: {
        specialty: 'হৃদরোগ ও মেডিসিন (Cardiology & Internal Medicine)',
        hospital: 'মিরপুর হার্ট কেয়ার সেন্টার',
        bmdc_reg: 'A-54219',
        fee: '৮০০ টাকা (নতুন রোগী), ৫০০ টাকা (পুরাতন)'
      },
      last_updated: '2026-09-07T12:00:00Z',
      views: 1820,
      status: 'published',
      is_sample: true
    },
    {
      id: 'info-3',
      slug: 'dhaka-karwan-bazar-daily-essential-prices',
      category: 'market',
      title_bn: 'আজকের বাজার দর: নিত্যপ্রয়োজনীয় পণ্যের পাইকারি ও খুচরা মূল্য তালিকা',
      title_en: 'Daily Market Commodity Price Index: Wholesale & Retail Benchmark',
      details_bn: 'কৃষি বিপণন অধিদপ্তর ও স্থানীয় বাজার মনিটরিং কমিটি কর্তৃক নির্ধারিত নিত্যপণ্যের আজ সকালের বাজার পরিস্থিতি। শাকসবজির সরবরাহ স্বাভাবিক থাকায় কাঁচা মরিচ ও পেঁয়াজের দর স্থিতিশীল রয়েছে।',
      details_en: 'Department of Agricultural Marketing daily essential commodity retail benchmark prices across metropolitan and upazila wholesale hubs.',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Dhanmondi',
        address_bn: 'কারওয়ান বাজার পাইকারি আড়ত ও মিরপুর কাঁচাবাজার',
        address_en: 'Karwan Bazar Wholesale Hub & Mirpur Kitchen Markets'
      },
      contact_phone: '+880 2-8181000',
      timing_bn: 'সকাল ৬:০০ হতে রাত ১০:০০',
      timing_en: '6:00 AM to 10:00 PM Daily',
      is_verified: true,
      extra_data: {
        items: [
          { name_bn: 'মিনিকেট চাল (কেজি)', name_en: 'Miniket Rice (kg)', price: '৬৮ - ৭২ ৳', trend: 'stable' },
          { name_bn: 'নাজিরশাইল চাল (কেজি)', name_en: 'Nazirshail Rice (kg)', price: '৭৫ - ৮০ ৳', trend: 'up' },
          { name_bn: 'সয়াবিন তেল (১ লিটার বোতল)', name_en: 'Soybean Oil (1L)', price: '১৭৫ ৳', trend: 'down' },
          { name_bn: 'দেশি পেঁয়াজ (কেজি)', name_en: 'Local Onion (kg)', price: '১১০ - ১২০ ৳', trend: 'down' },
          { name_bn: 'আলু (ডায়মন্ড, কেজি)', name_en: 'Potato (kg)', price: '৫৫ - ৬০ ৳', trend: 'stable' },
          { name_bn: 'ব্রয়লার মুরগি (কেজি)', name_en: 'Broiler Chicken (kg)', price: '১৮০ - ১৯০ ৳', trend: 'stable' },
          { name_bn: 'ফার্মের ডিম (হালি)', name_en: 'Farm Eggs (4 pcs)', price: '৫২ - ৫৫ ৳', trend: 'up' },
          { name_bn: 'কাঁচা মরিচ (কেজি)', name_en: 'Green Chili (kg)', price: '১৬০ - ১৮০ ৳', trend: 'down' }
        ]
      },
      last_updated: '2026-09-08T05:30:00Z',
      views: 3410,
      status: 'published',
      is_sample: true
    },
    {
      id: 'info-4',
      slug: 'dhaka-metropolitan-emergency-hotlines',
      category: 'emergency',
      title_bn: 'জরুরি সেবা ও হটলাইন নম্বর (পুলিশ, ফায়ার সার্ভিস, অ্যাম্বুলেন্স, বিদ্যুৎ)',
      title_en: 'Emergency Public Service Hotlines (Police, Fire, Ambulance, Utilities)',
      details_bn: 'যেকোনো বিপদে বা দুর্যোগে তাৎক্ষণিক সহায়তা পেতে সংশ্লিষ্ট সরকারি ও জরুরি সেবা সংস্থাগুলোর ২৪ ঘণ্টা খোলা থাকা দায়িত্বপ্রাপ্ত কন্ট্রোল রুম নম্বরসমূহ।',
      details_en: '24/7 verified emergency numbers for rapid response during accidents, civil defense, fires, and utility blackouts.',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'All',
        address_bn: 'ঢাকা ও আশেপাশের জেলাসমূহ',
        address_en: 'Dhaka Metropolitan & Suburbs'
      },
      contact_phone: '999',
      is_verified: true,
      extra_data: {
        contacts: [
          { label_bn: 'জাতীয় জরুরি সেবা (পুলিশ, ফায়ার, এ্যাম্বুলেন্স)', label_en: 'National Emergency Toll-free', number: '999' },
          { label_bn: 'নারী ও শিশু নির্যাতন প্রতিরোধ সেল', label_en: 'Violence Against Women Helpline', number: '109' },
          { label_bn: 'দুদক অভিযোগ হটলাইন', label_en: 'Anti-Corruption Commission Helpline', number: '106' },
          { label_bn: 'ফায়ার সার্ভিস সেন্ট্রাল কন্ট্রোল রুম', label_en: 'Fire Service Central Command', number: '+880 2-223355555' },
          { label_bn: 'ঢাকা মেডিকেল কলেজ হাসপাতাল এ্যাম্বুলেন্স', label_en: 'DMCH Emergency Ambulance', number: '+880 2-55165088' },
          { label_bn: 'ডিপিডিসি বিদ্যুৎ অভিযোগ (২৪ ঘণ্টা)', label_en: 'DPDC Power Helpline', number: '16116' },
          { label_bn: 'ওয়াসা সুপেয় পানি অভিযোগ', label_en: 'WASA Water Hotline', number: '16162' }
        ]
      },
      last_updated: '2026-09-08T00:00:00Z',
      views: 4210,
      status: 'published',
      is_sample: true
    },
    {
      id: 'info-5',
      slug: 'savar-voluntary-blood-donors-registry',
      category: 'blood',
      title_bn: 'সাভার ও ধামরাই স্বেচ্ছাসেবী রক্তদাতা নেটওয়ার্ক তালিকা',
      title_en: 'Savar & Dhamrai Voluntary Blood Donor Community Directory',
      details_bn: 'জরুরি রক্তের প্রয়োজনে রক্তের গ্রুপ অনুযায়ী স্থানীয় ভলান্টিয়ারদের সাথে সরাসরি যোগাযোগ করুন। রক্ত দেওয়ার নুন্যতম ব্যবধান ৩ মাস। রোগমুক্ত ও সুস্থ স্বেচ্ছাসেবীদের যাচাইকৃত তালিকা।',
      details_en: 'Verified community voluntary blood donor network sorted by ABO blood groups for emergency surgeries and transfusions.',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Savar',
        address_bn: 'সাভার পৌরসভা ও আশুলিয়া এলাকা',
        address_en: 'Savar Municipality & Ashulia Zone'
      },
      contact_phone: '+880 1711-234567',
      timing_bn: 'জরুরি প্রয়োজনে ২৪ ঘণ্টা খোলা',
      timing_en: '24/7 On Emergency Call',
      is_verified: true,
      extra_data: {
        donors: [
          { name: 'আরিফুল ইসলাম', group: 'O+', phone: '01712-345678', location: 'সাভার বাজার', last_donation: '2026-05-10' },
          { name: 'শামীমা আক্তার', group: 'A+', phone: '01819-876543', location: 'ধামরাই সদর', last_donation: '2026-04-12' },
          { name: 'রাকিবুল হাসান', group: 'B+', phone: '01911-554433', location: 'আশুলিয়া', last_donation: '2026-06-01' },
          { name: 'তানজিদ আহমেদ', group: 'AB+', phone: '01612-998877', location: 'মিরপুর ১২', last_donation: '2026-03-20' },
          { name: 'নাজমুল হুদা', group: 'O-', phone: '01552-112233', location: 'সাভার রেডিও কলোনি', last_donation: '2026-05-28' },
          { name: 'ফারজানা ইয়াসমিন', group: 'B-', phone: '01733-445566', location: 'আমিনবাজার', last_donation: '2026-04-30' }
        ]
      },
      last_updated: '2026-09-07T18:00:00Z',
      views: 2950,
      status: 'published',
      is_sample: true
    },
    {
      id: 'info-6',
      slug: 'dhaka-interdistrict-bus-train-launch-schedule',
      category: 'transport',
      title_bn: 'ঢাকা হতে সিলেট, চট্টগ্রাম ও উত্তরবঙ্গগামী ট্রেন ও বাসের সময়সূচি',
      title_en: 'Dhaka Inter-District Express Train & Coach Departure Timetable',
      details_bn: 'কমলাপুর রেলওয়ে স্টেশন এবং গাবতলী ও সায়েদাবাদ আন্তঃজেলা বাস টার্মিনাল হতে নিয়মিত ছেড়ে যাওয়া পরিবহন সমূহের সর্বশেষ ভেরিফায়েড সময়সূচি ও টিকিট কাউন্টার তথ্য।',
      details_en: 'Current schedule for intercity express trains and coaches embarking from Kamalapur, Gabtoli, and Sayedabad transit hubs.',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'All',
        address_bn: 'কমলাপুর রেলওয়ে স্টেশন ও গাবতলী টার্মিনাল',
        address_en: 'Kamalapur Railway Station & Gabtoli Bus Terminal'
      },
      contact_phone: '+880 2-9358634',
      is_verified: true,
      extra_data: {
        routes: [
          { service: 'পারাবত এক্সপ্রেস (ট্রেন)', from: 'ঢাকা (কমলাপুর)', to: 'সিলেট', time: 'সকাল ০৬:২০', type: 'আন্তঃনগর ট্রেন' },
          { service: 'সুবর্ণ এক্সপ্রেস (ট্রেন)', from: 'ঢাকা (কমলাপুর)', to: 'চট্টগ্রাম', time: 'বিকাল ০৪:৩০', type: 'বিরতিহীন ট্রেন' },
          { service: 'একতা এক্সপ্রেস (ট্রেন)', from: 'ঢাকা (কমলাপুর)', to: 'পঞ্চগড়/দিনাজপুর', time: 'সকাল ১০:১৫', type: 'আন্তঃনগর ট্রেন' },
          { service: 'হানিফ এন্টারপ্রাইজ (এসি বাস)', from: 'গাবতলী', to: 'রাজশাহী/বগুড়া', time: 'প্রতি ৩০ মিনিট পর পর', type: 'হাইডেক এসি বাস' },
          { service: 'গ্রীন লাইন (স্ক্যানিয়া এসি)', from: 'সায়েদাবাদ', to: 'কক্সবাজার', time: 'রাত ১০:০০ ও ১১:০০', type: 'প্রিমিয়াম এসি বাস' },
          { service: 'এমভি কর্ণফুলী লঞ্চ', from: 'সদরঘাট', to: 'বরিশাল', time: 'রাত ০৯:০০', type: 'ডাবল ডেকার যাত্রীবাহী লঞ্চ' }
        ]
      },
      last_updated: '2026-09-08T04:00:00Z',
      views: 1980,
      status: 'published',
      is_sample: true
    },
    {
      id: 'info-7',
      slug: 'gazipur-palli-bidyut-samiti-recruitment-2026',
      category: 'job',
      title_bn: 'গাজীপুর পল্লী বিদ্যুৎ সমিতি-১: লাইন টেকনিশিয়ান ও ডাটা এন্ট্রি অপারেটর নিয়োগ',
      title_en: 'Gazipur Palli Bidyut Samiti-1: Line Technician & Data Operator Vacancy',
      details_bn: 'গাজীপুর পল্লী বিদ্যুৎ সমিতি-১ এর অধীনে স্থায়ী শূন্যপদে জনবল নিয়োগের নিমিত্তে প্রকৃত বাংলাদেশি নাগরিকদের নিকট হতে অনলাইনে আবেদন আহ্বান করা হচ্ছে। পদসংখ্যা: ২৫ জন। শিক্ষাগত যোগ্যতা: এসএসসি/এইচএসসি পাস। আবেদনের শেষ তারিখ: ৩০ সেপ্টেম্বর ২০২৬।',
      details_en: 'Official recruitment circular for Gazipur PBS-1 for permanent technical positions. Total vacancies: 25. Minimum criteria: SSC/HSC. Deadline: Sep 30, 2026.',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Gazipur',
        upazila: 'Kaliakair',
        address_bn: 'পল্লী বিদ্যুৎ সমিতি-১ সদর দপ্তর, কালিয়াকৈর, গাজীপুর',
        address_en: 'Palli Bidyut Samiti-1 HQ, Kaliakair, Gazipur'
      },
      contact_phone: '+880 2-9205566',
      contact_email: 'recruitment@pbs1gazipur.gov.bd',
      map_url: 'https://maps.google.com/?q=Kaliakair+Gazipur',
      timing_bn: 'আবেদনের শেষ সময়: বিকাল ৫:০০ টা',
      timing_en: 'Application Closes at 5:00 PM',
      is_verified: true,
      extra_data: {
        vacancies: 25,
        deadline: '2026-09-30',
        fee: '২০০ টাকা (টেলিটক সার্ভিস)',
        circular_pdf: 'https://pbs1.gazipur.gov.bd/circular-2026.pdf'
      },
      last_updated: '2026-09-08T02:00:00Z',
      views: 5210,
      status: 'published',
      is_sample: true
    },
    {
      id: 'info-8',
      slug: 'lost-bag-with-educational-documents-mirpur',
      category: 'lost_found',
      title_bn: 'জরুরি হারানো বিজ্ঞপ্তি: মিরপুর ১০ নম্বরে প্রয়োজনীয় সনদসহ কালো রঙের ফাইল ব্যাগ নিখোঁজ',
      title_en: 'Lost & Found Notice: Black Document Bag with Certificates Missing in Mirpur 10',
      details_bn: 'গতকাল দুপুর ২টায় মিরপুর ১০ নম্বর গোলচত্বর থেকে রোকেয়া সরণি যাওয়ার পথে সিএনজিতে একটি কালো লেদার ফাইল ভুলে রেখে যাওয়া হয়েছে। ফাইলে এস.এস.সি, এইচ.এস.সি সনদপত্র ও জাতীয় পরিচয়পত্র রয়েছে। কোনো সহৃদয়বান ব্যক্তি পেয়ে থাকলে অবিলম্বে নিচের নম্বরে যোগাযোগের অনুরোধ রইল। সন্ধানদাতাকে যথাযথ পুরস্কার প্রদান করা হবে। (মিরপুর মডেল থানা জিডি নং: ৪১২/২৬)।',
      details_en: 'A black leather portfolio carrying original SSC, HSC educational certificates and NID was accidentally left inside a CNG auto-rickshaw departing Mirpur 10. General Diary filed at Mirpur Model Thana (GD 412/26). Reward offered for return.',
      location: {
        country: 'Bangladesh',
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Mirpur',
        ward: 'ওয়ার্ড ১০',
        address_bn: 'মিরপুর ১০ গোলচত্বর ট্রাফিক বক্স সংলগ্ন',
        address_en: 'Mirpur 10 Circle Traffic Box Area'
      },
      contact_phone: '+880 1912-998811',
      contact_email: 'finder@elakalens.local',
      timing_bn: 'যেকোনো সময় কল করা যাবে',
      timing_en: 'Available 24/7',
      is_verified: true,
      extra_data: {
        status: 'হারানো (Lost)',
        reward: 'উপযুক্ত আর্থিক পুরস্কার ও কৃতজ্ঞতা'
      },
      last_updated: '2026-09-07T19:00:00Z',
      views: 1140,
      status: 'published',
      is_sample: true
    }
  ],
  businesses: [
    {
      id: 'biz-1',
      name_bn: 'সাভার ডিজিটাল কম্পিউটার অ্যান্ড আইটি ট্রেনিং ইনস্টিটিউট',
      name_en: 'Savar Digital IT Training Institute',
      category_bn: 'আইটি ও ফ্রিল্যান্সিং প্রশিক্ষণ',
      category_en: 'IT & Freelancing Training',
      phone: '+880 1712-445566',
      address_bn: 'সিটি প্লাজা (৩য় তলা), সাভার বাজার বাসস্ট্যান্ড, সাভার, ঢাকা',
      address_en: 'City Plaza (3rd Floor), Savar Bus Stand, Dhaka',
      location: {
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Savar'
      },
      map_url: 'https://maps.google.com/?q=Savar+Bus+Stand',
      image_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
      description_bn: 'বাংলাদেশ কারিগরি শিক্ষা বোর্ড অনুমোদিত কম্পিউটার অফিস অ্যাপ্লিকেশন, গ্রাফিক্স ডিজাইন ও ওয়েব ডেভেলপমেন্ট কোর্স। অভিজ্ঞ প্রশিক্ষক ও আধুনিক ল্যাব সুবিধা।',
      description_en: 'BTEB certified training center offering Professional Graphic Design, Web Development, and Office Applications.',
      package_type: 'sponsored',
      expiry_date: '2026-12-31',
      payment_status: 'paid',
      is_homepage_featured: true
    },
    {
      id: 'biz-2',
      name_bn: 'মদিনা ফার্মেসি ও সার্জিক্যাল স্টোর',
      name_en: 'Madina Pharmacy & Surgical Store',
      category_bn: 'ওষুধ ও স্বাস্থ্যসেবা',
      category_en: 'Pharmacy & Healthcare',
      phone: '+880 1819-998877',
      address_bn: 'হাউস নং ৪৫, রোড নং ৩, ধানমন্ডি, ঢাকা',
      address_en: 'House 45, Road 3, Dhanmondi, Dhaka',
      location: {
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Dhanmondi'
      },
      map_url: 'https://maps.google.com/?q=Dhanmondi+Road+3',
      image_url: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=80',
      description_bn: 'সকল প্রকার দেশি ও বিদেশি জীবনরক্ষাকারী জেনুইন ওষুধ, ইনসুলিন ও সার্জিক্যাল পণ্যের নির্ভরযোগ্য প্রতিষ্ঠান। জরুরি হোম ডেলিভারি সেবা রয়েছে।',
      description_en: 'Verified authentic prescription medicines, cold-chain insulin, and orthopedic supports with round-the-clock delivery.',
      package_type: 'featured',
      expiry_date: '2026-11-30',
      payment_status: 'paid',
      is_homepage_featured: true
    },
    {
      id: 'biz-3',
      name_bn: 'গ্রিনল্যান্ড এগ্রো অ্যান্ড পোল্ট্রি ফিড সেন্টার',
      name_en: 'Greenland Agro & Poultry Feed Center',
      category_bn: 'কৃষি ও পোল্ট্রি সামগ্রী',
      category_en: 'Agriculture & Poultry Supplies',
      phone: '+880 1718-223344',
      address_bn: 'মাওনা চৌরাস্তা বাজার, শ্রীপুর, গাজীপুর',
      address_en: 'Maona Chowrasta, Sreepur, Gazipur',
      location: {
        division: 'Dhaka',
        district: 'Gazipur',
        upazila: 'Sreepur'
      },
      map_url: 'https://maps.google.com/?q=Maona+Sreepur',
      image_url: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=800&q=80',
      description_bn: 'উন্নত জাতের বীজ, জৈব সার, পোল্ট্রি ও ডেইরি ফিড এবং খামার ব্যবস্থাপনায় বিশেষজ্ঞ পরামর্শদাতা।',
      description_en: 'Suppliers of premium agricultural seeds, organic fertilizers, livestock nutrition and expert consultation.',
      package_type: 'free',
      expiry_date: '2026-10-31',
      payment_status: 'free',
      is_homepage_featured: false
    }
  ],
  ads: {
    google_adsense: {
      enabled: false,
      client_id: '',
      auto_ads: false,
      test_mode: true
    },
    popunder: {
      enabled: false,
      code: '<!-- Adsterra Popunder Script Placeholder -->'
    },
    social_bar: {
      enabled: false,
      code: '<!-- Adsterra Social Bar Script Placeholder -->'
    },
    banner_728: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: '',
      local_sponsor: {
        title: 'সাভার ডিজিটাল আইটি ট্রেনিং - বিশেষ ২০% ছাড় চলছে',
        image_url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&q=80',
        link: 'https://elakalens.local/?biz=biz-1',
        start_date: '2026-09-01',
        end_date: '2026-10-31'
      }
    },
    featured_bottom: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: '',
      local_sponsor: {
        title: 'স্বপ্ননীড় আবাসন প্রকল্প - সাভার ও গাজীপুরে সহজ কিস্তিতে প্লট বুকিং',
        image_url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
        link: 'https://elakalens.local/extra?page=advertise',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    sidebar_300: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'rectangle',
      adsterra_format: '300x250',
      code: '',
      local_sponsor: {
        title: 'মদিনা ফার্মেসি - ২৪ ঘণ্টা জরুরি ওষুধ সরবরাহ',
        image_url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80',
        link: 'https://elakalens.local/?biz=biz-2',
        start_date: '2026-09-01',
        end_date: '2026-10-31'
      }
    },
    sidebar_secondary: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'rectangle',
      adsterra_format: '300x250',
      code: '',
      local_sponsor: {
        title: 'ইসলামীয়া চক্ষু হাসপাতাল ও ফ্যাকো সেন্টার - আধুনিক লেন্স সংযোজন',
        image_url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80',
        link: 'https://elakalens.local/extra?page=advertise',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    portal_left_sidebar: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'vertical',
      adsterra_format: '160x600',
      code: '',
      local_sponsor: {
        title: 'লোকাল ব্র্যান্ড প্রচার - বাম সাইডবার (160x600)',
        image_url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&q=80',
        link: 'https://elakalens.local/extra?page=advertise',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    portal_right_sidebar: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'vertical',
      adsterra_format: '160x600',
      code: '',
      local_sponsor: {
        title: 'বিশেষ স্পন্সর প্যানেল - ডান সাইডবার (160x600)',
        image_url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&q=80',
        link: 'https://elakalens.local/extra?page=advertise',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    news_grid_middle: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: '',
      local_sponsor: {
        title: 'দেশবন্ধু সোলার ও আইপিএস - লোডশেডিং মুক্ত ঘর ও অফিস সমাধান',
        image_url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80',
        link: 'https://elakalens.local/extra?page=advertise',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    in_article: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: '',
      local_sponsor: {
        title: 'প্রাইম ডিজিটাল ডায়াগনস্টিক সেন্টার - বিশেষ ছাড়ে ল্যাব টেস্ট',
        image_url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000&q=80',
        link: 'https://elakalens.local/?biz=biz-3',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    article_bottom: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: '',
      local_sponsor: {
        title: 'বিজয় একাডেমি ও আইটি সেন্টার - ভর্তি চলছে (নতুন ব্যাচ)',
        image_url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80',
        link: 'https://elakalens.local/extra?page=advertise',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    home_middle: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: '',
      local_sponsor: {
        title: 'গ্রিনল্যান্ড এগ্রো অ্যান্ড নার্সারি - উন্নত জাতের চারা ও কৃষি পরামর্শ',
        image_url: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=1200&q=80',
        link: 'https://elakalens.local/?biz=biz-4',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    local_info_top: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: '',
      local_sponsor: {
        title: 'সোনার বাংলা সুপার বাস সার্ভিস - ঢাকা-উত্তরবঙ্গ আরামদায়ক যাত্রা',
        image_url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&q=80',
        link: 'https://elakalens.local/?biz=biz-5',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    footer_banner: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: '',
      local_sponsor: {
        title: 'এলাকালেন্সে বিজ্ঞাপন দিন - সাশ্রয়ী মূল্যে আপনার ব্যবসার প্রসার ঘটান',
        image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        link: 'https://elakalens.local/extra?page=advertise',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    bottom_sticky: {
      enabled: true,
      ad_provider: 'local',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: '',
      local_sponsor: {
        title: 'স্পেশাল অফার: এলাকালেন্স লোকাল বিজনেস প্রমোশনে ৩০% ডিসকাউন্ট চলছে!',
        image_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80',
        link: 'https://elakalens.local/extra?page=advertise',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    native_banner: {
      enabled: false,
      ad_provider: 'adsterra',
      adsterra_format: 'native',
      code: ''
    }
  },
  comments: [
    {
      id: 'comm-1',
      post_id: 'post-1',
      author_name: 'আব্দুল কাদের (সাভার বাসিন্দা)',
      comment: 'সাভার পৌরসভার এই ড্রেনেজ উদ্যোগ সত্যিই প্রশংসনীয়। বর্ষায় যেন আর রাস্তায় নোংরা পানি জমে না থাকে সেদিকে কড়া নজরদারির আহ্বান জানাচ্ছি।',
      created_at: '2026-09-08T10:00:00Z',
      status: 'approved'
    },
    {
      id: 'comm-2',
      post_id: 'post-1',
      author_name: 'তাহমিনা বেগম',
      comment: '১ নং ওয়ার্ডের কাঁচাবাজার সংলগ্ন ড্রেনটির কাজ অগ্রাধিকার ভিত্তিতে দ্রুত করা উচিত।',
      created_at: '2026-09-08T10:45:00Z',
      status: 'approved'
    }
  ],
  n8n_inbox: [
    {
      id: 'n8n-item-1',
      received_at: '2026-09-08T06:10:00Z',
      title_bn: 'বগুড়া শহরের ফতেহ আলী বাজারে নতুন পাবলিক টয়লেট ও স্যানিটেশন কমপ্লেক্স উদ্বোধন',
      title_en: 'New Public Sanitation Complex Inaugurated at Fateh Ali Market in Bogura',
      excerpt_bn: 'ব্যবসায়ী ও সাধারণ ক্রেতাদের স্বাস্থ্যসম্মত সুবিধা নিশ্চিত করতে আধুনিক পাবলিক স্যানিটেশন কমপ্লেক্স চালু হয়েছে।',
      body_bn: 'বগুড়া পৌরসভার উদ্যোগে শহরের অন্যতম ব্যস্ত ফতেহ আলী কাঁচাবাজারে নারী ও পুরুষদের জন্য পৃথক প্রবেশদ্বারসহ আধুনিক ওয়াশ কমপ্লেক্সের উদ্বোধন করা হয়েছে। এতে বিশুদ্ধ খাবার পানি ও প্রতিবন্ধীদের বিশেষ প্রবেশাধিকারের ব্যবস্থা রয়েছে।',
      category: 'স্থানীয় সংবাদ',
      type: 'news',
      tags: ['বগুড়া', 'পৌরসভা', 'স্যানিটেশন'],
      image: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?w=800&q=80',
      source: 'বগুড়া পৌরসভা বার্তা',
      country: 'Bangladesh',
      division: 'Rajshahi',
      district: 'Bogura',
      upazila: 'Bogura Sadar',
      status: 'draft'
    }
  ],
  ad_proposals: [],
  community_requests: [
    {
      id: 'creq-sample-1',
      category: 'blood',
      title: 'জরুরি O+ (ও পজিটিভ) রক্তদাতা — সাভার ও আশুলিয়া এলাকা',
      details: 'যেকোনো জরুরি অপারেশন বা রোগীর প্রয়োজনে সাভার এনাম মেডিকেল ও আশেপাশের হাসপাতালে রক্ত দিতে প্রস্তুত।',
      applicant_name: 'তানভীর আহমেদ',
      phone: '01711000222',
      location: {
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Savar',
        municipality: 'সাভার পৌরসভা',
        ward: 'ওয়ার্ড ৩'
      },
      blood_group: 'O+',
      status: 'approved',
      created_at: '2026-11-17T09:30:00Z',
      reviewed_at: '2026-11-17T10:00:00Z'
    },
    {
      id: 'creq-sample-2',
      category: 'house_rent',
      title: 'মিরপুর ১০ গোলচত্বরের পাশে ২ বেডরুমের ফ্যামিলি বাসা ভাড়া হবে',
      details: 'নিরিবিলি পরিবেশে ৪র্থ তলায় ২টি বেডরুম, ২টি বাথরুম, ডাইনিং ও গ্যাস-পানি-লিফট সুবিধাসহ ফ্ল্যাট ভাড়া দেওয়া হবে।',
      applicant_name: 'কামরুল ইসলাম',
      phone: '01812000333',
      location: {
        division: 'Dhaka',
        district: 'Dhaka',
        upazila: 'Mirpur'
      },
      price_or_rent: '৳ ১৬,৫০০ / মাস',
      status: 'approved',
      created_at: '2026-11-17T11:15:00Z',
      reviewed_at: '2026-11-17T11:45:00Z'
    },
    {
      id: 'creq-sample-3',
      category: 'lost_found',
      title: 'জাতীয় পরিচয়পত্র (NID) ও ড্রাইভিং লাইসেন্সসহ মানিব্যাগ পাওয়া গেছে',
      details: 'গাজীপুর চৌরাস্তা বাসস্ট্যান্ড সংলগ্ন এলাকায় আজ সকালে একটি কালো রঙের মানিব্যাগ পাওয়া গেছে। উপযুক্ত প্রমাণ সাপেক্ষে সংগ্রহ করুন।',
      applicant_name: 'রফিকুল ইসলাম',
      phone: '01913000444',
      location: {
        division: 'Dhaka',
        district: 'Gazipur',
        upazila: 'Gazipur Sadar'
      },
      lost_found_type: 'found',
      status: 'pending',
      created_at: '2026-11-18T04:15:00Z'
    }
  ],
  staff_users: [
    {
      id: 'staff-1',
      name: 'Super Admin',
      email: 'admin@elakalens.local',
      password: 'admin123',
      role: 'Super Admin',
      is_custom_role: false,
      status: 'active',
      created_at: '2026-09-01T08:00:00Z'
    },
    {
      id: 'staff-2',
      name: 'Editor Kabir',
      email: 'kabir.editor@elakalens.local',
      password: 'editor123',
      role: 'Editor',
      is_custom_role: false,
      status: 'active',
      created_at: '2026-09-05T10:00:00Z'
    },
    {
      id: 'staff-3',
      name: 'Reporter Rana',
      email: 'rana.reporter@elakalens.local',
      password: 'reporter123',
      role: 'Reporter',
      is_custom_role: false,
      status: 'active',
      created_at: '2026-09-10T11:30:00Z'
    },
    {
      id: 'staff-4',
      name: 'Ads Manager',
      email: 'ads@elakalens.local',
      password: 'ads123',
      role: 'Ad Manager',
      is_custom_role: false,
      status: 'active',
      created_at: '2026-09-12T09:15:00Z'
    }
  ]
};

INITIAL_SITE_DATA.news_posts = INITIAL_SITE_DATA.posts;

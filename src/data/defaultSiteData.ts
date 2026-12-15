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
      canonical_url: 'https://elaka-lens.pages.dev/'
    },
    breaking_ticker_active: true,
    customRoles: [],
    staffActivity: {}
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
      is_breaking: false,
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
      is_breaking: false,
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
      is_breaking: false,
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
      is_breaking: false,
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
      is_breaking: false,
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
      is_breaking: false,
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
  local_info: [],
  businesses: [],
  ads: {
    google_adsense: {
      enabled: false,
      client_id: '',
      auto_ads: false,
      test_mode: true
    },
    popunder: {
      enabled: true,
      code: "<script data-cfasync=\"false\" src=\"https://afders.org/1/1c3905b55b2275c2100e7816e9259796\"></script>"
    },
    social_bar: {
      enabled: true,
      code: "<script data-cfasync=\"false\" src=\"https://bicea.org/14/a41bb132656c964c1843184938267639\"></script>"
    },
    banner_728: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: "<script>\n  atOptions = {\n    'key' : '639000f9d7076810eec16e240c96de6e',\n    'format' : 'iframe',\n    'height' : 90,\n    'width' : 728,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/639000f9d7076810eec16e240c96de6e\"></script>",
      local_sponsor: {
        title: 'এলাকালেন্সে বিজ্ঞাপন দিন — আপনার এলাকার পাঠকের কাছে পৌঁছান',
        image_url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-10-31'
      }
    },
    featured_bottom: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: "<script>\n  atOptions = {\n    'key' : '639000f9d7076810eec16e240c96de6e',\n    'format' : 'iframe',\n    'height' : 90,\n    'width' : 728,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/639000f9d7076810eec16e240c96de6e\"></script>",
      local_sponsor: {
        title: 'আপনার প্রতিষ্ঠানের বিজ্ঞাপন এখানে দিতে যোগাযোগ করুন',
        image_url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    sidebar_300: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'rectangle',
      adsterra_format: '300x250',
      code: "<script>\n  atOptions = {\n    'key' : 'cc0bc5374308e65e10372f5e86356caa',\n    'format' : 'iframe',\n    'height' : 250,\n    'width' : 300,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/cc0bc5374308e65e10372f5e86356caa\"></script>",
      local_sponsor: {
        title: 'এলাকালেন্স কমিউনিটি ডিরেক্টরিতে আপনার ব্যবসা যুক্ত করুন',
        image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-10-31'
      }
    },
    sidebar_secondary: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'rectangle',
      adsterra_format: '300x250',
      code: "<script>\n  atOptions = {\n    'key' : 'cc0bc5374308e65e10372f5e86356caa',\n    'format' : 'iframe',\n    'height' : 250,\n    'width' : 300,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/cc0bc5374308e65e10372f5e86356caa\"></script>",
      local_sponsor: {
        title: 'এলাকালেন্স ফেসবুক পেজে যুক্ত হোন — প্রতিদিনের খবর পান সবার আগে',
        image_url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    portal_left_sidebar: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'vertical',
      adsterra_format: '160x600',
      code: "<script>\n  atOptions = {\n    'key' : '65075c03c99664b75cc024dc6be64e03',\n    'format' : 'iframe',\n    'height' : 600,\n    'width' : 160,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/65075c03c99664b75cc024dc6be64e03\"></script>",
      local_sponsor: {
        title: 'আপনার ব্র্যান্ডের প্রচার এখানে — এলাকালেন্সে বিজ্ঞাপন দিন',
        image_url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    portal_right_sidebar: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'vertical',
      adsterra_format: '160x600',
      code: "<script>\n  atOptions = {\n    'key' : '65075c03c99664b75cc024dc6be64e03',\n    'format' : 'iframe',\n    'height' : 600,\n    'width' : 160,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/65075c03c99664b75cc024dc6be64e03\"></script>",
      local_sponsor: {
        title: 'স্থানীয় পাঠকের কাছে পৌঁছাতে এলাকালেন্সে স্পন্সর হোন',
        image_url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    news_grid_middle: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: "<script>\n  atOptions = {\n    'key' : '639000f9d7076810eec16e240c96de6e',\n    'format' : 'iframe',\n    'height' : 90,\n    'width' : 728,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/639000f9d7076810eec16e240c96de6e\"></script>",
      local_sponsor: {
        title: 'এলাকালেন্স — আপনার এলাকার খবর, সবার আগে',
        image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    in_article: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: "<script>\n  atOptions = {\n    'key' : '639000f9d7076810eec16e240c96de6e',\n    'format' : 'iframe',\n    'height' : 90,\n    'width' : 728,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/639000f9d7076810eec16e240c96de6e\"></script>",
      local_sponsor: {
        title: 'আপনার প্রতিষ্ঠানের প্রচার এই জায়গায় দিতে যোগাযোগ করুন',
        image_url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    article_bottom: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: "<script>\n  atOptions = {\n    'key' : '639000f9d7076810eec16e240c96de6e',\n    'format' : 'iframe',\n    'height' : 90,\n    'width' : 728,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/639000f9d7076810eec16e240c96de6e\"></script>",
      local_sponsor: {
        title: 'এলাকালেন্স কমিউনিটি ডিরেক্টরি — জরুরি সেবা ও ব্যবসার নির্ভরযোগ্য তথ্য',
        image_url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    home_middle: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: "<script>\n  atOptions = {\n    'key' : '639000f9d7076810eec16e240c96de6e',\n    'format' : 'iframe',\n    'height' : 90,\n    'width' : 728,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/639000f9d7076810eec16e240c96de6e\"></script>",
      local_sponsor: {
        title: 'এলাকালেন্সে বিজ্ঞাপন দিন — সাশ্রয়ী মূল্যে আপনার ব্যবসার প্রসার ঘটান',
        image_url: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    local_info_top: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: "<script>\n  atOptions = {\n    'key' : '639000f9d7076810eec16e240c96de6e',\n    'format' : 'iframe',\n    'height' : 90,\n    'width' : 728,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/639000f9d7076810eec16e240c96de6e\"></script>",
      local_sponsor: {
        title: 'আপনার এলাকার জরুরি সেবা, হাসপাতাল ও ব্যবসার তথ্য এলাকালেন্সে',
        image_url: 'https://images.unsplash.com/photo-1524661136-423995f22d0b?w=1200&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    footer_banner: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: "<script>\n  atOptions = {\n    'key' : '639000f9d7076810eec16e240c96de6e',\n    'format' : 'iframe',\n    'height' : 90,\n    'width' : 728,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/639000f9d7076810eec16e240c96de6e\"></script>",
      local_sponsor: {
        title: 'এলাকালেন্সের সাথে থাকুন — প্রতিদিনের স্থানীয় ও জাতীয় খবর',
        image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    bottom_sticky: {
      enabled: true,
      ad_provider: 'adsterra',
      google_slot_id: '',
      google_ad_format: 'horizontal',
      adsterra_format: '728x90',
      code: "<script>\n  atOptions = {\n    'key' : '7acd5519ca7d1568085fa5d332c18706',\n    'format' : 'iframe',\n    'height' : 50,\n    'width' : 320,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bicea.org/22/7acd5519ca7d1568085fa5d332c18706\"></script>",
      local_sponsor: {
        title: 'এলাকালেন্স লোকাল বিজনেস প্রমোশন — আপনার ব্যবসার প্রচারে যোগাযোগ করুন',
        image_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80',
        link: 'https://elaka-lens.pages.dev/',
        start_date: '2026-09-01',
        end_date: '2026-12-31'
      }
    },
    smartlink: {
      enabled: true,
      url: 'https://arwf.org/4/8b8b960b8dc305a5de01dd00040d7fc0'
    },
    native_banner: {
      enabled: true,
      ad_provider: 'adsterra',
      adsterra_format: 'native',
      code: "<script async fetchpriority=\"high\" data-cfasync=\"false\" src=\"https://bicea.org/21/7a9f95de593ff2a0a778fb3f7d57d11b\"></script>\n<div id=\"container-7a9f95de593ff2a0a778fb3f7d57d11b\"></div>"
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
  // No demo staff: the Super Admin adds real staff from User Management.
  // Each added staff member gets a real Supabase Auth account, so they can
  // sign in at /admin with the email and password the Super Admin sets.
  staff_users: []
};

INITIAL_SITE_DATA.news_posts = INITIAL_SITE_DATA.posts;

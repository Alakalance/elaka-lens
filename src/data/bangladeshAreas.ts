export interface UpazilaInfo {
  name_en: string;
  name_bn: string;
  unions?: string[];
}

export interface DistrictInfo {
  name_en: string;
  name_bn: string;
  upazilas: UpazilaInfo[];
}

export interface DivisionInfo {
  name_en: string;
  name_bn: string;
  districts: DistrictInfo[];
}

export const BANGLADESH_DIVISIONS: DivisionInfo[] = [
  {
    name_en: 'Dhaka',
    name_bn: 'ঢাকা',
    districts: [
      {
        name_en: 'Dhaka',
        name_bn: 'ঢাকা',
        upazilas: [
          { name_en: 'Savar', name_bn: 'সাভার', unions: ['সাভার পৌরসভা', 'আশুলিয়া', 'শিমুলিয়া', 'ধামসোনা', 'ইয়ারপুর', 'পাথালিয়া', 'বিরুলিয়া', 'বনগাঁও', 'তেঁতুলঝোড়া', 'ভাকুর্তা', 'আমিনবাজার', 'কাউন্দিয়া'] },
          { name_en: 'Mirpur', name_bn: 'মিরপুর', unions: ['মিরপুর পৌর/মেট্রো এলাকা', 'পল্লবী', 'কালশী', 'কাজীপাড়া', 'শেওড়াপাড়া', 'মিরপুর ডিওএইচএস', 'পাইকপাড়া', 'টোলারবাগ', 'মিরপুর ১', 'মিরপুর ২', 'মিরপুর ৬', 'মিরপুর ১০', 'মিরপুর ১১', 'মিরপুর ১২', 'মিরপুর ১৪', 'ওয়ার্ড ১', 'ওয়ার্ড ২', 'ওয়ার্ড ৩', 'ওয়ার্ড ৬', 'ওয়ার্ড ১১', 'ওয়ার্ড ১২'] },
          { name_en: 'Dhanmondi', name_bn: 'ধানমন্ডি', unions: ['ধানমন্ডি লেক এলাকা', 'শংকর', 'জিগাতলা', 'সোবহানবাগ', 'রাপা প্লাজা এলাকা', 'ওয়ার্ড ১৫', 'ওয়ার্ড ২৭', 'ওয়ার্ড ২৮'] },
          { name_en: 'Uttara', name_bn: 'উত্তরা', unions: ['উত্তরা পূর্ব', 'উত্তরা পশ্চিম', 'তুরাগ', 'বিমানবন্দর এলাকা', 'সেক্টর ১', 'সেক্টর ৩', 'সেক্টর ৪', 'সেক্টর ৬', 'সেক্টর ৭', 'সেক্টর ৯', 'সেক্টর ১১', 'সেক্টর ১২', 'সেক্টর ১৩', 'সেক্টর ১৪'] },
          { name_en: 'Gulshan', name_bn: 'গুলশান', unions: ['গুলশান ১', 'গুলশান ২', 'বনানী', 'বারিধারা', 'নিকেতন', 'মহাখালী', 'শাহজাদপুর', 'ওয়ার্ড ১৯', 'ওয়ার্ড ২০'] },
          { name_en: 'Mohammadpur', name_bn: 'মোহাম্মদপুর', unions: ['বসিলা', 'মোহাম্মদপুর হাউজিং', 'নুরজাহান রোড', 'সাতমসজিদ রোড', 'চাঁদ উদ্যান', 'নবোদয়', 'ওয়ার্ড ২৯', 'ওয়ার্ড ৩০', 'ওয়ার্ড ৩১', 'ওয়ার্ড ৩২', 'ওয়ার্ড ৩৩', 'ওয়ার্ড ৩৪'] },
          { name_en: 'Tejgaon', name_bn: 'তেজগাঁও', unions: ['তেজগাঁও শিল্পাঞ্চল', 'নাখালপাড়া', 'ফার্মগেট', 'কাওরান বাজার', 'মণিপুরিপাড়া', 'ওয়ার্ড ২৪', 'ওয়ার্ড ২৫'] },
          { name_en: 'Motijheel', name_bn: 'মতিঝিল', unions: ['দিলকুশা', 'ফকিরাপুল', 'আরামবাগ', 'কমলাপুর', 'এজিবি কলোনি', 'ওয়ার্ড ৩১', 'ওয়ার্ড ৩২'] },
          { name_en: 'Paltan', name_bn: 'পল্টন', unions: ['বিজয়নগর', 'নয়া পল্টন', 'তোপখানা', 'প্রেসক্লাব এলাকা', 'সেগুনবাগিচা'] },
          { name_en: 'Jatrabari', name_bn: 'যাত্রাবাড়ী', unions: ['ধলপুর', 'মাতুয়াইল', 'কুতুবখালী', 'সায়দাবাদ', 'কাজলা', 'শনির আখড়া'] },
          { name_en: 'Badda', name_bn: 'বাড্ডা', unions: ['মেরুল বাড্ডা', 'উত্তর বাড্ডা', 'দক্ষিণ বাড্ডা', 'সাঁতারকুল', 'শাহজাদপুর', 'আফতাবনগর'] },
          { name_en: 'Khilgaon', name_bn: 'খিলগাঁও', unions: ['খিলগাঁও রেলগেট', 'তিলপাপাড়া', 'গোড়ান', 'মেরাদিয়া', 'দক্ষিণগাঁও', 'নাসিরাবাদ'] },
          { name_en: 'Lalbagh', name_bn: 'লালবাগ', unions: ['লালবাগ কেল্লা এলাকা', 'আজিমপুর', 'চকবাজার', 'ইসলামবাগ', 'পোস্তা'] },
          { name_en: 'Keraniganj', name_bn: 'কেরানীগঞ্জ', unions: ['জিনজিরা', 'রোহিতপুর', 'কালিন্দী', 'তারানগর', 'বাস্তা', 'শুভাঢ্যা', 'কলাতিয়া', 'হযরতপুর', 'শাক্তা', 'তেঘোরিয়া', 'কোন্ডা'] },
          { name_en: 'Dhamrai', name_bn: 'ধামরাই', unions: ['ধামরাই পৌরসভা', 'কুশুরা', 'বালিয়া', 'যাদবপুর', 'সনুরা', 'বাইশাকান্দা', 'গাংগুটিয়া', 'আমতা', 'সুয়াপুর', 'রোয়াইল', 'নন্নর', 'কুল্লা', 'সোমভাগ', 'ভাড়াডিয়া', 'চৌহাট'] },
          { name_en: 'Dohar', name_bn: 'দোহার', unions: ['দোহার পৌরসভা', 'জয়পাড়া', 'নারিশা', 'বিলাশপুর', 'কুসুমহাটি', 'নয়াবাড়ী', 'রায়পাড়া', 'মাহমুদপুর', 'সুতারপাড়া'] },
          { name_en: 'Nawabganj', name_bn: 'নবাবগঞ্জ', unions: ['কল্লাকোপা', 'যন্ত্রাইল', 'শোল্লা', 'বান্দুরা', 'গালিমপুর', 'বক্সনগর', 'কৈলাইল', 'বাহ্রা', 'শিকারীপাড়া', 'আগলা', 'চুড়াইন'] }
        ]
      },
      {
        name_en: 'Gazipur',
        name_bn: 'গাজীপুর',
        upazilas: [
          { name_en: 'Gazipur Sadar', name_bn: 'গাজীপুর সদর', unions: ['গাজীপুর সিটি কর্পোরেশন', 'জয়দেবপুর', 'কাউনিয়া', 'বাড়িয়া', 'মির্জাপুর', 'কোনাবাড়ী', 'কাশিমপুর', 'বোর্ডবাজার', 'সালনা', 'বাসন'] },
          { name_en: 'Kaliakair', name_bn: 'কালিয়াকৈর', unions: ['কালিয়াকৈর পৌরসভা', 'বোয়ালী', 'ফুলবাড়িয়া', 'সূত্রাপুর', 'চাপাইর', 'মধ্যপাড়া', 'ঢালজোড়া', 'আটাবহ'] },
          { name_en: 'Sreepur', name_bn: 'শ্রীপুর', unions: ['শ্রীপুর পৌরসভা', 'মাওনা', 'তেলিহাটি', 'বর্মি', 'কাওরাইদ', 'গোসিংগা', 'রাজাবাড়ী', 'প্রহলাদপুর', 'গাজীপুর'] },
          { name_en: 'Kapasia', name_bn: 'কাপাসিয়া', unions: ['কাপাসিয়া সদর', 'ঘাগটিয়া', 'টোক', 'রায়েদ', 'সনমানিয়া', 'তরগাঁও', 'কড়িহাতা', 'সিংহশ্রী', 'চাঁদপুর', 'বারিষাব'] },
          { name_en: 'Kaliganj', name_bn: 'কালীগঞ্জ', unions: ['কালীগঞ্জ পৌরসভা', 'তুমুলিয়া', 'বক্তারপুর', 'নাগরী', 'মোক্তারপুর', 'বাহাদুরসাদী', 'জামালপুর'] },
          { name_en: 'Tongi', name_bn: 'টঙ্গী', unions: ['টঙ্গী পশ্চিম', 'টঙ্গী পূর্ব', 'চেরাগআলী', 'কলেজগেট', 'আউচপাড়া', 'এরশাদনগর', 'হায়দরাবাদ'] }
        ]
      },
      {
        name_en: 'Narayanganj',
        name_bn: 'নারায়ণগঞ্জ',
        upazilas: [
          { name_en: 'Narayanganj Sadar', name_bn: 'নারায়ণগঞ্জ সদর', unions: ['নারায়ণগঞ্জ সিটি কর্পোরেশন', 'ফতুল্লা', 'সিদ্ধিরগঞ্জ', 'গোগনগর', 'এনায়েতনগর', 'বক্তাবলী', 'আলীরটেক', 'কাশীপুর'] },
          { name_en: 'Bandar', name_bn: 'বন্দর', unions: ['বন্দর পৌরসভা', 'কলাগাছিয়া', 'ধামগড়', 'মুছাপুর', 'মদনপুর', 'বন্দর ইউনিয়ন'] },
          { name_en: 'Rupganj', name_bn: 'রূপগঞ্জ', unions: ['তারাবো পৌরসভা', 'কাঞ্চন পৌরসভা', 'রূপগঞ্জ সদর', 'মুড়াপাড়া', 'ভুলতা', 'গোলাকান্দাইল', 'দাউদপুর', 'কায়েতপাড়া'] },
          { name_en: 'Sonargaon', name_bn: 'সোনারগাঁও', unions: ['সোনারগাঁও পৌরসভা', 'মোগরাপাড়া', 'বারদী', 'বৈদ্যেরবাজার', 'জামপুর', 'নোয়াগাঁও', 'পিরোজপুর', 'সনমান্দী', 'কাঁচপুর', 'সাদিপুর'] },
          { name_en: 'Araihazar', name_bn: 'আড়াইহাজার', unions: ['আড়াইহাজার পৌরসভা', 'গোপালদী পৌরসভা', 'দুপ্তারা', 'হাইমচর', 'ব্রাহ্মন্দী', 'ফতেহপুর', 'কালাপাহাড়িয়া', 'মাহমুদপুর', 'উচিৎপুর'] }
        ]
      },
      {
        name_en: 'Tangail',
        name_bn: 'টাঙ্গাইল',
        upazilas: [
          { name_en: 'Tangail Sadar', name_bn: 'টাঙ্গাইল সদর', unions: ['টাঙ্গাইল পৌরসভা', 'পোড়াবাড়ি', 'করটিয়া', 'গালা'] },
          { name_en: 'Madhupur', name_bn: 'মধুপুর', unions: ['মধুপুর পৌরসভা', 'অরণখোলা', 'কুড়ালিয়া'] },
          { name_en: 'Mirzapur', name_bn: 'মির্জাপুর', unions: ['মির্জাপুর পৌরসভা', 'গোড়াই', 'ওয়ার্শী'] },
          { name_en: 'Gopalpur', name_bn: 'গোপালপুর', unions: ['গোপালপুর পৌরসভা', 'হেমনগর', 'হাদিরা'] },
          { name_en: 'Ghatail', name_bn: 'ঘাটাইল', unions: ['ঘাটাইল পৌরসভা', 'দেওপাড়া', 'দিঘলকান্দি'] },
          { name_en: 'Kalihati', name_bn: 'কালিহাতী', unions: ['কালিহাতী পৌরসভা', 'এলেঙ্গা পৌরসভা', 'নাগবাড়ী'] },
          { name_en: 'Sakhipur', name_bn: 'সখীপুর', unions: ['সখীপুর পৌরসভা', 'কাকড়াজান', 'কালিয়া'] },
          { name_en: 'Bhuapur', name_bn: 'ভূঞাপুর', unions: ['ভূঞাপুর পৌরসভা', 'ফলদা', 'গোবিন্দাসী'] },
          { name_en: 'Delduar', name_bn: 'দেলদুয়ার', unions: ['দেলদুয়ার সদর', 'এলাসিন', 'পাথরাইল'] },
          { name_en: 'Nagarpur', name_bn: 'নাগরপুর', unions: ['নাগরপুর সদর', 'সলিমাবাদ', 'দুবনা'] },
          { name_en: 'Basail', name_bn: 'বাসাইল', unions: ['বাসাইল পৌরসভা', 'কাঞ্চনপুর', 'হাবলা'] },
          { name_en: 'Dhanbari', name_bn: 'ধনবাড়ী', unions: ['ধনবাড়ী পৌরসভা', 'বীরতারা', 'মুশুদ্দি'] }
        ]
      },
      {
        name_en: 'Narsingdi',
        name_bn: 'নরসিংদী',
        upazilas: [
          { name_en: 'Narsingdi Sadar', name_bn: 'নরসিংদী সদর', unions: ['নরসিংদী পৌরসভা', 'মাধবদী পৌরসভা', 'করিমপুর', 'পাঁচদোনা'] },
          { name_en: 'Shibpur', name_bn: 'শিবপুর', unions: ['শিবপুর পৌরসভা', 'বাঘাবো', 'আইয়ুবপুর', 'মাছিমপুর'] },
          { name_en: 'Palash', name_bn: 'পলাশ', unions: ['ঘোড়াশাল পৌরসভা', 'ডাঙ্গা', 'চরসিন্দুর'] },
          { name_en: 'Raipura', name_bn: 'রায়পুরা', unions: ['রায়পুরা পৌরসভা', 'মরজাল', 'মির্জানগর'] },
          { name_en: 'Monohardi', name_bn: 'মনোহরদী', unions: ['মনোহরদী পৌরসভা', 'চালাকচর', 'লেবুতলা'] },
          { name_en: 'Belabo', name_bn: 'বেলাবো', unions: ['বেলাবো সদর', 'আমলাবো', 'বাইনগর'] }
        ]
      },
      {
        name_en: 'Faridpur',
        name_bn: 'ফরিদপুর',
        upazilas: [
          { name_en: 'Faridpur Sadar', name_bn: 'ফরিদপুর সদর', unions: ['ফরিদপুর পৌরসভা', 'কানাইপুর', 'অম্বিকাপুর'] },
          { name_en: 'Boalmari', name_bn: 'বোয়ালমারী', unions: ['বোয়ালমারী পৌরসভা', 'গুণবহা', 'সাতৈর'] },
          { name_en: 'Bhanga', name_bn: 'ভাঙ্গা', unions: ['ভাঙ্গা পৌরসভা', 'কালামৃধা', 'হামিরদী'] },
          { name_en: 'Nagarkanda', name_bn: 'নগরকান্দা', unions: ['নগরকান্দা পৌরসভা', 'তালমা', 'ডাঙ্গী'] },
          { name_en: 'Madhukhali', name_bn: 'মধুখালী', unions: ['মধুখালী পৌরসভা', 'জাহাপুর', 'রায়পুর'] },
          { name_en: 'Sadarpur', name_bn: 'সদরপুর', unions: ['সদরপুর সদর', 'ভাষানচর', 'কৃষ্ণপুর'] },
          { name_en: 'Alfadanga', name_bn: 'আলফাডাঙ্গা', unions: ['আলফাডাঙ্গা পৌরসভা', 'বুড়াইচ'] },
          { name_en: 'Charbhadrasan', name_bn: 'চরভদ্রাসন', unions: ['চরভদ্রাসন সদর', 'হরিরামপুর'] },
          { name_en: 'Saltha', name_bn: 'সালথা', unions: ['সালথা সদর', 'বল্লভদী', 'মাঝারদিয়া'] }
        ]
      },
      {
        name_en: 'Gopalganj',
        name_bn: 'গোপালগঞ্জ',
        upazilas: [
          { name_en: 'Gopalganj Sadar', name_bn: 'গোপালগঞ্জ সদর', unions: ['পৌরসভা', 'হরিদাসপুর', 'করপাড়া'] },
          { name_en: 'Kashiani', name_bn: 'কাশিয়ানী', unions: ['কাশিয়ানী সদর', 'ওড়াকান্দি', 'রামদিয়া'] },
          { name_en: 'Kotalipara', name_bn: 'কোটালীপাড়া', unions: ['কোটালীপাড়া পৌরসভা', 'বান্ধাবাড়ী'] },
          { name_en: 'Muksudpur', name_bn: 'মুকসুদপুর', unions: ['মুকসুদপুর পৌরসভা', 'বাটিকামারী'] },
          { name_en: 'Tungipara', name_bn: 'টুঙ্গিপাড়া', unions: ['টুঙ্গিপাড়া পৌরসভা', 'পাটগাতী'] }
        ]
      },
      {
        name_en: 'Kishoreganj',
        name_bn: 'কিশোরগঞ্জ',
        upazilas: [
          { name_en: 'Kishoreganj Sadar', name_bn: 'কিশোরগঞ্জ সদর', unions: ['কিশোরগঞ্জ পৌরসভা', 'যশোদা', 'মারিয়া'] },
          { name_en: 'Bhairab', name_bn: 'ভৈরব', unions: ['ভৈরব পৌরসভা', 'শিমুলকান্দি', 'শিবপুর'] },
          { name_en: 'Bajitpur', name_bn: 'বাজিতপুর', unions: ['বাজিতপুর পৌরসভা', 'হিলচিয়া'] },
          { name_en: 'Katiadi', name_bn: 'কটিয়াদী', unions: ['কটিয়াদী পৌরসভা', 'আচমিতা'] },
          { name_en: 'Pakundia', name_bn: 'পাকুন্দিয়া', unions: ['পাকুন্দিয়া পৌরসভা', 'সুখিয়া'] },
          { name_en: 'Karimganj', name_bn: 'করিমগঞ্জ', unions: ['করিমগঞ্জ পৌরসভা', 'জাফরাবাদ'] },
          { name_en: 'Hossainpur', name_bn: 'হোসেনপুর', unions: ['হোসেনপুর পৌরসভা', 'সাহেদল'] },
          { name_en: 'Tarail', name_bn: 'তাড়াইল', unions: ['তাড়াইল-রাচতি', 'দিঘদাইড়'] },
          { name_en: 'Itna', name_bn: 'ইটনা', unions: ['ইটনা সদর', 'চৌগাঙ্গা'] },
          { name_en: 'Mithamain', name_bn: 'মিঠামইন', unions: ['মিঠামইন সদর', 'গোপদিঘী'] },
          { name_en: 'Austagram', name_bn: 'অষ্টগ্রাম', unions: ['অষ্টগ্রাম সদর', 'কাস্তুল'] },
          { name_en: 'Nikli', name_bn: 'নিকলী', unions: ['নিকলী সদর', 'দামপাড়া'] },
          { name_en: 'Kuliarchar', name_bn: 'কুলিয়ারচর', unions: ['কুলিয়ারচর পৌরসভা', 'সালুয়া'] }
        ]
      },
      {
        name_en: 'Manikganj',
        name_bn: 'মানিকগঞ্জ',
        upazilas: [
          { name_en: 'Manikganj Sadar', name_bn: 'মানিকগঞ্জ সদর', unions: ['মানিকগঞ্জ পৌরসভা', 'জাগীর', 'বেউথা'] },
          { name_en: 'Saturia', name_bn: 'সাটুরিয়া', unions: ['সাটুরিয়া সদর', 'বালিয়াটি', 'তিল্লী'] },
          { name_en: 'Singair', name_bn: 'সিংগাইর', unions: ['সিংগাইর পৌরসভা', 'বায়রা', 'জামির্তা'] },
          { name_en: 'Shivalaya', name_bn: 'শিবালয়', unions: ['পাটুরিয়া', 'উলাইল', 'তেউতা'] },
          { name_en: 'Ghior', name_bn: 'ঘিওর', unions: ['ঘিওর সদর', 'বানিয়াজুরী'] },
          { name_en: 'Harirampur', name_bn: 'হরিরামপুর', unions: ['বয়ড়া', 'চালা', 'গোপীনাথপুর'] },
          { name_en: 'Daulatpur', name_bn: 'দৌলতপুর', unions: ['দৌলতপুর সদর', 'বাচামারা'] }
        ]
      },
      {
        name_en: 'Munshiganj',
        name_bn: 'মুন্সীগঞ্জ',
        upazilas: [
          { name_en: 'Munshiganj Sadar', name_bn: 'মুন্সীগঞ্জ সদর', unions: ['মুন্সীগঞ্জ পৌরসভা', 'মিরকাদিম পৌরসভা', 'পঞ্চসার', 'রামপাল'] },
          { name_en: 'Sreenagar', name_bn: 'শ্রীনগর', unions: ['শ্রীনগর সদর', 'ভাগ্যকুল', 'হাসাড়া'] },
          { name_en: 'Sirajdikhan', name_bn: 'সিরাজদিখান', unions: ['সিরাজদিখান সদর', 'ইছাপুরা', 'বালুচর'] },
          { name_en: 'Louhajang', name_bn: 'লৌহজং', unions: ['মাওয়া', 'মেদিনীমণ্ডল', 'হলদিয়া'] },
          { name_en: 'Tongibari', name_bn: 'টংগিবাড়ী', unions: ['টংগিবাড়ী সদর', 'বেতকা', 'দিঘীরপাড়'] },
          { name_en: 'Gazaria', name_bn: 'গজারিয়া', unions: ['হোসেন্দী', 'বাউশিয়া', 'বালুয়াকান্দি'] }
        ]
      },
      {
        name_en: 'Madaripur',
        name_bn: 'মাদারীপুর',
        upazilas: [
          { name_en: 'Madaripur Sadar', name_bn: 'মাদারীপুর সদর', unions: ['মাদারীপুর পৌরসভা', 'মোস্তফাপুর', 'শিরখাড়া'] },
          { name_en: 'Shibchar', name_bn: 'শিবচর', unions: ['শিবচর পৌরসভা', 'পাঁচ্চর', 'কাঁঠালবাড়ি'] },
          { name_en: 'Kalkini', name_bn: 'কালকিনি', unions: ['কালকিনি পৌরসভা', 'সাহেবরামপুর'] },
          { name_en: 'Rajoir', name_bn: 'রাজৈর', unions: ['রাজৈর পৌরসভা', 'টেকেরহাট', 'ইশিবপুর'] },
          { name_en: 'Dasar', name_bn: 'ডাসার', unions: ['ডাসার সদর', 'নবগ্রাম'] }
        ]
      },
      {
        name_en: 'Rajbari',
        name_bn: 'রাজবাড়ী',
        upazilas: [
          { name_en: 'Rajbari Sadar', name_bn: 'রাজবাড়ী সদর', unions: ['রাজবাড়ী পৌরসভা', 'গোয়ালন্দ মোড়', 'সুলতানপুর'] },
          { name_en: 'Goalanda', name_bn: 'গোয়ালন্দ', unions: ['গোয়ালন্দ পৌরসভা', 'দৌলতদিয়া', 'উজানচর'] },
          { name_en: 'Pangsha', name_bn: 'পাংশা', unions: ['পাংশা পৌরসভা', 'বাবুপাড়া'] },
          { name_en: 'Baliakandi', name_bn: 'বালিয়াকান্দি', unions: ['বালিয়াকান্দি সদর', 'জামালপুর'] },
          { name_en: 'Kalukhali', name_bn: 'কালুখালী', unions: ['রতনদিয়া', 'মাজবাড়ী'] }
        ]
      },
      {
        name_en: 'Shariatpur',
        name_bn: 'শরীয়তপুর',
        upazilas: [
          { name_en: 'Shariatpur Sadar', name_bn: 'শরীয়তপুর সদর', unions: ['শরীয়তপুর পৌরসভা', 'পালং', 'চিকন্দী'] },
          { name_en: 'Janjira', name_bn: 'জাজিরা', unions: ['জাজিরা পৌরসভা', 'নাওডোবা', 'বিলাসপুর'] },
          { name_en: 'Naria', name_bn: 'নড়িয়া', unions: ['নড়িয়া পৌরসভা', 'ভোজেশ্বর', 'ঘড়িসার'] },
          { name_en: 'Bhedarganj', name_bn: 'ভেদরগঞ্জ', unions: ['ভেদরগঞ্জ পৌরসভা', 'সখিপুর'] },
          { name_en: 'Damudya', name_bn: 'ডামুড্যা', unions: ['ডামুড্যা পৌরসভা', 'কনেশ্বর'] },
          { name_en: 'Gosairhat', name_bn: 'গোসাইরহাট', unions: ['গোসাইরহাট সদর', 'ইদিলপুর'] }
        ]
      }
    ]
  },
  {
    name_en: 'Chittagong',
    name_bn: 'চট্টগ্রাম',
    districts: [
      {
        name_en: 'Chittagong',
        name_bn: 'চট্টগ্রাম',
        upazilas: [
          { name_en: 'Kotwali', name_bn: 'কোতোয়ালী', unions: ['আন্দরকিল্লা', 'ফিরিঙ্গিবাজার', 'পাথরঘাটা'] },
          { name_en: 'Panchlaish', name_bn: 'পাঁচলাইশ', unions: ['মুরাদপুর', 'ষোলশহর', 'নাসিরাবাদ'] },
          { name_en: 'Halishahar', name_bn: 'হালিশহর', unions: ['হালিশহর ব্লক এ-জেড', 'রামপুরা'] },
          { name_en: 'Double Mooring', name_bn: 'ডবলমুরিং', unions: ['আগ্রাবাদ', 'বাদামতলী', 'পাঠানটুলী'] },
          { name_en: 'Pahartali', name_bn: 'পাহাড়তলী', unions: ['ঝাউতলা', 'অলঙ্কার মোড়'] },
          { name_en: 'Patenga', name_bn: 'পতেঙ্গা', unions: ['পতেঙ্গা সৈকত', 'বিমানবন্দর এলাকা'] },
          { name_en: 'Khulshi', name_bn: 'খুলশী', unions: ['জিইসি মোড়', 'লালখান বাজার', 'খুলশী আবাসিক'] },
          { name_en: 'Bakalia', name_bn: 'বাকলিয়া', unions: ['চান্দগাঁও মোড়', 'বৌবাজার', 'কালামিয়া বাজার'] },
          { name_en: 'Hathazari', name_bn: 'হাটহাজারী', unions: ['হাটহাজারী পৌরসভা', 'মির্জাপুর', 'ফতেপুর', 'মদুনাঘাট'] },
          { name_en: 'Patiya', name_bn: 'পটিয়া', unions: ['পটিয়া পৌরসভা', 'কুসুমপুরা', 'কোলাগাঁও', 'হাইডগাঁও'] },
          { name_en: 'Sitakunda', name_bn: 'সীতাকুণ্ড', unions: ['সীতাকুণ্ড পৌরসভা', 'কুমিরা', 'বার আউলিয়া', 'ভাটিয়ারী'] },
          { name_en: 'Mirsharai', name_bn: 'মীরসরাই', unions: ['মীরসরাই পৌরসভা', 'বারৈয়ারহাট পৌরসভা', 'জোরারগঞ্জ'] },
          { name_en: 'Raozan', name_bn: 'রাউজান', unions: ['রাউজান পৌরসভা', 'পাহাড়তলী', 'গহিরা'] },
          { name_en: 'Rangunia', name_bn: 'রাঙ্গুনিয়া', unions: ['রাঙ্গুনিয়া পৌরসভা', 'মরিয়মনগর', 'চন্দ্রঘোনা'] },
          { name_en: 'Anwara', name_bn: 'আনোয়ারা', unions: ['পারকি সৈকত', 'রায়পুর', 'বারশত'] },
          { name_en: 'Boalkhali', name_bn: 'বোয়ালখালী', unions: ['বোয়ালখালী পৌরসভা', 'শাকপুরা', 'কধুরখীল'] },
          { name_en: 'Banshkhali', name_bn: 'বাঁশখালী', unions: ['বাঁশখালী পৌরসভা', 'খানখানাবাদ', 'গুণাগরী'] },
          { name_en: 'Chandanaish', name_bn: 'চন্দনাইশ', unions: ['দোহাজারী পৌরসভা', 'চন্দনাইশ পৌরসভা', 'জোয়ারা'] },
          { name_en: 'Satkania', name_bn: 'সাতকানিয়া', unions: ['সাতকানিয়া পৌরসভা', 'কেরানীহাট', 'বাজালিয়া'] },
          { name_en: 'Lohagara', name_bn: 'লোহাগাড়া', unions: ['লোহাগাড়া সদর', 'পদুয়া', 'চুনতি'] },
          { name_en: 'Fatikchhari', name_bn: 'ফটিকছড়ি', unions: ['ফটিকছড়ি পৌরসভা', 'নাজিরহাট পৌরসভা'] },
          { name_en: 'Sandwip', name_bn: 'সন্দ্বীপ', unions: ['সন্দ্বীপ পৌরসভা', 'গুপ্তছড়া', 'গাছুয়া'] },
          { name_en: 'Karnaphuli', name_bn: 'কর্ণফুলী', unions: ['শিকলবাহা', 'চরপাথরঘাটা', 'বড়উঠান'] }
        ]
      },
      {
        name_en: 'Coxs Bazar',
        name_bn: 'কক্সবাজার',
        upazilas: [
          { name_en: 'Coxs Bazar Sadar', name_bn: 'কক্সবাজার সদর', unions: ['কক্সবাজার পৌরসভা', 'ঝিলংজা', 'পিএমখালী', 'লাবণী পয়েন্ট'] },
          { name_en: 'Teknaf', name_bn: 'টেকনাফ', unions: ['টেকনাফ পৌরসভা', 'সেন্টমার্টিন', 'সাবরাং', 'হোয়াইক্যং'] },
          { name_en: 'Ramu', name_bn: 'রামু', unions: ['ফতেখাঁরকুল', 'জোয়ারিয়ানালা', 'কাউয়ারখোপ'] },
          { name_en: 'Chakaria', name_bn: 'চকোরিয়া', unions: ['চকোরিয়া পৌরসভা', 'ডুলাহাজারা', 'হারবাং'] },
          { name_en: 'Ukhiya', name_bn: 'উখিয়া', unions: ['কোটবাজার', 'ইনানী', 'জালিয়াপালং', 'পালংখালী'] },
          { name_en: 'Maheshkhali', name_bn: 'মহেশখালী', unions: ['মহেশখালী পৌরসভা', 'মাতারবাড়ী', 'ধলঘাটা'] },
          { name_en: 'Kutubdia', name_bn: 'কুতুবদিয়া', unions: ['বড়ঘোপ', 'ধুরং', 'লেমশীখালী'] },
          { name_en: 'Pekua', name_bn: 'পেকুয়া', unions: ['পেকুয়া সদর', 'মগনামা', 'শিলখালী'] }
        ]
      },
      {
        name_en: 'Cumilla',
        name_bn: 'কুমিল্লা',
        upazilas: [
          { name_en: 'Cumilla Adarsha Sadar', name_bn: 'কুমিল্লা আদর্শ সদর', unions: ['সিটি কর্পোরেশন ১-২৭', 'আমতলী', 'কালিরবাজার'] },
          { name_en: 'Cumilla Sadar Dakshin', name_bn: 'কুমিল্লা সদর দক্ষিণ', unions: ['পদুয়ার বাজার', 'বিজয়পুর', 'চৌয়ারা'] },
          { name_en: 'Daudkandi', name_bn: 'দাউদকান্দি', unions: ['দাউদকান্দি পৌরসভা', 'গৌরীপুর', 'ইলিয়টগঞ্জ'] },
          { name_en: 'Chandina', name_bn: 'চান্দিনা', unions: ['চান্দিনা পৌরসভা', 'মাইজখার', 'কেরণখাল'] },
          { name_en: 'Debidwar', name_bn: 'দেবীদ্বার', unions: ['দেবীদ্বার পৌরসভা', 'রসুলপুর', 'ইউসুফপুর'] },
          { name_en: 'Homna', name_bn: 'হোমনা', unions: ['হোমনা পৌরসভা', 'ঘাগুটিয়া'] },
          { name_en: 'Laksam', name_bn: 'লাকসাম', unions: ['লাকসাম পৌরসভা', 'কান্দিরপাড়', 'গোবিন্দপুর'] },
          { name_en: 'Burichang', name_bn: 'বুড়িচং', unions: ['বুড়িচং সদর', 'ময়নামতি', 'রাজাপুর'] },
          { name_en: 'Brahmanpara', name_bn: 'ব্রাহ্মণপাড়া', unions: ['ব্রাহ্মণপাড়া সদর', 'মাধবপুর'] },
          { name_en: 'Chauddagram', name_bn: 'চৌদ্দগ্রাম', unions: ['চৌদ্দগ্রাম পৌরসভা', 'মিয়ার বাজার', 'কাশিনগর'] },
          { name_en: 'Muradnagar', name_bn: 'মুরাদনগর', unions: ['কোম্পানীগঞ্জ', 'মুরাদনগর সদর', 'ধামঘর'] },
          { name_en: 'Barura', name_bn: 'বরুড়া', unions: ['বরুড়া পৌরসভা', 'ঝলম', 'পয়ালগাছা'] }
        ]
      },
      {
        name_en: 'Brahmanbaria',
        name_bn: 'ব্রাহ্মণবাড়িয়া',
        upazilas: [
          { name_en: 'Brahmanbaria Sadar', name_bn: 'ব্রাহ্মণবাড়িয়া সদর', unions: ['পৌরসভা', 'মেডিকেল মোড়', 'ঘাটুরা', 'সুলতানপুর'] },
          { name_en: 'Ashuganj', name_bn: 'আশুগঞ্জ', unions: ['আশুগঞ্জ সদর', 'তালশহর', 'শরীফপুর'] },
          { name_en: 'Kasba', name_bn: 'কসবা', unions: ['কসবা পৌরসভা', 'নয়নপুর', 'মেহারী'] },
          { name_en: 'Akhaura', name_bn: 'আখাউড়া', unions: ['আখাউড়া পৌরসভা', 'স্থলবন্দর', 'মোগড়া'] },
          { name_en: 'Nabinagar', name_bn: 'নবীনগর', unions: ['নবীনগর পৌরসভা', 'রসুল্লাবাদ', 'লাউর ফতেহপুর'] },
          { name_en: 'Sarail', name_bn: 'সরাইল', unions: ['সরাইল সদর', 'শাহবাজপুর', 'অরুয়াইল'] },
          { name_en: 'Bancharampur', name_bn: 'বাঞ্ছারামপুর', unions: ['বাঞ্ছারামপুর পৌরসভা', 'উজানচর'] },
          { name_en: 'Nasirnagar', name_bn: 'নাসিরনগর', unions: ['নাসিরনগর সদর', 'চাতলপুর'] }
        ]
      },
      {
        name_en: 'Chandpur',
        name_bn: 'চাঁদপুর',
        upazilas: [
          { name_en: 'Chandpur Sadar', name_bn: 'চাঁদপুর সদর', unions: ['চাঁদপুর পৌরসভা', 'মোলহেড', 'বিষ্ণুপুর', 'বাগাদী'] },
          { name_en: 'Hajiganj', name_bn: 'হাজীগঞ্জ', unions: ['হাজীগঞ্জ পৌরসভা', 'বাকিলা', 'কালচোঁ'] },
          { name_en: 'Matlab Dakshin', name_bn: 'মতলব দক্ষিণ', unions: ['মতলব পৌরসভা', 'নারায়নপুর'] },
          { name_en: 'Matlab Uttar', name_bn: 'মতলব উত্তর', unions: ['ছেঙ্গারচর পৌরসভা', 'মোহনপুর'] },
          { name_en: 'Faridganj', name_bn: 'ফরিদগঞ্জ', unions: ['ফরিদগঞ্জ পৌরসভা', 'রূপসা'] },
          { name_en: 'Shahrasti', name_bn: 'শাহরাস্তি', unions: ['শাহরাস্তি পৌরসভা', 'মেহের'] },
          { name_en: 'Kachua', name_bn: 'কচুয়া', unions: ['কচুয়া পৌরসভা', 'সাচার'] },
          { name_en: 'Haimchar', name_bn: 'হাইমচর', unions: ['হাইমচর সদর', 'আলগী বাজার'] }
        ]
      },
      {
        name_en: 'Noakhali',
        name_bn: 'নোয়াখালী',
        upazilas: [
          { name_en: 'Noakhali Sadar', name_bn: 'নোয়াখালী সদর', unions: ['মাইজদী পৌরসভা', 'কালাদরাপ', 'অশ্বদিয়া'] },
          { name_en: 'Begumganj', name_bn: 'বেগমগঞ্জ', unions: ['চৌমুহনী পৌরসভা', 'মিরওয়ারিশপুর', 'রাজগঞ্জ'] },
          { name_en: 'Senbagh', name_bn: 'সেনবাগ', unions: ['সেনবাগ পৌরসভা', 'সেবারহাট', 'ছাতারপাইয়া'] },
          { name_en: 'Companiganj', name_bn: 'কোম্পানীগঞ্জ', unions: ['বসুরহাট পৌরসভা', 'মুছাপুর'] },
          { name_en: 'Chatkhil', name_bn: 'চাটখিল', unions: ['চাটখিল পৌরসভা', 'খিলপাড়া'] },
          { name_en: 'Hatiya', name_bn: 'হাতিয়া', unions: ['হাতিয়া পৌরসভা', 'নিঝুম দ্বীপ', 'জাহাজমারা'] },
          { name_en: 'Sonaimuri', name_bn: 'সোনাইমুড়ী', unions: ['সোনাইমুড়ী পৌরসভা', 'বজরা'] },
          { name_en: 'Subarnachar', name_bn: 'সুবর্ণচর', unions: ['চর জব্বার', 'চর বাটা'] },
          { name_en: 'Kabirhat', name_bn: 'কবিরহাট', unions: ['কবিরহাট পৌরসভা', 'নরোত্তমপুর'] }
        ]
      },
      {
        name_en: 'Feni',
        name_bn: 'ফেনী',
        upazilas: [
          { name_en: 'Feni Sadar', name_bn: 'ফেনী সদর', unions: ['ফেনী পৌরসভা', 'পাঁচগাছিয়া', 'ধর্মপুর', 'ফরহাদনগর'] },
          { name_en: 'Daganbhuiyan', name_bn: 'দাগনভূঞা', unions: ['দাগনভূঞা পৌরসভা', 'রাজাপুর', 'মাতুভূঞা'] },
          { name_en: 'Chhagalnaiya', name_bn: 'ছাগলনাইয়া', unions: ['ছাগলনাইয়া পৌরসভা', 'শুভপুর', 'মহামায়া'] },
          { name_en: 'Sonagazi', name_bn: 'সোনাগাজী', unions: ['সোনাগাজী পৌরসভা', 'চর মজলিশপুর'] },
          { name_en: 'Parshuram', name_bn: 'পরশুরাম', unions: ['পরশুরাম পৌরসভা', 'চিথলিয়া'] },
          { name_en: 'Fulgazi', name_bn: 'ফুলগাজী', unions: ['ফুলগাজী সদর', 'মুন্সীরহাট'] }
        ]
      },
      {
        name_en: 'Lakshmipur',
        name_bn: 'লক্ষ্মীপুর',
        upazilas: [
          { name_en: 'Lakshmipur Sadar', name_bn: 'লক্ষ্মীপুর সদর', unions: ['লক্ষ্মীপুর পৌরসভা', 'চন্দ্রগঞ্জ', 'দালাল বাজার'] },
          { name_en: 'Raipur', name_bn: 'রায়পুর', unions: ['রায়পুর পৌরসভা', 'হায়দারগঞ্জ'] },
          { name_en: 'Ramganj', name_bn: 'রামগঞ্জ', unions: ['রামগঞ্জ পৌরসভা', 'কাঞ্চনপুর'] },
          { name_en: 'Ramgati', name_bn: 'রামগতি', unions: ['রামগতি পৌরসভা', 'আলেকজান্ডার'] },
          { name_en: 'Kamalnagar', name_bn: 'কমলনগর', unions: ['হাজিরহাট', 'তোরাবগঞ্জ'] }
        ]
      },
      {
        name_en: 'Rangamati',
        name_bn: 'রাঙ্গামাটি',
        upazilas: [
          { name_en: 'Rangamati Sadar', name_bn: 'রাঙ্গামাটি সদর', unions: ['রাঙ্গামাটি পৌরসভা', 'তবলছড়ি', 'বনরূপা'] },
          { name_en: 'Kaptai', name_bn: 'কাপ্তাই', unions: ['কাপ্তাই লেক এলাকা', 'চন্দ্রঘোনা'] },
          { name_en: 'Baghaichhari', name_bn: 'বাঘাইছড়ি', unions: ['সাজেক ভ্যালি', 'বাঘাইছড়ি পৌরসভা'] },
          { name_en: 'Barkal', name_bn: 'বরকল', unions: ['বরকল সদর', 'শুভলং'] }
        ]
      },
      {
        name_en: 'Khagrachhari',
        name_bn: 'খাগড়াছড়ি',
        upazilas: [
          { name_en: 'Khagrachhari Sadar', name_bn: 'খাগড়াছড়ি সদর', unions: ['খাগড়াছড়ি পৌরসভা', 'পেরাছড়া'] },
          { name_en: 'Ramgarh', name_bn: 'রামগড়', unions: ['রামগড় পৌরসভা', 'স্থলবন্দর'] },
          { name_en: 'Dighinala', name_bn: 'দীঘিনালা', unions: ['দীঘিনালা সদর', 'মেরুং'] },
          { name_en: 'Matiranga', name_bn: 'মাটিরাঙ্গা', unions: ['মাটিরাঙ্গা পৌরসভা', 'গুইমারা'] }
        ]
      },
      {
        name_en: 'Bandarban',
        name_bn: 'বান্দরবান',
        upazilas: [
          { name_en: 'Bandarban Sadar', name_bn: 'বান্দরবান সদর', unions: ['বান্দরবান পৌরসভা', 'মেঘলা', 'নীলাচল'] },
          { name_en: 'Ruma', name_bn: 'রুমা', unions: ['রুমা সদর', 'বগালেক', 'কেওক্রাডং'] },
          { name_en: 'Thanchi', name_bn: 'থানচি', unions: ['থানচি সদর', 'নাফাকুম', 'রেমাক্রী'] },
          { name_en: 'Lama', name_bn: 'লামা', unions: ['লামা পৌরসভা', 'সুয়ালক'] },
          { name_en: 'Alikadam', name_bn: 'আলীকদম', unions: ['আলীকদম সদর', 'দামতুয়া'] }
        ]
      }
    ]
  },
  {
    name_en: 'Rajshahi',
    name_bn: 'রাজশাহী',
    districts: [
      {
        name_en: 'Rajshahi',
        name_bn: 'রাজশাহী',
        upazilas: [
          { name_en: 'Boalia', name_bn: 'বোয়ালিয়া', unions: ['সাহেব বাজার', 'জিরোপয়েন্ট', 'ওয়ার্ড ১২-১৫'] },
          { name_en: 'Motihar', name_bn: 'মতিহার', unions: ['রাজশাহী বিশ্ববিদ্যালয় এলাকা', 'কাজলা'] },
          { name_en: 'Rajpara', name_bn: 'রাজপাড়া', unions: ['মেডিকেল মোড়', 'সিঅ্যান্ডবি মোড়'] },
          { name_en: 'Shah Makhdum', name_bn: 'শাহ মখদুম', unions: ['বিমানবন্দর এলাকা', 'নওদাপাড়া'] },
          { name_en: 'Paba', name_bn: 'পবা', unions: ['নওহাটা পৌরসভা', 'কাটাখালী পৌরসভা'] },
          { name_en: 'Godagari', name_bn: 'গোদাগাড়ী', unions: ['গোদাগাড়ী পৌরসভা', 'কাঁকনহাট পৌরসভা'] },
          { name_en: 'Bagha', name_bn: 'বাঘা', unions: ['বাঘা পৌরসভা', 'বাজুবাঘা'] },
          { name_en: 'Charghat', name_bn: 'চারঘাট', unions: ['চারঘাট পৌরসভা', 'সরদহ'] },
          { name_en: 'Puthia', name_bn: 'পুঠিয়া', unions: ['পুঠিয়া রাজবাড়ি এলাকা', 'বানেশ্বর'] },
          { name_en: 'Durgapur', name_bn: 'দুর্গাপুর', unions: ['দুর্গাপুর পৌরসভা', 'দেবীপুর'] },
          { name_en: 'Bagmara', name_bn: 'বাগমারা', unions: ['ভবানীগঞ্জ পৌরসভা', 'তাহেরপুর পৌরসভা'] },
          { name_en: 'Mohonpur', name_bn: 'মোহনপুর', unions: ['কেশরহাট পৌরসভা', 'ঘাসিগ্রাম'] },
          { name_en: 'Tanore', name_bn: 'তানোর', unions: ['তানোর পৌরসভা', 'মুন্ডুমালা পৌরসভা'] }
        ]
      },
      {
        name_en: 'Bogura',
        name_bn: 'বগুড়া',
        upazilas: [
          { name_en: 'Bogura Sadar', name_bn: 'বগুড়া সদর', unions: ['বগুড়া পৌরসভা ১-২১', 'সাতমাথা', 'সাবগ্রাম'] },
          { name_en: 'Sherpur', name_bn: 'শেরপুর', unions: ['শেরপুর পৌরসভা', 'খানপুর', 'ভবানীপুর'] },
          { name_en: 'Shibganj', name_bn: 'শিবগঞ্জ', unions: ['মহাস্থানগড় এলাকা', 'শিবগঞ্জ পৌরসভা'] },
          { name_en: 'Shajahanpur', name_bn: 'শাজাহানপুর', unions: ['মাঝিরা ক্যান্টনমেন্ট', 'আশেকপুর'] },
          { name_en: 'Gabtali', name_bn: 'গাবতলী', unions: ['গাবতলী পৌরসভা', 'নেপালতলী'] },
          { name_en: 'Kahaloo', name_bn: 'কাহালু', unions: ['কাহালু পৌরসভা', 'মালঞ্চা'] },
          { name_en: 'Dhunat', name_bn: 'ধুনট', unions: ['ধুনট পৌরসভা', 'মথুরাপুর'] },
          { name_en: 'Sariakandi', name_bn: 'সারিয়াকান্দি', unions: ['সারিয়াকান্দি পৌরসভা', 'কালীতলা ঘাট'] },
          { name_en: 'Sonatola', name_bn: 'সোনাতলা', unions: ['সোনাতলা পৌরসভা', 'বালুয়া'] },
          { name_en: 'Adamdighi', name_bn: 'আদমদীঘি', unions: ['সান্তাহার পৌরসভা', 'আদমদীঘি সদর'] },
          { name_en: 'Dupchanchia', name_bn: 'দুপচাঁচিয়া', unions: ['দুপচাঁচিয়া পৌরসভা', 'তালোড়া পৌরসভা'] },
          { name_en: 'Nandigram', name_bn: 'নন্দীগ্রাম', unions: ['নন্দীগ্রাম পৌরসভা', 'বুড়ইল'] }
        ]
      },
      {
        name_en: 'Pabna',
        name_bn: 'পাবনা',
        upazilas: [
          { name_en: 'Pabna Sadar', name_bn: 'পাবনা সদর', unions: ['পাবনা পৌরসভা', 'হেমায়েতপুর', 'দোগাছী'] },
          { name_en: 'Ishwardi', name_bn: 'ঈশ্বরদী', unions: ['ঈশ্বরদী পৌরসভা', 'রূপপুর পারমাণবিক প্রকল্প', 'পাকশী'] },
          { name_en: 'Sujanagar', name_bn: 'সুজানগর', unions: ['সুজানগর পৌরসভা', 'সাতবাড়ীয়া'] },
          { name_en: 'Chatmohar', name_bn: 'চাটমোহর', unions: ['চাটমোহর পৌরসভা', 'হরিপুর'] },
          { name_en: 'Bera', name_bn: 'বেড়া', unions: ['বেড়া পৌরসভা', 'নকাশিয়া'] },
          { name_en: 'Santhia', name_bn: 'সাঁথিয়া', unions: ['সাঁথিয়া পৌরসভা', 'কাশীনাথপুর'] },
          { name_en: 'Faridpur', name_bn: 'ফরিদপুর', unions: ['ফরিদপুর সদর', 'ডেমরা'] },
          { name_en: 'Atgharia', name_bn: 'আটঘরিয়া', unions: ['আটঘরিয়া পৌরসভা', 'একদন্ত'] },
          { name_en: 'Bhangura', name_bn: 'ভাঙ্গুড়া', unions: ['ভাঙ্গুড়া পৌরসভা', 'পারভাঙ্গুড়া'] }
        ]
      },
      {
        name_en: 'Sirajganj',
        name_bn: 'সিরাজগঞ্জ',
        upazilas: [
          { name_en: 'Sirajganj Sadar', name_bn: 'সিরাজগঞ্জ সদর', unions: ['সিরাজগঞ্জ পৌরসভা', 'যমুনা সেতু পশ্চিম', 'শিয়ালকোল'] },
          { name_en: 'Shahjadpur', name_bn: 'শাহজাদপুর', unions: ['শাহজাদপুর পৌরসভা', 'পোতাজিয়া', 'বাঘাবাড়ী'] },
          { name_en: 'Ullapara', name_bn: 'উল্লাপাড়া', unions: ['উল্লাপাড়া পৌরসভা', 'লাহিড়ী মোহনপুর'] },
          { name_en: 'Belkuchi', name_bn: 'বেলকুচি', unions: ['বেলকুচি পৌরসভা', 'সোহাগপুর', 'তামাই'] },
          { name_en: 'Kazipur', name_bn: 'কাজীপুর', unions: ['কাজীপুর পৌরসভা', 'চালিতাডাঙ্গা'] },
          { name_en: 'Tarash', name_bn: 'তাড়াশ', unions: ['তাড়াশ সদর', 'চলনবিল এলাকা'] },
          { name_en: 'Raiganj', name_bn: 'রায়গঞ্জ', unions: ['রায়গঞ্জ পৌরসভা', 'চান্দাইকোনা'] },
          { name_en: 'Kamarkhanda', name_bn: 'কামারখন্দ', unions: ['জামতৈল', 'ভদ্রঘাট'] },
          { name_en: 'Chauhali', name_bn: 'চৌহালী', unions: ['চৌহালী সদর', 'এনায়েতপুর পৌরসভা'] }
        ]
      },
      {
        name_en: 'Naogaon',
        name_bn: 'নওগাঁ',
        upazilas: [
          { name_en: 'Naogaon Sadar', name_bn: 'নওগাঁ সদর', unions: ['নওগাঁ পৌরসভা', 'দুবলহাটি', 'বোয়ালিয়া'] },
          { name_en: 'Mohadevpur', name_bn: 'মহাদেবপুর', unions: ['মহাদেবপুর সদর', 'কুন্দনা'] },
          { name_en: 'Manda', name_bn: 'মান্দা', unions: ['মান্দা সদর', 'কুসুম্বা মসজিদ এলাকা'] },
          { name_en: 'Patnitala', name_bn: 'পত্নীতলা', unions: ['নজিপুর পৌরসভা', 'পত্নীতলা সদর'] },
          { name_en: 'Dhamoirhat', name_bn: 'ধামইরহাট', unions: ['ধামইরহাট পৌরসভা', 'আলতাদীঘি'] },
          { name_en: 'Badalgachhi', name_bn: 'বদলগাছী', unions: ['পাহাড়পুর বৌদ্ধবিহার', 'কোলা'] }
        ]
      },
      {
        name_en: 'Natore',
        name_bn: 'নাটোর',
        upazilas: [
          { name_en: 'Natore Sadar', name_bn: 'নাটোর সদর', unions: ['নাটোর পৌরসভা', 'কাঁচাগোল্লা চত্বর', 'দিঘাপতিয়া উত্তরা গণভবন'] },
          { name_en: 'Baraigram', name_bn: 'বড়াইগ্রাম', unions: ['বনপাড়া পৌরসভা', 'বড়াইগ্রাম সদর'] },
          { name_en: 'Singra', name_bn: 'সিংড়া', unions: ['সিংড়া পৌরসভা', 'চলনবিল পর্যটন'] },
          { name_en: 'Lalpur', name_bn: 'লালপুর', unions: ['গোপালপুর পৌরসভা', 'বিলমাড়িয়া'] },
          { name_en: 'Gurudaspur', name_bn: 'গুরুদাসপুর', unions: ['গুরুদাসপুর পৌরসভা', 'নাজিরপুর'] }
        ]
      },
      {
        name_en: 'Chapainawabganj',
        name_bn: 'চাঁপাইনবাবগঞ্জ',
        upazilas: [
          { name_en: 'Chapainawabganj Sadar', name_bn: 'চাঁপাইনবাবগঞ্জ সদর', unions: ['পৌরসভা', 'শান্তিমোড়', 'বারঘরিয়া'] },
          { name_en: 'Shibganj', name_bn: 'শিবগঞ্জ', unions: ['সোনামসজিদ স্থলবন্দর', 'শিবগঞ্জ পৌরসভা', 'কানসাট আমবাজার'] },
          { name_en: 'Gomastapur', name_bn: 'গোমস্তাপুর', unions: ['রোহনপুর পৌরসভা', 'বোয়ালিয়া'] },
          { name_en: 'Nachole', name_bn: 'নাচোল', unions: ['নাচোল পৌরসভা', 'নেজামপুর'] },
          { name_en: 'Bholahat', name_bn: 'ভোলাহাট', unions: ['ভোলাহাট সদর', 'দলদলী'] }
        ]
      },
      {
        name_en: 'Joypurhat',
        name_bn: 'জয়পুরহাট',
        upazilas: [
          { name_en: 'Joypurhat Sadar', name_bn: 'জয়পুরহাট সদর', unions: ['জয়পুরহাট পৌরসভা', 'আমদই', 'জামালগঞ্জ'] },
          { name_en: 'Panchbibi', name_bn: 'পাঁচবিবি', unions: ['পাঁচবিবি পৌরসভা', 'হিলি সীমান্ত'] },
          { name_en: 'Kalai', name_bn: 'কালাই', unions: ['কালাই পৌরসভা', 'পুনট'] },
          { name_en: 'Khetlal', name_bn: 'ক্ষেতলাল', unions: ['ক্ষেতলাল পৌরসভা', 'মামুদপুর'] },
          { name_en: 'Akkelpur', name_bn: 'আক্কেলপুর', unions: ['আক্কেলপুর পৌরসভা', 'তিলকপুর'] }
        ]
      }
    ]
  },
  {
    name_en: 'Khulna',
    name_bn: 'খুলনা',
    districts: [
      {
        name_en: 'Khulna',
        name_bn: 'খুলনা',
        upazilas: [
          { name_en: 'Khulna Sadar', name_bn: 'খুলনা সদর', unions: ['ডাকবাংলো মোড়', 'রয়্যাল মোড়', 'ময়লাপোতা'] },
          { name_en: 'Sonadanga', name_bn: 'সোনাডাঙ্গা', unions: ['সোনাডাঙ্গা বাসস্ট্যান্ড', 'শিববাড়ি'] },
          { name_en: 'Khalishpur', name_bn: 'খালিশপুর', unions: ['খালিশপুর শিল্পাঞ্চল', 'বয়রা'] },
          { name_en: 'Daulatpur', name_bn: 'দৌলতপুর', unions: ['দৌলতপুর বাজার', 'মহসিন মোড়'] },
          { name_en: 'Dumuria', name_bn: 'ডুমুরিয়া', unions: ['ডুমুরিয়া সদর', 'খর্ণিয়া', 'চুকনগর'] },
          { name_en: 'Rupsha', name_bn: 'রূপসা', unions: ['রূপসা ঘাট', 'নৈহাটী', 'আইচগাতী'] },
          { name_en: 'Paikgachha', name_bn: 'পাইকগাছা', unions: ['পাইকগাছা পৌরসভা', 'কপিলমুনি'] },
          { name_en: 'Koyra', name_bn: 'কয়রা', unions: ['সুন্দরবন সংলগ্ন কয়রা সদর', 'মহারাজপুর'] },
          { name_en: 'Batiaghata', name_bn: 'বটিয়াঘাটা', unions: ['বটিয়াঘাটা সদর', 'জলমা'] },
          { name_en: 'Dacope', name_bn: 'দাকোপ', unions: ['চালনা পৌরসভা', 'বাজুয়া'] },
          { name_en: 'Phultala', name_bn: 'ফুলতলা', unions: ['ফুলতলা সদর', 'দামোদর'] }
        ]
      },
      {
        name_en: 'Jashore',
        name_bn: 'যশোর',
        upazilas: [
          { name_en: 'Jashore Sadar', name_bn: 'যশোর সদর', unions: ['যশোর পৌরসভা', 'দড়াটানা', 'নওয়াপাড়া', 'চাঁচড়া'] },
          { name_en: 'Benapole', name_bn: 'বেনাপোল', unions: ['বেনাপোল পৌরসভা', 'স্থলবন্দর চেকপোস্ট'] },
          { name_en: 'Sharsha', name_bn: 'শার্শা', unions: ['শার্শা সদর', 'বাগআঁচড়া'] },
          { name_en: 'Jhikargachha', name_bn: 'ঝিকরগাছা', unions: ['ঝিকরগাছা পৌরসভা', 'গদখালী ফুলবাজার'] },
          { name_en: 'Keshabpur', name_bn: 'কেশবপুর', unions: ['কেশবপুর পৌরসভা', 'সাগরদাঁড়ী মধুপল্লী'] },
          { name_en: 'Manirampur', name_bn: 'মণিরামপুর', unions: ['মণিরামপুর পৌরসভা', 'চিনাতোলা'] },
          { name_en: 'Bagherpara', name_bn: 'বাঘারপাড়া', unions: ['বাঘারপাড়া পৌরসভা', 'দোহাকুলা'] },
          { name_en: 'Abhaynagar', name_bn: 'অভয়নগর', unions: ['নওয়াপাড়া নদীঘাট পৌরসভা', 'পায়রা'] },
          { name_en: 'Chaugachha', name_bn: 'চৌগাছা', unions: ['চৌগাছা পৌরসভা', 'হাকিমপুর'] }
        ]
      },
      {
        name_en: 'Satkhira',
        name_bn: 'সাতক্ষীরা',
        upazilas: [
          { name_en: 'Satkhira Sadar', name_bn: 'সাতক্ষীরা সদর', unions: ['সাতক্ষীরা পৌরসভা', 'লাবসা', 'ঝাউডাঙ্গা'] },
          { name_en: 'Shyamnagar', name_bn: 'শ্যামনগর', unions: ['মুন্সীগঞ্জ সুন্দরবন গেট', 'বুড়িগোয়ালিনী'] },
          { name_en: 'Assasuni', name_bn: 'আশাশুনি', unions: ['আশাশুনি সদর', 'প্রতাপনগর'] },
          { name_en: 'Kaliganj', name_bn: 'কালীগঞ্জ', unions: ['কালীগঞ্জ সদর', 'মথুরেশপুর'] },
          { name_en: 'Kalaroa', name_bn: 'কলারোয়া', unions: ['কলারোয়া পৌরসভা', 'চন্দনপুর'] },
          { name_en: 'Tala', name_bn: 'তালা', unions: ['তালা সদর', 'পাটকেলঘাটা'] },
          { name_en: 'Debhata', name_bn: 'দেবহাটা', unions: ['ভোমরা স্থলবন্দর এলাকা', 'সখিপুর'] }
        ]
      },
      {
        name_en: 'Kushtia',
        name_bn: 'কুষ্টিয়া',
        upazilas: [
          { name_en: 'Kushtia Sadar', name_bn: 'কুষ্টিয়া সদর', unions: ['কুষ্টিয়া পৌরসভা', 'মজমপুর', 'ঝাউদিয়া'] },
          { name_en: 'Kumarkhali', name_bn: 'কুমারখালী', unions: ['শিলাইদহ রবীন্দ্র কুঠিবাড়ি', 'ছেঁউড়িয়া লালন মাজার'] },
          { name_en: 'Bheramara', name_bn: 'ভেড়ামারা', unions: ['ভেড়ামারা পৌরসভা', 'হার্ডিঞ্জ ব্রিজ', 'লালন শাহ সেতু'] },
          { name_en: 'Mirpur', name_bn: 'মিরপুর', unions: ['মিরপুর পৌরসভা', 'পোড়াদহ রেলওয়ে জংশন'] },
          { name_en: 'Daulatpur', name_bn: 'দৌলতপুর', unions: ['দৌলতপুর সদর', 'আল্লারদর্গা'] },
          { name_en: 'Khoksa', name_bn: 'খোকসা', unions: ['খোকসা পৌরসভা', 'জানিপুর'] }
        ]
      },
      {
        name_en: 'Bagerhat',
        name_bn: 'বাগেরহাট',
        upazilas: [
          { name_en: 'Bagerhat Sadar', name_bn: 'বাগেরহাট সদর', unions: ['বাগেরহাট পৌরসভা', 'ষাটগম্বুজ মসজিদ এলাকা'] },
          { name_en: 'Mongla', name_bn: 'মোংলা', unions: ['মোংলা সমুদ্রবন্দর', 'মোংলা পৌরসভা'] },
          { name_en: 'Sharankhola', name_bn: 'শরণখোলা', unions: ['রায়েন্দা সুন্দরবন রেঞ্জ', 'ধানসাগর'] },
          { name_en: 'Morrelganj', name_bn: 'মোড়েলগঞ্জ', unions: ['মোড়েলগঞ্জ পৌরসভা', 'তেলিগাতী'] },
          { name_en: 'Rampal', name_bn: 'রামপাল', unions: ['রামপাল তাপবিদ্যুৎ কেন্দ্র এলাকা', 'গিলাতলা'] },
          { name_en: 'Fakirhat', name_bn: 'ফকিরহাট', unions: ['ফকিরহাট সদর', 'মানসা'] }
        ]
      },
      {
        name_en: 'Jhenaidah',
        name_bn: 'ঝিনাইদহ',
        upazilas: [
          { name_en: 'Jhenaidah Sadar', name_bn: 'ঝিনাইদহ সদর', unions: ['ঝিনাইদহ পৌরসভা', 'পায়রা চত্বর', 'ডাকবাংলা'] },
          { name_en: 'Kaliganj', name_bn: 'কালীগঞ্জ', unions: ['মোবারকগঞ্জ চিনিকল', 'কালীগঞ্জ পৌরসভা'] },
          { name_en: 'Kotchandpur', name_bn: 'কোটচাঁদপুর', unions: ['কোটচাঁদপুর পৌরসভা', 'বলুহর'] },
          { name_en: 'Maheshpur', name_bn: 'মহেশপুর', unions: ['মহেশপুর পৌরসভা', 'জাদবপুর'] },
          { name_en: 'Shailkupa', name_bn: 'শৈলকুপা', unions: ['শৈলকুপা পৌরসভা', 'কাচেরকোল'] },
          { name_en: 'Harinakunda', name_bn: 'হরিণাকুণ্ডু', unions: ['হরিণাকুণ্ডু পৌরসভা', 'জোড়াদহ'] }
        ]
      },
      {
        name_en: 'Chuadanga',
        name_bn: 'চুয়াডাঙ্গা',
        upazilas: [
          { name_en: 'Chuadanga Sadar', name_bn: 'চুয়াডাঙ্গা সদর', unions: ['চুয়াডাঙ্গা পৌরসভা', 'দর্শনা পৌরসভা', 'সরোজগঞ্জ'] },
          { name_en: 'Alamdanga', name_bn: 'আলমডাঙ্গা', unions: ['আলমডাঙ্গা পৌরসভা', 'মুন্সীগঞ্জ'] },
          { name_en: 'Damurhuda', name_bn: 'দামুড়হুদা', unions: ['কার্পাসডাঙ্গা', 'গেদে-দর্শনা বর্ডার'] },
          { name_en: 'Jibannagar', name_bn: 'জীবননগর', unions: ['জীবননগর পৌরসভা', 'উথলী'] }
        ]
      },
      {
        name_en: 'Magura',
        name_bn: 'মাগুরা',
        upazilas: [
          { name_en: 'Magura Sadar', name_bn: 'মাগুরা সদর', unions: ['মাগুরা পৌরসভা', 'ঢাকা রোড চত্বর', 'শ্রীকান্তপুর'] },
          { name_en: 'Sreepur', name_bn: 'শ্রীপুর', unions: ['শ্রীপুর সদর', 'নাকোল'] },
          { name_en: 'Mohammadpur', name_bn: 'মহম্মদপুর', unions: ['মহম্মদপুর সদর', 'বিনোদপুর'] },
          { name_en: 'Shalikha', name_bn: 'শালিখা', unions: ['আড়পাড়া', 'বুনাগাতি'] }
        ]
      },
      {
        name_en: 'Meherpur',
        name_bn: 'মেহেরপুর',
        upazilas: [
          { name_en: 'Meherpur Sadar', name_bn: 'মেহেরপুর সদর', unions: ['মেহেরপুর পৌরসভা', 'আমঝুপি', 'বারাদী'] },
          { name_en: 'Mujibnagar', name_bn: 'মুজিবনগর', unions: ['মুজিবনগর মুক্তিযুদ্ধ স্মৃতিসৌধ', 'বাগোয়ান'] },
          { name_en: 'Gangni', name_bn: 'গাংনী', unions: ['গাংনী পৌরসভা', 'বামন্দী'] }
        ]
      },
      {
        name_en: 'Narail',
        name_bn: 'নড়াইল',
        upazilas: [
          { name_en: 'Narail Sadar', name_bn: 'নড়াইল সদর', unions: ['নড়াইল পৌরসভা', 'রূপগঞ্জ', 'এস এম সুলতান কমপ্লেক্স'] },
          { name_en: 'Lohagara', name_bn: 'লোহাগড়া', unions: ['কালনা মধুমতি সেতু এলাকা', 'লোহাগড়া পৌরসভা'] },
          { name_en: 'Kalia', name_bn: 'কালিয়া', unions: ['কালিয়া পৌরসভা', 'বড়দিয়া'] }
        ]
      }
    ]
  },
  {
    name_en: 'Barisal',
    name_bn: 'বরিশাল',
    districts: [
      {
        name_en: 'Barisal',
        name_bn: 'বরিশাল',
        upazilas: [
          { name_en: 'Barisal Sadar', name_bn: 'বরিশাল সদর', unions: ['লঞ্চঘাট এলাকা', 'সিটি কর্পোরেশন ১-৩০', 'চরমোনাই'] },
          { name_en: 'Bakerganj', name_bn: 'বাকেরগঞ্জ', unions: ['বাকেরগঞ্জ পৌরসভা', 'বোয়ালিয়া'] },
          { name_en: 'Babuganj', name_bn: 'বাবুগঞ্জ', unions: ['রহমতপুর বিমানবন্দর', 'মীরগঞ্জ'] },
          { name_en: 'Wazirpur', name_bn: 'উজিরপুর', unions: ['উজিরপুর পৌরসভা', 'শিকারপুর'] },
          { name_en: 'Banaripara', name_bn: 'বানারীপাড়া', unions: ['ভাসমান পেয়ারা বাজার', 'বানারীপাড়া পৌরসভা'] },
          { name_en: 'Gournadi', name_bn: 'গৌরনদী', unions: ['গৌরনদী পৌরসভা', 'মাহিলাড়া'] },
          { name_en: 'Agailjhara', name_bn: 'আগৈলঝাড়া', unions: ['আগৈলঝাড়া সদর', 'গৈলা'] },
          { name_en: 'Mehendiganj', name_bn: 'মেহেন্দিগঞ্জ', unions: ['পাতারহাট পৌরসভা', 'উলানিয়া'] },
          { name_en: 'Muladi', name_bn: 'মুলাদী', unions: ['মুলাদী পৌরসভা', 'কাজিরচর'] },
          { name_en: 'Hizla', name_bn: 'হিজলা', unions: ['হিজলা সদর', 'মেমারিরচর'] }
        ]
      },
      {
        name_en: 'Patuakhali',
        name_bn: 'পটুয়াখালী',
        upazilas: [
          { name_en: 'Patuakhali Sadar', name_bn: 'পটুয়াখালী সদর', unions: ['পটুয়াখালী পৌরসভা', 'লাউকাঠি'] },
          { name_en: 'Kalapara', name_bn: 'কলাপাড়া', unions: ['কুয়াকাটা সমুদ্রসৈকত পৌরসভা', 'পায়রা তাপবিদ্যুৎ বন্দর'] },
          { name_en: 'Galachipa', name_bn: 'গলাচিপা', unions: ['গলাচিপা পৌরসভা', 'ডাকুয়া'] },
          { name_en: 'Bauphal', name_bn: 'বাউফল', unions: ['বাউফল পৌরসভা', 'কালাইয়া বন্দর'] },
          { name_en: 'Mirzaganj', name_bn: 'মির্জাগঞ্জ', unions: ['ইয়ারউদ্দিন খলিফা মাজার', 'সুবিদখালী'] },
          { name_en: 'Dashmina', name_bn: 'দশমিনা', unions: ['দশমিনা সদর', 'বাঁশবাড়িয়া'] },
          { name_en: 'Rangabali', name_bn: 'রাঙ্গাবালী', unions: ['রাঙ্গাবালী সদর', 'ছোটবাইশদিয়া'] }
        ]
      },
      {
        name_en: 'Bhola',
        name_bn: 'ভোলা',
        upazilas: [
          { name_en: 'Bhola Sadar', name_bn: 'ভোলা সদর', unions: ['ভোলা পৌরসভা', 'ইলিশা ঘাট', 'ভেলুমিয়া'] },
          { name_en: 'Char Fasson', name_bn: 'চরফ্যাশন', unions: ['জ্যাকব টাওয়ার এলাকা', 'চরফ্যাশন পৌরসভা', 'কুকরি মুকরি'] },
          { name_en: 'Borhanuddin', name_bn: 'বোরহানউদ্দিন', unions: ['বোরহানউদ্দিন পৌরসভা', 'কাচিয়া'] },
          { name_en: 'Lalmohan', name_bn: 'লালমোহন', unions: ['লালমোহন পৌরসভা', 'লর্ডহার্ডিঞ্জ'] },
          { name_en: 'Daulatkhan', name_bn: 'দৌলতখান', unions: ['দৌলতখান পৌরসভা', 'হাজীপুর'] },
          { name_en: 'Tazumuddin', name_bn: 'তজুমদ্দিন', unions: ['তজুমদ্দিন সদর', 'চাঁচড়া'] },
          { name_en: 'Monpura', name_bn: 'মনপুরা', unions: ['মনপুরা দ্বীপ সদর', 'হাজীরহাট'] }
        ]
      },
      {
        name_en: 'Pirojpur',
        name_bn: 'পিরোজপুর',
        upazilas: [
          { name_en: 'Pirojpur Sadar', name_bn: 'পিরোজপুর সদর', unions: ['পিরোজপুর পৌরসভা', 'হুলারহাট', 'শংকরপাশা'] },
          { name_en: 'Bhandaria', name_bn: 'ভাণ্ডারিয়া', unions: ['ভাণ্ডারিয়া পৌরসভা', 'তেলিখালী'] },
          { name_en: 'Mathbaria', name_bn: 'মঠবাড়িয়া', unions: ['মঠবাড়িয়া পৌরসভা', 'তুষখালী'] },
          { name_en: 'Nazirpur', name_bn: 'নাজিরপুর', unions: ['নাজিরপুর সদর', 'মাটিভাংগা'] },
          { name_en: 'Kawkhali', name_bn: 'কাউখালী', unions: ['কাউখালী সদর', 'চিরাপাড়া'] },
          { name_en: 'Nesarabad', name_bn: 'নেছারাবাদ', unions: ['স্বরূপকাঠি পৌরসভা', 'কুড়িয়ানা পেয়ারা বাজার'] },
          { name_en: 'Indurkani', name_bn: 'ইন্দুরকানী', unions: ['ইন্দুরকানী সদর', 'পাড়েরহাট'] }
        ]
      },
      {
        name_en: 'Barguna',
        name_bn: 'বরগুনা',
        upazilas: [
          { name_en: 'Barguna Sadar', name_bn: 'বরগুনা সদর', unions: ['বরগুনা পৌরসভা', 'পোটকাখালী'] },
          { name_en: 'Amtali', name_bn: 'আমতলী', unions: ['আমতলী পৌরসভা', 'চৌরাস্তা'] },
          { name_en: 'Patharghata', name_bn: 'পাথরঘাটা', unions: ['পাথরঘাটা মৎস্যবন্দর', 'হরিণঘাটা'] },
          { name_en: 'Betagi', name_bn: 'বেতাগী', unions: ['বেতাগী পৌরসভা', 'বিবিচিনি'] },
          { name_en: 'Taltali', name_bn: 'তালতলী', unions: ['শুভসন্ধ্যা সৈকত', 'তালতলী সদর'] },
          { name_en: 'Bamna', name_bn: 'বামনা', unions: ['বামনা সদর', 'বুকাবুনিয়া'] }
        ]
      },
      {
        name_en: 'Jhalokati',
        name_bn: 'ঝালকাঠি',
        upazilas: [
          { name_en: 'Jhalokati Sadar', name_bn: 'ঝালকাঠি সদর', unions: ['ঝালকাঠি পৌরসভা', 'কীর্তিপাশা', 'গাভারামচন্দ্রপুর'] },
          { name_en: 'Nalchity', name_bn: 'নলছিটি', unions: ['নলছিটি পৌরসভা', 'দপদপিয়া সেতু এলাকা'] },
          { name_en: 'Rajapur', name_bn: 'রাজাপুর', unions: ['রাজাপুর সদর', 'শুক্তাগড়'] },
          { name_en: 'Kathalia', name_bn: 'কাঁঠালিয়া', unions: ['কাঁঠালিয়া সদর', 'আওরাবুনিয়া'] }
        ]
      }
    ]
  },
  {
    name_en: 'Sylhet',
    name_bn: 'সিলেট',
    districts: [
      {
        name_en: 'Sylhet',
        name_bn: 'সিলেট',
        upazilas: [
          { name_en: 'Sylhet Sadar', name_bn: 'সিলেট সদর', unions: ['হযরত শাহজালাল মাজার এলাকা', 'আম্বরখানা', 'জিন্দাবাজার', 'খাদিমনগর'] },
          { name_en: 'Beanibazar', name_bn: 'বিয়ানীবাজার', unions: ['বিয়ানীবাজার পৌরসভা', 'চারখাই', 'কুড়ারবাজার'] },
          { name_en: 'Golapganj', name_bn: 'গোলাপগঞ্জ', unions: ['গোলাপগঞ্জ পৌরসভা', 'ঢাকা দক্ষিণ'] },
          { name_en: 'Zakiganj', name_bn: 'জকিগঞ্জ', unions: ['জকিগঞ্জ পৌরসভা', 'বারহাল'] },
          { name_en: 'Kanaighat', name_bn: 'কানাইঘাট', unions: ['কানাইঘাট পৌরসভা', 'লোভাছড়া'] },
          { name_en: 'Jaintiapur', name_bn: 'জৈন্তাপুর', unions: ['জৈন্তাপুর সদর', 'শ্রীপুর চা বাগান'] },
          { name_en: 'Gowainghat', name_bn: 'গোয়াইনঘাট', unions: ['জাফলং পর্যটন কেন্দ্র', 'বিছানাকান্দি', 'রাতারগুল জলবন'] },
          { name_en: 'Companiganj', name_bn: 'কোম্পানীগঞ্জ', unions: ['সাদাপাথর পর্যটন স্পট', 'ভোলাগঞ্জ রোপওয়ে'] },
          { name_en: 'Balaganj', name_bn: 'বালাগঞ্জ', unions: ['বালাগঞ্জ সদর', 'বোয়ালজুড়'] },
          { name_en: 'Osmani Nagar', name_bn: 'ওসমানী নগর', unions: ['তাজপুর', 'গোয়ালাবাজার'] },
          { name_en: 'Bishwanath', name_bn: 'বিশ্বনাথ', unions: ['বিশ্বনাথ পৌরসভা', 'রামপাশা'] },
          { name_en: 'Fenchuganj', name_bn: 'ফেঞ্চুগঞ্জ', unions: ['সারকারখানা এলাকা', 'ফেঞ্চুগঞ্জ সদর'] },
          { name_en: 'South Surma', name_bn: 'দক্ষিণ সুরমা', unions: ['রেলওয়ে স্টেশন এলাকা', 'কদমতলী'] }
        ]
      },
      {
        name_en: 'Moulvibazar',
        name_bn: 'মৌলভীবাজার',
        upazilas: [
          { name_en: 'Moulvibazar Sadar', name_bn: 'মৌলভীবাজার সদর', unions: ['মৌলভীবাজার পৌরসভা', 'শমশেরনগর রোড', 'মনুমুখ'] },
          { name_en: 'Sreemangal', name_bn: 'শ্রীমঙ্গল', unions: ['চা বাগান এলাকা', 'শ্রীমঙ্গল পৌরসভা', 'লাউয়াছড়া জাতীয় উদ্যান'] },
          { name_en: 'Kamalganj', name_bn: 'কমলগঞ্জ', unions: ['মাধবপুর লেক এলাকা', 'কমলগঞ্জ পৌরসভা'] },
          { name_en: 'Kulaura', name_bn: 'কুলাউড়া', unions: ['কুলাউড়া পৌরসভা', 'লংলা চা বাগান'] },
          { name_en: 'Barlekha', name_bn: 'বড়লেখা', unions: ['মাধবকুণ্ড জলপ্রপাত', 'বড়লেখা পৌরসভা'] },
          { name_en: 'Juri', name_bn: 'জুড়ী', unions: ['জুড়ী পৌরসভা', 'ফুলতলা'] },
          { name_en: 'Rajnagar', name_bn: 'রাজনগর', unions: ['রাজনগর সদর', 'মনসুরনগর'] }
        ]
      },
      {
        name_en: 'Habiganj',
        name_bn: 'হবিগঞ্জ',
        upazilas: [
          { name_en: 'Habiganj Sadar', name_bn: 'হবিগঞ্জ সদর', unions: ['হবিগঞ্জ পৌরসভা', 'শায়েস্তাগঞ্জ রোড'] },
          { name_en: 'Nabiganj', name_bn: 'নবীগঞ্জ', unions: ['নবীগঞ্জ পৌরসভা', 'আউশকান্দি', 'গজনবী'] },
          { name_en: 'Madhabpur', name_bn: 'মাধবপুর', unions: ['মাধবপুর পৌরসভা', 'তেলিয়াপাড়া চা বাগান'] },
          { name_en: 'Chunarughat', name_bn: 'চুনারুঘাট', unions: ['সাতছড়ি জাতীয় উদ্যান', 'চুনারুঘাট পৌরসভা'] },
          { name_en: 'Bahubal', name_bn: 'বাহুবল', unions: ['বাহুবল সদর', 'মিরপুর বাজার'] },
          { name_en: 'Baniachang', name_bn: 'বানিয়াচং', unions: ['বানিয়াচং এশিয়ার বৃহত্তম গ্রাম', 'সুজাতপুর'] },
          { name_en: 'Lakhai', name_bn: 'লাখাই', unions: ['লাখাই সদর', 'বামৈ'] },
          { name_en: 'Ajmiriganj', name_bn: 'আজমিরীগঞ্জ', unions: ['আজমিরীগঞ্জ পৌরসভা', 'কাকাইলছেও'] },
          { name_en: 'Shayestaganj', name_bn: 'শায়েস্তাগঞ্জ', unions: ['শায়েস্তাগঞ্জ পৌরসভা', 'রেলওয়ে জংশন'] }
        ]
      },
      {
        name_en: 'Sunamganj',
        name_bn: 'সুনামগঞ্জ',
        upazilas: [
          { name_en: 'Sunamganj Sadar', name_bn: 'সুনামগঞ্জ সদর', unions: ['সুনামগঞ্জ পৌরসভা', 'হাসন রাজা মিউজিয়াম এলাকা'] },
          { name_en: 'Tahirpur', name_bn: 'তাহিরপুর', unions: ['টাঙ্গুয়ার হাওর', 'যাদুকাটা নদী', 'বারিক্কা টিলা'] },
          { name_en: 'Jagannathpur', name_bn: 'জগন্নাথপুর', unions: ['জগন্নাথপুর পৌরসভা', 'রানীগঞ্জ'] },
          { name_en: 'Chhatak', name_bn: 'ছাতক', unions: ['সিমেন্ট কারখানা এলাকা', 'ছাতক পৌরসভা'] },
          { name_en: 'Derai', name_bn: 'দেরাই', unions: ['দেরাই পৌরসভা', 'ভাটিবাংলা এলাকা'] },
          { name_en: 'Shantiganj', name_bn: 'শান্তিগঞ্জ', unions: ['শান্তিগঞ্জ সদর', 'জয়কলস'] },
          { name_en: 'Dharampasha', name_bn: 'ধর্মপাশা', unions: ['ধর্মপাশা সদর', 'সুখাইড়'] },
          { name_en: 'Madhyanagar', name_bn: 'মধ্যনগর', unions: ['মধ্যনগর সদর', 'বংশীকুণ্ডা'] }
        ]
      }
    ]
  },
  {
    name_en: 'Rangpur',
    name_bn: 'রংপুর',
    districts: [
      {
        name_en: 'Rangpur',
        name_bn: 'রংপুর',
        upazilas: [
          { name_en: 'Rangpur Sadar', name_bn: 'রংপুর সদর', unions: ['সিটি কর্পোরেশন ১-৩৩', 'জাহাজ কোম্পানি মোড়', 'পায়রা চত্বর'] },
          { name_en: 'Badarganj', name_bn: 'বদরগঞ্জ', unions: ['শ্যামপুর চিনিকল', 'বদরগঞ্জ পৌরসভা'] },
          { name_en: 'Pirganj', name_bn: 'পীরগঞ্জ', unions: ['পীরগঞ্জ পৌরসভা', 'খালাসপীর'] },
          { name_en: 'Mithapukur', name_bn: 'মিঠাপুকুর', unions: ['পায়রাবন্দ রোকেয়া স্মৃতিকেন্দ্র', 'মিঠাপুকুর সদর'] },
          { name_en: 'Gangachhara', name_bn: 'গঙ্গাচড়া', unions: ['গঙ্গাচড়া তিস্তা ব্রিজ এলাকা'] },
          { name_en: 'Kaunia', name_bn: 'কাউনিয়া', unions: ['কাউনিয়া রেলওয়ে জংশন', 'হারাগাছ পৌরসভা'] },
          { name_en: 'Pirgachha', name_bn: 'পীরগাছা', unions: ['পীরগাছা সদর', 'অন্নদানগর'] },
          { name_en: 'Taraganj', name_bn: 'তারাগঞ্জ', unions: ['তারাগঞ্জ সদর', 'ইকরচালী'] }
        ]
      },
      {
        name_en: 'Dinajpur',
        name_bn: 'দিনাজপুর',
        upazilas: [
          { name_en: 'Dinajpur Sadar', name_bn: 'দিনাজপুর সদর', unions: ['দিনাজপুর পৌরসভা', 'কান্তজিউ মন্দির এলাকা', 'রামসাগর দিঘি'] },
          { name_en: 'Birganj', name_bn: 'বীরগঞ্জ', unions: ['বীরগঞ্জ পৌরসভা', 'সুজালপুর'] },
          { name_en: 'Parbatipur', name_bn: 'পার্বতীপুর', unions: ['বড়পুকুরিয়া কয়লাখনি এলাকা', 'পার্বতীপুর রেলওয়ে জংশন'] },
          { name_en: 'Fulbari', name_bn: 'ফুলবাড়ী', unions: ['ফুলবাড়ী পৌরসভা', 'শিবনগর'] },
          { name_en: 'Nawabganj', name_bn: 'নবাবগঞ্জ', unions: ['আশূড়ার বিল', 'নবাবগঞ্জ সদর'] },
          { name_en: 'Ghoraghat', name_bn: 'ঘোড়াঘাট', unions: ['ঘোড়াঘাট পৌরসভা', 'রানিগঞ্জ'] },
          { name_en: 'Hakimpur', name_bn: 'হাকিমপুর', unions: ['হিলি স্থলবন্দর', 'হাকিমপুর পৌরসভা'] },
          { name_en: 'Biral', name_bn: 'বিরল', unions: ['বিরল স্থলবন্দর', 'বিরল সদর'] }
        ]
      },
      {
        name_en: 'Kurigram',
        name_bn: 'কুড়িগ্রাম',
        upazilas: [
          { name_en: 'Kurigram Sadar', name_bn: 'কুড়িগ্রাম সদর', unions: ['কুড়িগ্রাম পৌরসভা', 'ধরলা ব্রিজ এলাকা'] },
          { name_en: 'Ulipur', name_bn: 'উলিপুর', unions: ['উলিপুর পৌরসভা', 'হাতিয়া'] },
          { name_en: 'Nageshwari', name_bn: 'নাগেশ্বরী', unions: ['নাগেশ্বরী পৌরসভা', 'ভুরুঙ্গামারী রোড'] },
          { name_en: 'Bhurungamari', name_bn: 'ভুরুঙ্গামারী', unions: ['ভুরুঙ্গামারী সদর', 'সোনাহাট স্থলবন্দর'] },
          { name_en: 'Rajarhat', name_bn: 'রাজারহাট', unions: ['রাজারহাট সদর', 'চাকিরপশার'] },
          { name_en: 'Chilmari', name_bn: 'চিলমারী', unions: ['চিলমারী বন্দর', 'রানীগঞ্জ ব্রহ্মপুত্র ঘাট'] },
          { name_en: 'Rowmari', name_bn: 'রৌমারী', unions: ['রৌমারী সদর', 'দাঁতভাঙ্গা'] }
        ]
      },
      {
        name_en: 'Gaibandha',
        name_bn: 'গাইবান্ধা',
        upazilas: [
          { name_en: 'Gaibandha Sadar', name_bn: 'গাইবান্ধা সদর', unions: ['গাইবান্ধা পৌরসভা', 'ডিবি রোড', 'তুলশীঘাট'] },
          { name_en: 'Gobindaganj', name_bn: 'গোবিন্দগঞ্জ', unions: ['গোবিন্দগঞ্জ পৌরসভা', 'মহিমাগঞ্জ সুগার মিল'] },
          { name_en: 'Palashbari', name_bn: 'পলাশবাড়ী', unions: ['পলাশবাড়ী পৌরসভা', 'কালিদাসপুর'] },
          { name_en: 'Sadullapur', name_bn: 'সাদুল্লাপুর', unions: ['নলডাঙ্গা', 'সাদুল্লাপুর সদর'] },
          { name_en: 'Sundarganj', name_bn: 'সুন্দরগঞ্জ', unions: ['সুন্দরগঞ্জ পৌরসভা', 'বামনডাঙ্গা'] }
        ]
      },
      {
        name_en: 'Nilphamari',
        name_bn: 'নীলফামারী',
        upazilas: [
          { name_en: 'Nilphamari Sadar', name_bn: 'নীলফামারী সদর', unions: ['নীলফামারী পৌরসভা', 'চৌমুহনী', 'সোনারায়'] },
          { name_en: 'Saidpur', name_bn: 'সৈয়দপুর', unions: ['সৈয়দপুর বিমানবন্দর এলাকা', 'সৈয়দপুর রেলওয়ে কারখানা', 'পৌরসভা'] },
          { name_en: 'Domar', name_bn: 'ডোমার', unions: ['ডোমার পৌরসভা', 'চিলাহাটি আন্তর্জাতিক স্থল জংশন'] },
          { name_en: 'Jaldhaka', name_bn: 'জলঢাকা', unions: ['জলঢাকা পৌরসভা', 'মীরগঞ্জ'] },
          { name_en: 'Dimla', name_bn: 'ডিমলা', unions: ['ডালিয়া তিস্তা ব্যারেজ এলাকা', 'ডিমলা সদর'] }
        ]
      },
      {
        name_en: 'Panchagarh',
        name_bn: 'পঞ্চগড়',
        upazilas: [
          { name_en: 'Panchagarh Sadar', name_bn: 'পঞ্চগড় সদর', unions: ['পঞ্চগড় পৌরসভা', 'চৌধুরী সিনেমা মোড়', 'আমড়াতলী'] },
          { name_en: 'Tetulia', name_bn: 'তেঁতুলিয়া', unions: ['বাংলাবান্ধা জিরো পয়েন্ট', 'তেঁতুলিয়া ডাকবাংলো কাঞ্চনজঙ্ঘা ভিউ'] },
          { name_en: 'Boda', name_bn: 'বোদা', unions: ['বোদা পৌরসভা', 'ময়দানদীঘি'] },
          { name_en: 'Debiganj', name_bn: 'দেবীগঞ্জ', unions: ['দেবীগঞ্জ পৌরসভা', 'শালডাঙ্গা'] },
          { name_en: 'Atwari', name_bn: 'আটোয়ারী', unions: ['মির্জাপুর শাহী মসজিদ এলাকা', 'তোড়েয়া'] }
        ]
      },
      {
        name_en: 'Thakurgaon',
        name_bn: 'ঠাকুরগাঁও',
        upazilas: [
          { name_en: 'Thakurgaon Sadar', name_bn: 'ঠাকুরগাঁও সদর', unions: ['ঠাকুরগাঁও পৌরসভা', 'চৌরাস্তা', 'রুহিয়া'] },
          { name_en: 'Pirganj', name_bn: 'পীরগঞ্জ', unions: ['পীরগঞ্জ পৌরসভা', 'লোহাবাড়ী'] },
          { name_en: 'Ranisankail', name_bn: 'রাণীশংকৈল', unions: ['রাণীশংকৈল পৌরসভা', 'নেকমরদ'] },
          { name_en: 'Baliadangi', name_bn: 'বালিয়াডাঙ্গী', unions: ['সূর্যপুরী সূর্যমুখী আমগাছ এলাকা', 'লাহিড়ী'] },
          { name_en: 'Haripur', name_bn: 'হরিপুর', unions: ['হরিপুর রাজবাড়ি এলাকা', 'ভাতুরিয়া'] }
        ]
      },
      {
        name_en: 'Lalmonirhat',
        name_bn: 'লালমনিরহাট',
        upazilas: [
          { name_en: 'Lalmonirhat Sadar', name_bn: 'লালমনিরহাট সদর', unions: ['লালমনিরহাট পৌরসভা', 'মিশনমোড়', 'মোগলহাট'] },
          { name_en: 'Patgram', name_bn: 'পাটগ্রাম', unions: ['বুড়িমারী স্থলবন্দর', 'পাটগ্রাম পৌরসভা', 'দহগ্রাম-আঙ্গরপোতা ছিটমহল'] },
          { name_en: 'Hatibandha', name_bn: 'হাতীবান্ধা', unions: ['তিস্তা ব্যারেজ', 'হাতীবান্ধা সদর'] },
          { name_en: 'Kaliganj', name_bn: 'কালীগঞ্জ', unions: ['কালীগঞ্জ সদর', 'তুষভান্ডার'] },
          { name_en: 'Aditmari', name_bn: 'আদিতমারী', unions: ['আদিতমারী সদর', 'মহিষখোচা'] }
        ]
      }
    ]
  },
  {
    name_en: 'Mymensingh',
    name_bn: 'ময়মনসিংহ',
    districts: [
      {
        name_en: 'Mymensingh',
        name_bn: 'ময়মনসিংহ',
        upazilas: [
          { name_en: 'Mymensingh Sadar', name_bn: 'ময়মনসিংহ সদর', unions: ['সিটি কর্পোরেশন ১-৩৩', 'গাঙ্গিনার পাড়', 'কৃষি বিশ্ববিদ্যালয় এলাকা'] },
          { name_en: 'Muktagachha', name_bn: 'মুক্তাগাছা', unions: ['মুক্তাগাছা পৌরসভা', 'মণ্ডা বাজার', 'তারাটি'] },
          { name_en: 'Trishal', name_bn: 'ত্রিশাল', unions: ['জাতীয় কবি নজরুল বিশ্ববিদ্যালয় এলাকা', 'ত্রিশাল পৌরসভা'] },
          { name_en: 'Bhaluka', name_bn: 'ভালুকা', unions: ['ভালুকা পৌরসভা', 'শিল্পাঞ্চল', 'সিডস্টোর'] },
          { name_en: 'Gafargaon', name_bn: 'গফরগাঁও', unions: ['গফরগাঁও পৌরসভা', 'পাঁচবাগ'] },
          { name_en: 'Phulpur', name_bn: 'ফুলপুর', unions: ['ফুলপুর পৌরসভা', 'রূপসী'] },
          { name_en: 'Tarakanda', name_bn: 'তারাকান্দা', unions: ['তারাকান্দা সদর', 'গালা'] },
          { name_en: 'Gouripur', name_bn: 'গৌরীপুর', unions: ['গৌরীপুর পৌরসভা', 'বোকাইনগর'] },
          { name_en: 'Haluaghat', name_bn: 'হালুয়াঘাট', unions: ['হালুয়াঘাট স্থলবন্দর', 'গজপাড়া'] },
          { name_en: 'Dhobaura', name_bn: 'ধোবাউড়া', unions: ['ধোবাউড়া সদর', 'দক্ষিণ মাইজপাড়া'] },
          { name_en: 'Ishwarganj', name_bn: 'ঈশ্বরগঞ্জ', unions: ['ঈশ্বরগঞ্জ পৌরসভা', 'উচাখিলা'] },
          { name_en: 'Nandail', name_bn: 'নান্দাইল', unions: ['নান্দাইল পৌরসভা', 'মুশুল্লি'] }
        ]
      },
      {
        name_en: 'Jamalpur',
        name_bn: 'জামালপুর',
        upazilas: [
          { name_en: 'Jamalpur Sadar', name_bn: 'জামালপুর সদর', unions: ['জামালপুর পৌরসভা', 'স্টেশন রোড', 'নরুন্দি'] },
          { name_en: 'Sarishabari', name_bn: 'সরিষাবাড়ী', unions: ['যমুনা সারকারখানা', 'সরিষাবাড়ী পৌরসভা'] },
          { name_en: 'Melandaha', name_bn: 'মেলান্দহ', unions: ['মেলান্দহ পৌরসভা', 'হাজরাবাড়ী'] },
          { name_en: 'Islampur', name_bn: 'ইসলামপুর', unions: ['ইসলামপুর পৌরসভা', 'গুঠাইল'] },
          { name_en: 'Dewanganj', name_bn: 'দেওয়ানগঞ্জ', unions: ['দেওয়ানগঞ্জ চিনিকল', 'দেওয়ানগঞ্জ পৌরসভা'] },
          { name_en: 'Madarganj', name_bn: 'মাদারগঞ্জ', unions: ['মাদারগঞ্জ পৌরসভা', 'জোড়খালী'] },
          { name_en: 'Bakshiganj', name_bn: 'বকশীগঞ্জ', unions: ['ধানুয়া কামালপুর স্থলবন্দর', 'বকশীগঞ্জ পৌরসভা'] }
        ]
      },
      {
        name_en: 'Netrokona',
        name_bn: 'নেত্রকোণা',
        upazilas: [
          { name_en: 'Netrokona Sadar', name_bn: 'নেত্রকোণা সদর', unions: ['নেত্রকোণা পৌরসভা', 'মোক্তারপাড়া', 'চলনবিল'] },
          { name_en: 'Durgapur', name_bn: 'দুর্গাপুর', unions: ['বিরিশিরি চীনা মাটির পাহাড়', 'দুর্গাপুর পৌরসভা'] },
          { name_en: 'Kalmakanda', name_bn: 'কলমাকান্দা', unions: ['কলমাকান্দা সদর', 'লেংগুরা'] },
          { name_en: 'Kendua', name_bn: 'কেন্দুয়া', unions: ['কেন্দুয়া পৌরসভা', 'রোয়াইলবাড়ি'] },
          { name_en: 'Mohanganj', name_bn: 'মোহনগঞ্জ', unions: ['হাওর পর্যটন', 'মোহনগঞ্জ পৌরসভা'] },
          { name_en: 'Barhatta', name_bn: 'বারহাট্টা', unions: ['বারহাট্টা সদর', 'বাউসী'] },
          { name_en: 'Purbadhala', name_bn: 'পূর্বধলা', unions: ['পূর্বধলা সদর', 'হোগলা'] }
        ]
      },
      {
        name_en: 'Sherpur',
        name_bn: 'শেরপুর',
        upazilas: [
          { name_en: 'Sherpur Sadar', name_bn: 'শেরপুর সদর', unions: ['শেরপুর পৌরসভা', 'নয়ানী বাজার', 'কামারিয়া'] },
          { name_en: 'Nalitabari', name_bn: 'নালিতাবাড়ী', unions: ['মধুটিলা ইকোপার্ক', 'নালিতাবাড়ী পৌরসভা'] },
          { name_en: 'Nakla', name_bn: 'নকলা', unions: ['নকলা পৌরসভা', 'চন্দ্রকোনা'] },
          { name_en: 'Sreebardi', name_bn: 'শ্রীবরদী', unions: ['শ্রীবরদী পৌরসভা', 'কর্ণঝোড়া'] },
          { name_en: 'Jhenaigati', name_bn: 'ঝিনাইগাতী', unions: ['গজনী অবকাশ কেন্দ্র', 'ঝিনাইগাতী সদর'] }
        ]
      }
    ]
  }
];

// Helper: All 64 districts in flat list
export const ALL_BANGLADESH_DISTRICTS: { name_en: string; name_bn: string; division_en: string; division_bn: string }[] = BANGLADESH_DIVISIONS.flatMap(div => 
  div.districts.map(dist => ({
    name_en: dist.name_en,
    name_bn: dist.name_bn,
    division_en: div.name_en,
    division_bn: div.name_bn
  }))
);

export interface LocationMatchQuery {
  division?: string;
  district?: string;
  upazila?: string;
  union?: string;
}

export interface ItemLocationData {
  country?: string;
  division?: string;
  district?: string;
  upazila?: string;
  union?: string;
  municipality?: string;
  ward?: string;
  address_bn?: string;
  address_en?: string;
}

export interface UpazilaSubAreas {
  municipalities: string[];
  unions: string[];
  wards: string[];
  all: string[];
}

/**
 * Standard 9 Wards for all Bangladesh local government units
 */
export const BANGLADESH_STANDARD_WARDS_BN = [
  '১ নং ওয়ার্ড',
  '২ নং ওয়ার্ড',
  '৩ নং ওয়ার্ড',
  '৪ নং ওয়ার্ড',
  '৫ নং ওয়ার্ড',
  '৬ নং ওয়ার্ড',
  '৭ নং ওয়ার্ড',
  '৮ নং ওয়ার্ড',
  '৯ নং ওয়ার্ড',
  'সংরক্ষিত মহিলা ওয়ার্ড (১-৩)'
];

export const BANGLADESH_STANDARD_WARDS_EN = [
  'Ward 1',
  'Ward 2',
  'Ward 3',
  'Ward 4',
  'Ward 5',
  'Ward 6',
  'Ward 7',
  'Ward 8',
  'Ward 9',
  'Reserved Ward (1-3)'
];

/**
 * Returns structured sub-areas (Municipalities, Unions, Wards) for any upazila
 */
export const getUpazilaSubAreas = (
  upazilaObj?: UpazilaInfo | null,
  fallbackName?: string,
  lang: 'bn' | 'en' = 'bn'
): UpazilaSubAreas => {
  const nameBn = upazilaObj?.name_bn || fallbackName || '';
  const nameEn = upazilaObj?.name_en || fallbackName || '';
  const isBn = lang === 'bn';

  const municipalities: string[] = [];
  const unions: string[] = [];
  const wards: string[] = isBn ? [...BANGLADESH_STANDARD_WARDS_BN] : [...BANGLADESH_STANDARD_WARDS_EN];

  if (isBn) {
    if (nameBn) {
      municipalities.push(`${nameBn} পৌরসভা`);
      municipalities.push(`${nameBn} পৌর সদর / বাণিজ্যিক এলাকা`);
    }
  } else {
    if (nameEn) {
      municipalities.push(`${nameEn} Municipality`);
      municipalities.push(`${nameEn} Sadar / Urban Center`);
    }
  }

  // Parse existing unions from upazilaObj
  const rawList = upazilaObj?.unions || [];
  for (const item of rawList) {
    const trimmed = item.trim();
    if (!trimmed) continue;
    if (trimmed.includes('পৌরসভা') || trimmed.toLowerCase().includes('municipality')) {
      if (!municipalities.includes(trimmed)) {
        municipalities.push(trimmed);
      }
    } else if (trimmed.includes('ওয়ার্ড') || trimmed.includes('ওয়ার্ড') || trimmed.toLowerCase().includes('ward') || trimmed.includes('সেক্টর')) {
      if (!wards.includes(trimmed)) {
        wards.push(trimmed);
      }
    } else {
      if (!unions.includes(trimmed)) {
        unions.push(trimmed);
      }
    }
  }

  // If no unions exist in raw list, add standard representative unions
  if (unions.length === 0) {
    if (isBn && nameBn) {
      unions.push(`${nameBn} সদর ইউনিয়ন`);
      unions.push(`${nameBn} উত্তর ইউনিয়ন`);
      unions.push(`${nameBn} দক্ষিণ ইউনিয়ন`);
      unions.push(`${nameBn} পূর্ব ইউনিয়ন`);
      unions.push(`${nameBn} পশ্চিম ইউনিয়ন`);
    } else if (!isBn && nameEn) {
      unions.push(`${nameEn} Sadar Union`);
      unions.push(`${nameEn} North Union`);
      unions.push(`${nameEn} South Union`);
      unions.push(`${nameEn} East Union`);
      unions.push(`${nameEn} West Union`);
    }
  }

  const allSet = new Set<string>([...municipalities, ...unions, ...wards]);
  return {
    municipalities,
    unions,
    wards,
    all: Array.from(allSet)
  };
};

/**
 * Normalizes Bengali & English text and numbers for resilient matching
 */
export const normalizeBengaliEnglish = (text?: string): string => {
  if (!text) return '';
  return text
    .toLowerCase()
    .replace(/[১]/g, '1')
    .replace(/[২]/g, '2')
    .replace(/[৩]/g, '3')
    .replace(/[৪]/g, '4')
    .replace(/[৫]/g, '5')
    .replace(/[৬]/g, '6')
    .replace(/[৭]/g, '7')
    .replace(/[৮]/g, '8')
    .replace(/[৯]/g, '9')
    .replace(/[০]/g, '0')
    .replace(/[\s\-_,./()]+/g, ' ')
    .trim();
};

interface ExtractedAreaTerm {
  raw: string;
  norm: string;
  num: string | null;
  stripped: string;
  isWard: boolean;
  isMuni: boolean;
}

const extractTermInfo = (str?: string): ExtractedAreaTerm => {
  const norm = normalizeBengaliEnglish(str);
  const numMatch = norm.match(/\d+/);
  const num = numMatch ? numMatch[0] : null;
  const isWard =
    norm.includes('ওয়ার্ড') ||
    norm.includes('ওয়ার্ড') ||
    norm.includes('ward') ||
    norm.includes('সেক্টর') ||
    !!num;
  const isMuni =
    norm.includes('পৌরসভা') ||
    norm.includes('পৌর এলাকা') ||
    norm.includes('municipality') ||
    norm.includes('pourashava');

  const stripped = norm
    .replace(
      /ইউনিয়ন পরিষদ|ইউনিয়ন পরিষদ|ইউনিয়ন|ইউনিয়ন|ইউপি|পৌরসভা|পৌর এলাকা|সিটি কর্পোরেশন|ওয়ার্ড|ওয়ার্ড|নং|নম্বর|ward|union|pourashava|municipality|এলাকা/g,
      ''
    )
    .trim();

  return {
    raw: str || '',
    norm,
    num,
    stripped,
    isWard,
    isMuni
  };
};

/**
 * Enhanced Area Matcher for Division, District, Upazila, Union, Municipality, and Ward
 */
export const isAreaMatch = (
  loc?: ItemLocationData | null,
  filter?: LocationMatchQuery | null
): boolean => {
  if (!filter) return true;
  const fDiv = (filter.division || '').trim().toLowerCase();
  const fDist = (filter.district || '').trim().toLowerCase();
  const fUpa = (filter.upazila || '').trim().toLowerCase();
  const fUn = (filter.union || '').trim();

  // If no filters are active, everything matches
  if (!fDiv && !fDist && !fUpa && !fUn) return true;

  // If filter is active but item has no location, it does not match
  if (!loc) return false;

  // Match Division
  if (fDiv) {
    const divObj = BANGLADESH_DIVISIONS.find(
      (d) => d.name_en.toLowerCase() === fDiv || d.name_bn === filter.division
    );
    const locDiv = (loc.division || '').trim().toLowerCase();
    const divMatches = divObj
      ? locDiv === divObj.name_en.toLowerCase() || (loc.division || '') === divObj.name_bn
      : locDiv === fDiv;
    if (!divMatches) return false;
  }

  // Match District
  if (fDist) {
    let targetDistEn = fDist;
    let targetDistBn = filter.district || '';
    for (const div of BANGLADESH_DIVISIONS) {
      const d = (div.districts || []).find(
        (x) => x.name_en.toLowerCase() === fDist || x.name_bn === filter.district
      );
      if (d) {
        targetDistEn = d.name_en.toLowerCase();
        targetDistBn = d.name_bn;
        break;
      }
    }
    const locDist = (loc.district || '').trim().toLowerCase();
    const distMatches =
      locDist === targetDistEn ||
      (loc.district || '').trim() === targetDistBn ||
      (locDist && targetDistEn.includes(locDist)) ||
      (locDist && locDist.includes(targetDistEn));
    if (!distMatches) return false;
  }

  // Match Upazila
  if (fUpa) {
    let targetUpaEn = fUpa;
    let targetUpaBn = filter.upazila || '';
    for (const div of BANGLADESH_DIVISIONS) {
      for (const dist of div.districts || []) {
        const u = (dist.upazilas || []).find(
          (x) => x.name_en.toLowerCase() === fUpa || x.name_bn === filter.upazila
        );
        if (u) {
          targetUpaEn = u.name_en.toLowerCase();
          targetUpaBn = u.name_bn;
          break;
        }
      }
    }
    const locUpa = (loc.upazila || '').trim().toLowerCase();
    const upaMatches =
      locUpa === targetUpaEn ||
      (loc.upazila || '').trim() === targetUpaBn ||
      (locUpa && targetUpaEn.includes(locUpa)) ||
      (locUpa && locUpa.includes(targetUpaEn));
    if (!upaMatches) return false;
  }

  // Match Union / Ward / Municipality
  if (fUn) {
    const f = extractTermInfo(fUn);

    const locCandidates = [
      loc.union,
      loc.municipality,
      loc.ward,
      loc.address_bn,
      loc.address_en
    ].filter(Boolean) as string[];

    if (locCandidates.length === 0) {
      return false;
    }

    const locExtracted = locCandidates.map((c) => extractTermInfo(c));

    // 1. If filter has a numeric ward (e.g. '২ নং ওয়ার্ড' or 'ওয়ার্ড ২' or 'Ward 2')
    if (f.num && (f.isWard || f.raw.includes('ওয়ার্ড') || f.raw.includes('ওয়ার্ড') || f.raw.toLowerCase().includes('ward'))) {
      const wardMatched = locExtracted.some(
        (item) => item.num === f.num || (item.isWard && item.norm.includes(f.num!))
      );
      if (wardMatched) return true;
    }

    // 2. If filter is Pourashabha / Municipality (e.g. 'সাভার পৌরসভা' or 'পৌরসভা')
    if (f.isMuni) {
      const muniMatched = locExtracted.some(
        (item) =>
          item.isMuni ||
          item.norm.includes('পৌরসভা') ||
          item.norm.includes('municipality') ||
          (f.stripped && item.norm.includes(f.stripped))
      );
      if (muniMatched) return true;
    }

    // 3. Compare stripped core names (e.g. 'মাওনা ইউনিয়ন' vs 'মাওনা', 'বিরুলিয়া' vs 'বিরুলিয়া')
    for (const item of locExtracted) {
      if (
        f.stripped &&
        item.stripped &&
        (item.stripped.includes(f.stripped) || f.stripped.includes(item.stripped))
      ) {
        return true;
      }
      if (item.norm.includes(f.norm) || f.norm.includes(item.norm)) {
        return true;
      }
    }

    return false;
  }

  return true;
};



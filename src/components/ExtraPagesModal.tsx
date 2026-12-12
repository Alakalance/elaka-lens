import React, { useState } from 'react';
import { Language, SiteSettings } from '../types';
import { t } from '../data/translations';
import { X, Mail, Phone, MapPin, Send, Check, Shield, FileText, HelpCircle, Megaphone } from 'lucide-react';

interface ExtraPagesModalProps {
  pageId: string | null;
  lang: Language;
  onClose: () => void;
  settings: SiteSettings;
  onSubmitAdProposal?: (proposal: {
    advertiser_name: string;
    phone: string;
    ad_type: string;
    notes?: string;
  }) => void;
}

export const ExtraPagesModal: React.FC<ExtraPagesModalProps> = ({
  pageId,
  lang,
  onClose,
  settings,
  onSubmitAdProposal
}) => {
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const [adName, setAdName] = useState('');
  const [adPhone, setAdPhone] = useState('');
  const [adType, setAdType] = useState('banner_728');
  const [adNotes, setAdNotes] = useState('');
  const [adSent, setAdSent] = useState(false);

  if (!pageId) return null;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => {
      setContactSent(false);
      setContactName('');
      setContactPhone('');
      setContactMessage('');
    }, 4000);
  };

  const handleAdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adName.trim() || !adPhone.trim()) return;

    onSubmitAdProposal?.({
      advertiser_name: adName.trim(),
      phone: adPhone.trim(),
      ad_type: adType,
      notes: adNotes.trim() || undefined
    });

    setAdSent(true);
    setAdName('');
    setAdPhone('');
    setAdNotes('');
    setTimeout(() => {
      setAdSent(false);
    }, 5000);
  };

  return (
    <div id="extra-pages-modal" className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-3xl bg-[#fffdf8] dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden my-auto border border-[#eae2d3] dark:border-slate-800 transition-colors">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-slate-900 dark:bg-slate-950 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <h2 className="text-base sm:text-lg font-bold">
              {pageId === 'about' && (lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us')}
              {pageId === 'contact' && (lang === 'bn' ? 'যোগাযোগ' : 'Contact Us')}
              {pageId === 'advertise' && (lang === 'bn' ? 'বিজ্ঞাপন দিন' : 'Advertise With Us')}
              {pageId === 'privacy' && (lang === 'bn' ? 'গোপনীয়তা নীতি' : 'Privacy Policy')}
              {pageId === 'terms' && (lang === 'bn' ? 'ব্যবহারের শর্তাবলী' : 'Terms of Service')}
              {pageId === 'disclaimer' && (lang === 'bn' ? 'দায়িত্ব অস্বীকার' : 'Disclaimer')}
              {pageId === 'editorial' && (lang === 'bn' ? 'সম্পাদকীয় নীতিমালা' : 'Editorial Policy')}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center font-bold transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto space-y-6 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          {/* ABOUT US */}
          {pageId === 'about' && (
            <div className="space-y-4">
              <div className="bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl p-4 text-sky-950 dark:text-sky-200">
                <h3 className="text-lg font-bold mb-1">
                  {lang === 'bn' ? '“আপনার এলাকার খবর, তথ্য ও দৃষ্টি”' : '“Your Grassroots News, Services & Voice”'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {lang === 'bn'
                    ? 'এলাকালেন্স (ElakaLens) কেবল একটি সাধারণ অনলাইন পত্রিকা নয়; এটি তৃণমূল বাংলাদেশের জেলা, উপজেলা, থানা, পৌরসভা ও ইউনিয়ন পর্যায়ের মানুষের অধিকার, উন্নয়ন, সমস্যা ও প্রাত্যহিক দরকারি তথ্যের একটি ডিজিটাল নাগরিক দর্পণ।'
                    : 'ElakaLens is a dedicated bilingual regional news and community intelligence platform, serving grassroots citizens across districts, upazilas, municipalities, and unions throughout Bangladesh with verified reporting and vital civic data.'}
                </p>
              </div>
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base">
                {lang === 'bn' ? 'আমাদের মূল দর্শন ও লক্ষ্য:' : 'Our Core Philosophy & Mission:'}
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                <li>
                  <strong>{lang === 'bn' ? 'তৃণমূল সাংবাদিকতা:' : 'Grassroots Journalism:'}</strong>{' '}
                  {lang === 'bn'
                    ? 'জাতীয় গণমাধ্যমে উপেক্ষিত প্রত্যন্ত অঞ্চলের মানুষের বাস্তব সংকট ও সম্ভাবনা তুলে ধরা।'
                    : 'Amplifying local voices, highlighting village-level challenges, civic rights, and development initiatives often overlooked by mainstream media.'}
                </li>
                <li>
                  <strong>{lang === 'bn' ? 'নাগরিক সেবার ওয়ান-স্টপ হাব:' : 'One-Stop Civic Services:'}</strong>{' '}
                  {lang === 'bn'
                    ? 'খবরের পাশাপাশি এলাকার ডাক্তার, দৈনিক বাজার দর, রক্তের গ্রুপ, জরুরি ৯৯৯ হেল্পলাইন, চাকরির বিজ্ঞপ্তি ও সরকারি নোটিশ তাৎক্ষণিক প্রদান।'
                    : 'Delivering practical everyday information—verified doctors, daily commodity prices, blood donors, 999 hotlines, regional job circulars, and official govt notices.'}
                </li>
                <li>
                  <strong>{lang === 'bn' ? 'সত্যতা ও নিরপেক্ষতা:' : 'Factual Verification:'}</strong>{' '}
                  {lang === 'bn'
                    ? 'কোনো গুজবের স্থান নেই; প্রতিটি সংবাদের সুনির্দিষ্ট উৎস ও সত্যতা নিশ্চিতকরণ।'
                    : 'Zero tolerance for misinformation. Every report is backed by firsthand witness accounts or verified civic authorities.'}
                </li>
                <li>
                  <strong>{lang === 'bn' ? 'দ্বিভাষিক প্ল্যাটফর্ম:' : 'Bilingual Accessibility:'}</strong>{' '}
                  {lang === 'bn'
                    ? 'বাংলা ভাষাভাষী সাধারণ মানুষের জন্য সহজবোধ্য বাংলা এবং বৈশ্বিক পাঠকদের জন্য ইংরেজি সংস্করণ।'
                    : 'Complete coverage in accessible Bengali for local citizens and clear English for expatriates, researchers, and global readers.'}
                </li>
              </ul>
            </div>
          )}

          {/* CONTACT US */}
          {pageId === 'contact' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-[#f6efe3] dark:bg-slate-800/70 border border-[#eae2d3] dark:border-slate-700 rounded-xl text-center">
                  <Mail className="w-6 h-6 text-sky-600 dark:text-sky-400 mx-auto mb-2" />
                  <div className="font-bold text-xs text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? 'ইমেইল করুন' : 'Email Us'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{settings.contact_email}</div>
                </div>
                <div className="p-4 bg-[#f6efe3] dark:bg-slate-800/70 border border-[#eae2d3] dark:border-slate-700 rounded-xl text-center">
                  <Phone className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
                  <div className="font-bold text-xs text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? 'হটলাইন কল' : 'Call Hotline'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{settings.contact_phone}</div>
                </div>
                <div className="p-4 bg-[#f6efe3] dark:bg-slate-800/70 border border-[#eae2d3] dark:border-slate-700 rounded-xl text-center">
                  <MapPin className="w-6 h-6 text-red-600 dark:text-red-400 mx-auto mb-2" />
                  <div className="font-bold text-xs text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? 'প্রধান কার্যালয়' : 'Head Office'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{settings.address}</div>
                </div>
              </div>

              <form onSubmit={handleContactSubmit} className="bg-[#f6efe3] dark:bg-slate-800/80 p-5 rounded-xl border border-[#eae2d3] dark:border-slate-700 space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                  {lang === 'bn' ? 'আমাদের কাছে সরাসরি বার্তা পাঠান' : 'Send Us a Direct Message'}
                </h4>

                {contactSent && (
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs rounded-lg flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      {lang === 'bn'
                        ? 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে! আমাদের টিম শীঘ্রই যোগাযোগ করবে।'
                        : 'Your message has been sent successfully! Our editorial desk will be in touch shortly.'}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={lang === 'bn' ? 'আপনার নাম' : 'Your Name'}
                    className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg p-2.5 text-xs outline-none focus:ring-2 focus:ring-sky-400"
                  />
                  <input
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder={lang === 'bn' ? 'মোবাইল নম্বর' : 'Phone / Mobile Number'}
                    className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg p-2.5 text-xs outline-none focus:ring-2 focus:ring-sky-400"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder={lang === 'bn' ? 'আপনার বক্তব্য বা এলাকার সংবাদের তথ্য লিখুন...' : 'Enter your news tip, inquiry or feedback...'}
                  className="w-full bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg p-2.5 text-xs outline-none focus:ring-2 focus:ring-sky-400"
                ></textarea>
                <button
                  type="submit"
                  className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-lg text-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'বার্তা প্রেরণ করুন' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          )}

          {/* ADVERTISE */}
          {pageId === 'advertise' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base mb-1">
                  {lang === 'bn' ? 'বিজ্ঞাপনের মাধ্যমে স্থানীয় ক্রেতাদের কাছে পৌঁছান' : 'Reach Local Customers Across Bangladesh'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {lang === 'bn'
                    ? 'এলাকালেন্সের প্রতিটি ভিজিটর আপনার নির্দিষ্ট জেলা ও উপজেলার বাসিন্দা। আপনার ক্লিনিক, শোরুম, রেস্টুরেন্ট বা ব্যবসার বিজ্ঞাপনে পান সর্বোচ্চ রিটার্ন।'
                    : 'Every visitor on ElakaLens comes directly from your targeted district or upazila. Gain exceptional local reach and return on investment for your clinic, showroom, brand or enterprise.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-4 bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl">
                  <div className="font-bold text-sky-900 dark:text-sky-200 text-sm">
                    {lang === 'bn' ? 'হেডার ব্যানার (728x90)' : 'Header Banner (728x90)'}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 mt-1">
                    {lang === 'bn' ? 'সব পেজের শীর্ষে দৃশ্যমান' : 'Prime visibility atop all pages'}
                  </div>
                  <div className="font-extrabold text-sky-700 dark:text-sky-400 text-base mt-2">
                    {lang === 'bn' ? 'দাম জানতে যোগাযোগ করুন' : 'Contact for pricing'}
                  </div>
                </div>
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl">
                  <div className="font-bold text-emerald-900 dark:text-emerald-200 text-sm">
                    {lang === 'bn' ? 'সাইডবার ব্যানার (300x250)' : 'Sidebar Banner (300x250)'}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 mt-1">
                    {lang === 'bn' ? 'প্রতিটি খবরের পাশে ও সাইডবারে' : 'High engagement adjacent to news'}
                  </div>
                  <div className="font-extrabold text-emerald-700 dark:text-emerald-400 text-base mt-2">
                    {lang === 'bn' ? 'দাম জানতে যোগাযোগ করুন' : 'Contact for pricing'}
                  </div>
                </div>
                <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl">
                  <div className="font-bold text-amber-900 dark:text-amber-200 text-sm">
                    {lang === 'bn' ? 'ডিরেক্টরি স্পন্সরড লিস্টিং' : 'Directory Sponsored Listing'}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 mt-1">
                    {lang === 'bn' ? 'ব্যবসায়িক ডিরেক্টরিতে শীর্ষে অবস্থান' : 'Top position in regional directory'}
                  </div>
                  <div className="font-extrabold text-amber-700 dark:text-amber-400 text-base mt-2">
                    {lang === 'bn' ? 'দাম জানতে যোগাযোগ করুন' : 'Contact for pricing'}
                  </div>
                </div>
              </div>

              <form onSubmit={handleAdSubmit} className="bg-[#f6efe3] dark:bg-slate-800/80 p-5 rounded-xl border border-[#eae2d3] dark:border-slate-700 space-y-3">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                  {lang === 'bn' ? 'বিজ্ঞাপন বুকিং বা অনুসন্ধানের জন্য তথ্য দিন' : 'Ad Booking & Inquiries'}
                </h4>

                {adSent && (
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs rounded-lg flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      {lang === 'bn'
                        ? 'আপনার বিজ্ঞাপন প্রস্তাব গ্রহণ করা হয়েছে! আমাদের বিজ্ঞাপন বিভাগ আপনার সাথে যোগাযোগ করবে।'
                        : 'Your advertising request has been received! Our commercial department will get back to you.'}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={adName}
                    onChange={(e) => setAdName(e.target.value)}
                    placeholder={lang === 'bn' ? 'প্রতিষ্ঠান অথবা আপনার নাম' : 'Company or Full Name'}
                    className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg p-2.5 text-xs outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <input
                    type="tel"
                    required
                    value={adPhone}
                    onChange={(e) => setAdPhone(e.target.value)}
                    placeholder={lang === 'bn' ? 'যোগাযোগের মোবাইল নম্বর' : 'Phone / Mobile Number'}
                    className="bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg p-2.5 text-xs outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <select
                  value={adType}
                  onChange={(e) => setAdType(e.target.value)}
                  className="w-full bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg p-2.5 text-xs outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <option value="banner_728">
                    {lang === 'bn' ? 'হেডার ব্যানার (728x90)' : 'Header Banner (728x90)'}
                  </option>
                  <option value="sidebar_300">
                    {lang === 'bn' ? 'সাইডবার স্কয়ার ব্যানার (300x250)' : 'Sidebar Square Banner (300x250)'}
                  </option>
                  <option value="portal_sidebar">
                    {lang === 'bn' ? 'পোর্টাল বাম/ডান সাইডবার ব্যানার (160x600)' : 'Portal Left/Right Sidebar (160x600)'}
                  </option>
                  <option value="in_article">
                    {lang === 'bn' ? 'খবরের মাঝখানে ইন-আর্টিকেল ব্যানার' : 'In-Article / News Grid Banner'}
                  </option>
                  <option value="bottom_sticky">
                    {lang === 'bn' ? 'নিচ থেকে আপ হওয়া স্লাইড-আপ ব্যানার' : 'Bottom Slide-Up Sticky Banner'}
                  </option>
                  <option value="directory">
                    {lang === 'bn' ? 'বিজনেস ডিরেক্টরি স্পন্সর প্যাকেজ' : 'Business Directory Sponsored Package'}
                  </option>
                  <option value="custom">
                    {lang === 'bn' ? 'কাস্টম প্রমোশন ও স্পন্সরড নিউজ' : 'Custom Promotion & Sponsored Feature'}
                  </option>
                </select>
                <textarea
                  rows={2}
                  value={adNotes}
                  onChange={(e) => setAdNotes(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'বিজ্ঞাপনের বিবরণ, লক্ষ্যমাত্রার জেলা/উপজেলা বা বাজেট লিখুন (ঐচ্ছিক)'
                      : 'Target district/upazila, duration or campaign notes (Optional)'
                  }
                  className="w-full bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg p-2.5 text-xs outline-none focus:ring-2 focus:ring-amber-400"
                />
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-4 py-2 rounded-lg text-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <Megaphone className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'বিজ্ঞাপন প্রস্তাব পাঠান' : 'Submit Advertising Request'}</span>
                </button>
              </form>
            </div>
          )}

          {/* PRIVACY POLICY */}
          {pageId === 'privacy' && (
            <div className="space-y-4 text-xs sm:text-sm">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">
                {lang === 'bn' ? 'গোপনীয়তা নীতি' : 'Privacy Policy'}
              </h3>
              <p>
                {lang === 'bn'
                  ? 'এলাকালেন্স (ElakaLens) এর ব্যবহারকারীদের ব্যক্তিগত তথ্যের সুরক্ষাকে সর্বোচ্চ প্রাধান্য দেয়। এই সাইট পরিদর্শনের মাধ্যমে আপনি আমাদের নীতিমালার সাথে একমত পোষণ করছেন।'
                  : 'ElakaLens respects your privacy and is committed to protecting any personal data collected while browsing our portal. By using this service, you consent to our practices described herein.'}
              </p>
              <h4 className="font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn' ? 'আমরা কী তথ্য সংগ্রহ করি:' : 'Information We Collect:'}
              </h4>
              <p>
                {lang === 'bn'
                  ? 'মন্তব্য করা, বিজ্ঞাপন অনুসন্ধান বা সংশোধনী পাঠানোর সময় আপনার নাম ও ফোন নম্বর কেবল যোগাযোগের উদ্দেশ্যে সাময়িকভাবে সংরক্ষিত হয়। আমরা কখনো কোনো তৃতীয় পক্ষের কাছে ব্যবহারকারীর তথ্য বিক্রয় করি না।'
                  : 'When submitting comments, advertising inquiries, or information corrections, we collect your name and telephone number solely for verification and communication. We never sell or share user details with unauthorized third parties.'}
              </p>
              <h4 className="font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn' ? 'বিজ্ঞাপন ও কুকিজ (Cookies):' : 'Advertising & Cookies:'}
              </h4>
              <p>
                {lang === 'bn'
                  ? 'সাইটের পারফরম্যান্স ও ব্যানার প্রদর্শনের জন্য গুগল অ্যানালিটিক্স এবং Adsterra নেটওয়ার্কের সাধারণ কুকিজ ব্যবহার হতে পারে। ব্রাউজার সেটিংস থেকে যেকোনো সময় কুকিজ নিষ্ক্রিয় করা সম্ভব।'
                  : 'Standard performance and anonymous analytics cookies may be stored by analytics or advertising networks to deliver regionally relevant banners. Users can disable cookies via browser preferences at any time.'}
              </p>
            </div>
          )}

          {/* TERMS */}
          {pageId === 'terms' && (
            <div className="space-y-4 text-xs sm:text-sm">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">
                {lang === 'bn' ? 'ব্যবহারের সাধারণ শর্তাবলী' : 'Terms of Service'}
              </h3>
              <p>
                {lang === 'bn'
                  ? '১. এলাকালেন্সের সকল সংবাদ, প্রতিবেদন, ছবি ও গ্রাফিক্সের স্বত্বাধিকার এলাকালেন্স কর্তৃপক্ষের। বিনা অনুমতিতে বাণিজ্যিক উদ্দেশ্যে হুবহু কপি করা কপিরাইট আইনের লঙ্ঘন।'
                  : '1. All journalism, photographs, graphics, and articles published on ElakaLens are copyrighted. Unauthorized commercial duplication without written permission is strictly prohibited under copyright law.'}
              </p>
              <p>
                {lang === 'bn'
                  ? '২. পাঠকদের কোনো মন্তব্য আইনবিরোধী, কুরুচিপূর্ণ বা সাম্প্রদায়িক বিদ্বেষমূলক হলে তা সম্পাদনা বা মুছে দেওয়ার সম্পূর্ণ অধিকার সম্পাদকীয় বোর্ডের থাকবে।'
                  : '2. Reader comments that violate legal standards, incite hate speech, or spread defamation will be moderated or removed by our editorial board.'}
              </p>
              <p>
                {lang === 'bn'
                  ? '৩. এলাকালেন্স স্থানীয় নাগরিক স্বার্থে কাজ করে, তাই বিভ্রান্তিকর তথ্য পরিহার করাই আমাদের অঙ্গীকার।'
                  : '3. ElakaLens acts in public and civic interest; preserving integrity and discouraging rumor propagation is our highest ethical obligation.'}
              </p>
            </div>
          )}

          {/* DISCLAIMER */}
          {pageId === 'disclaimer' && (
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-950 dark:text-amber-200 font-medium">
                ⚠️ {lang === 'bn' ? 'দায়িত্ব অস্বীকার ও তথ্যের নির্ভরযোগ্যতা সংক্রান্ত ঘোষণা' : 'Disclaimer & Data Accuracy Notice'}
              </div>
              <p>
                {lang === 'bn'
                  ? '১. বাজার দর: নিত্যপ্রয়োজনীয় পণ্যের বাজার দর স্থানীয় কাঁচাবাজারের ওঠানামার ওপর নির্ভরশীল। এলাকালেন্সে প্রদর্শিত দর সাধারণ গড়ের ওপর ভিত্তি করে প্রদত্ত।'
                  : '1. Commodity Prices: Market retail prices vary rapidly across raw local markets. Figures shown on ElakaLens reflect representative regional medians.'}
              </p>
              <p>
                {lang === 'bn'
                  ? '২. ডাক্তার ও রক্তের তথ্য: জরুরি সেবায় প্রদত্ত ডাক্তারদের চেম্বার সময়সূচি ও রক্তদাতাদের ফোন নম্বর ভলান্টিয়ার সূত্রে সংগৃহীত। ব্যবহারের পূর্বে নিজ দায়িত্বে ফোনে নিশ্চিত হওয়া বাঞ্ছনীয়।'
                  : '2. Medical & Blood Information: Doctor chamber schedules and blood donor phone numbers are sourced from local volunteers. Users are advised to confirm availability by calling ahead.'}
              </p>
              <p>
                {lang === 'bn'
                  ? '৩. বিজ্ঞাপন: সাইটে প্রদর্শিত কোনো পণ্যের গুণগত মান বা লেনদেনের দায় সম্পূর্ণ সংশ্লিষ্ট বিজ্ঞাপনদাতার।'
                  : '3. Commercial Ads: Product warranties, claims, or transactions stemming from advertisements are strictly the responsibility of respective advertisers.'}
              </p>
            </div>
          )}

          {/* EDITORIAL POLICY */}
          {pageId === 'editorial' && (
            <div className="space-y-4 text-xs sm:text-sm">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">
                {lang === 'bn' ? 'সম্পাদকীয় নীতিমালা' : 'Editorial Policy'}
              </h3>
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'bn'
                  ? 'বস্তুনিষ্ঠতা, সততা এবং জনস্বার্থ—এ তিনটি মূল ভিত্তির ওপর এলাকালেন্সের সম্পাদকীয় নীতিমালা প্রতিষ্ঠিত।'
                  : 'Objectivity, verifiable truth, and public interest form the cornerstone of ElakaLens journalism.'}
              </p>
              <div className="space-y-2">
                <div>
                  <strong>{lang === 'bn' ? '১. উৎস উল্লেখ বাধ্যতামূলক:' : '1. Mandatory Attribution:'}</strong>{' '}
                  {lang === 'bn'
                    ? 'প্রতিটি সংবাদের ক্ষেত্রে স্থানীয় প্রত্যক্ষদর্শী, সরকারি বিজ্ঞপ্তি বা প্রাতিষ্ঠানিক উৎস বাধ্যতামূলকভাবে যাচাই ও উল্লেখ করা হয়।'
                    : 'Every published story must verify and document authoritative sources, local eyewitnesses, or official civic releases.'}
                </div>
                <div>
                  <strong>{lang === 'bn' ? '২. ভুল সংশোধন:' : '2. Rapid Corrections:'}</strong>{' '}
                  {lang === 'bn'
                    ? 'কোনো প্রতিবেদনে অনিচ্ছাকৃত ত্রুটি ধরা পড়লে দ্রুততম সময়ে তা সংশোধন করা হয় এবং নোট সংযুক্ত করা হয়।'
                    : 'Any factual inadvertent error is promptly corrected transparently with an editorial note.'}
                </div>
                <div>
                  <strong>{lang === 'bn' ? '৩. এআই ও অটোমেশন নিয়ন্ত্রণ:' : '3. Human-in-the-Loop AI & Automation:'}</strong>{' '}
                  {lang === 'bn'
                    ? 'কোনো অটোমেটেড (n8n/AI) সংবাদ সরাসরি প্রকাশিত হয় না; সম্পাদকীয় পর্যালোচনার পর মানব সম্পাদকের অনুমোদন পেলেই তা সাইটে যায়।'
                    : 'No automated workflow (e.g., n8n or AI summarizers) publishes directly to production. Human editor oversight and verification is mandatory.'}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

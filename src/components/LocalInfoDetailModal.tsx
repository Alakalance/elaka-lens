import React, { useState } from 'react';
import { LocalInfoItem, Language } from '../types';
import { t, translateCategory, formatBilingualLocation } from '../data/translations';
import {
  X,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  Share2,
  Copy,
  Check,
  Send,
  Building,
  Flag
} from 'lucide-react';

interface LocalInfoDetailModalProps {
  item: LocalInfoItem | null;
  lang: Language;
  onClose: () => void;
}

export const LocalInfoDetailModal: React.FC<LocalInfoDetailModalProps> = ({
  item,
  lang,
  onClose
}) => {
  const [copied, setCopied] = useState(false);
  const [showCorrectionForm, setShowCorrectionForm] = useState(false);
  const [correctionText, setCorrectionText] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  if (!item) return null;

  const title = lang === 'bn' ? item.title_bn : (item.title_en || item.title_bn);
  const details = lang === 'bn' ? item.details_bn : (item.details_en || item.details_bn);
  const address = lang === 'bn' ? item.location.address_bn : (item.location.address_en || item.location.address_bn);
  const timing = lang === 'bn' ? item.timing_bn : (item.timing_en || item.timing_bn);

  const currentUrl = `${window.location.origin}/?category=${encodeURIComponent(item.category)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!correctionText.trim()) return;
    setReportSubmitted(true);
    setCorrectionText('');
    setTimeout(() => {
      setShowCorrectionForm(false);
      setReportSubmitted(false);
    }, 3000);
  };

  return (
    <div id="local-info-detail-modal" className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex justify-center p-2 sm:p-4 md:p-6">
      <div className="relative w-full max-w-2xl bg-[#fffdf8] dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden my-auto border border-[#eae2d3] dark:border-slate-800 transition-colors">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-5 py-3.5 border-b border-[#eae2d3] dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded">
              {translateCategory(item.category, lang).toUpperCase()}
            </span>
            {item.is_verified ? (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                {t('local_info_detail.verified', lang)}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                {t('local_info_detail.unverified', lang)}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#f3ede1] dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center font-bold transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 max-h-[80vh] overflow-y-auto">
          {item.is_sample && (
            <div className="mb-3 inline-flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs px-2.5 py-1 rounded-md">
              <span>⚠️</span>
              <span>{t('sections.sample_notice', lang)}</span>
            </div>
          )}

          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug mb-4">
            {title}
          </h2>

          {/* Location & Quick Summary Box */}
          <div className="bg-[#f6efe3] dark:bg-slate-800/70 border border-[#eae2d3] dark:border-slate-700 rounded-xl p-4 space-y-3 mb-6 text-xs sm:text-sm">
            <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
              <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong>{t('local_info_detail.address', lang)}: </strong>
                <span>{address ? `${address}, ` : ''}{formatBilingualLocation(item.location, lang)}</span>
              </div>
            </div>

            {item.contact_phone && (
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Phone className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                <div>
                  <strong>{t('local_info_detail.contact', lang)}: </strong>
                  <a href={`tel:${item.contact_phone}`} className="text-sky-600 dark:text-sky-400 font-bold hover:underline">
                    {item.contact_phone}
                  </a>
                </div>
              </div>
            )}

            {timing && (
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <div>
                  <strong>{t('local_info_detail.timing', lang)}: </strong>
                  <span>{timing}</span>
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-[#eae2d3] dark:border-slate-700 text-[11px] text-slate-500 dark:text-slate-400 flex justify-between items-center">
              <span>{t('local_info_detail.last_updated', lang)}: {new Date(item.last_updated).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US')}</span>
              <span>👁️ {item.views} {lang === 'bn' ? 'বার দেখা হয়েছে' : 'views'}</span>
            </div>
          </div>

          {/* Details Narrative */}
          <div className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6 space-y-3">
            <p className="whitespace-pre-line">{details}</p>
          </div>

          {/* Category Extra Data (e.g. commodities list, doctor info, blood donors) */}
          {item.category === 'market' && item.extra_data?.items && (
            <div className="mb-6 overflow-x-auto rounded-xl border border-[#eae2d3] dark:border-slate-700">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="bg-[#f3ede1] dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="p-3">{lang === 'bn' ? 'পণ্যের নাম' : 'Commodity'}</th>
                    <th className="p-3">{lang === 'bn' ? 'আজকের মূল্য' : 'Today Price'}</th>
                    <th className="p-3">{lang === 'bn' ? 'বাজার পরিস্থিতি' : 'Market Trend'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {item.extra_data.items.map((it: any, i: number) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                      <td className="p-3 font-semibold text-slate-900 dark:text-slate-100">
                        {lang === 'bn' ? it.name_bn : (it.name_en || it.name_bn)}
                      </td>
                      <td className="p-3 font-bold text-sky-700 dark:text-sky-400">{it.price}</td>
                      <td className="p-3">
                        {it.trend === 'down' && <span className="text-emerald-600 dark:text-emerald-400 font-bold">{lang === 'bn' ? '📉 কমেছে' : '📉 Decreased'}</span>}
                        {it.trend === 'up' && <span className="text-red-600 dark:text-red-400 font-bold">{lang === 'bn' ? '📈 বৃদ্ধি' : '📈 Increased'}</span>}
                        {it.trend === 'stable' && <span className="text-slate-600 dark:text-slate-400 font-bold">{lang === 'bn' ? '➡️ স্থিতিশীল' : '➡️ Stable'}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {item.category === 'emergency' && item.extra_data?.contacts && (
            <div className="mb-6 space-y-2">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                {lang === 'bn' ? 'জরুরি যোগাযোগ তালিকা:' : 'Emergency Hotlines:'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {item.extra_data.contacts.map((c: any, i: number) => (
                  <div key={i} className="p-2.5 bg-red-50 dark:bg-red-950/40 rounded-lg border border-red-200 dark:border-red-800 flex justify-between items-center">
                    <span className="font-medium text-slate-800 dark:text-slate-200">{lang === 'bn' ? c.label_bn : (c.label_en || c.label_bn)}</span>
                    <a href={`tel:${c.number}`} className="font-bold text-red-700 dark:text-red-400 bg-[#fffdf8] dark:bg-slate-900 px-2 py-0.5 rounded border border-red-300 dark:border-red-700">
                      {c.number}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item.category === 'blood' && item.extra_data?.donors && (
            <div className="mb-6 space-y-2">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                {lang === 'bn' ? 'স্বেচ্ছাসেবী রক্তদাতা তালিকা:' : 'Voluntary Blood Donors:'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {item.extra_data.donors.map((d: any, i: number) => (
                  <div key={i} className="p-2.5 bg-rose-50 dark:bg-rose-950/40 rounded-lg border border-rose-200 dark:border-rose-800 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-slate-100">{d.name} <span className="text-rose-700 dark:text-rose-400 font-black">({d.group})</span></div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{d.location}</div>
                    </div>
                    <a href={`tel:${d.phone}`} className="font-bold text-white bg-rose-600 hover:bg-rose-700 px-2.5 py-1 rounded transition">
                      {lang === 'bn' ? 'কল' : 'Call'}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {item.category === 'transport' && item.extra_data?.routes && (
            <div className="mb-6 space-y-2">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                {lang === 'bn' ? 'পরিবহন ও সময়সূচি:' : 'Transport & Timetable:'}
              </h4>
              <div className="space-y-1.5 text-xs">
                {item.extra_data.routes.map((r: any, i: number) => (
                  <div key={i} className="p-2.5 bg-teal-50 dark:bg-teal-950/40 rounded-lg border border-teal-200 dark:border-teal-800 flex justify-between items-center">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100">{r.service}</span>
                      <span className="text-slate-500 dark:text-slate-400 ml-2">({r.from} ➔ {r.to})</span>
                    </div>
                    <span className="font-bold text-teal-800 dark:text-teal-300 bg-[#fffdf8] dark:bg-slate-900 px-2 py-0.5 rounded border border-teal-300 dark:border-teal-700">
                      {r.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#eae2d3] dark:border-slate-800">
            {item.contact_phone && (
              <a
                href={`tel:${item.contact_phone}`}
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-lg text-xs transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{t('local_info_detail.call_now', lang)}</span>
              </a>
            )}

            {item.map_url && (
              <a
                href={item.map_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-lg text-xs transition"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{t('local_info_detail.view_map', lang)}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 bg-[#f3ede1] dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (lang === 'bn' ? 'লিংক কপি হয়েছে' : 'Link Copied') : (lang === 'bn' ? 'লিংক কপি' : 'Copy Link')}</span>
            </button>

            <button
              onClick={() => setShowCorrectionForm(!showCorrectionForm)}
              className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 bg-[#f6efe3] dark:bg-slate-800/80 hover:bg-red-50 dark:hover:bg-red-950/30 border border-[#eae2d3] dark:border-slate-700 px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ml-auto"
            >
              <Flag className="w-3.5 h-3.5 text-red-500" />
              <span>{t('local_info_detail.report_correction', lang)}</span>
            </button>
          </div>

          {/* Report Correction Dropdown Form */}
          {showCorrectionForm && (
            <form onSubmit={handleReportSubmit} className="mt-4 p-4 bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-xs space-y-3">
              <h4 className="font-bold text-amber-950 dark:text-amber-300 flex items-center gap-1.5">
                <Flag className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                <span>{lang === 'bn' ? 'সঠিক তথ্য বা সংশোধনী প্রস্তাব পাঠান' : 'Suggest an update or report error'}</span>
              </h4>
              {reportSubmitted ? (
                <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 rounded font-semibold">
                  {t('local_info_detail.report_sent', lang)}
                </div>
              ) : (
                <>
                  <textarea
                    rows={2}
                    required
                    value={correctionText}
                    onChange={(e) => setCorrectionText(e.target.value)}
                    placeholder={lang === 'bn' ? 'কোন তথ্যটি ভুল এবং সঠিক তথ্য কী হবে তা সংক্ষেপে লিখুন...' : 'Briefly describe what information is incorrect and the correct details...'}
                    className="w-full bg-[#fffdf8] dark:bg-slate-900 border border-[#ddd2bd] dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded p-2 text-xs outline-none focus:ring-2 focus:ring-amber-400"
                  ></textarea>
                  <button
                    type="submit"
                    className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-3 py-1.5 rounded transition cursor-pointer"
                  >
                    {lang === 'bn' ? 'রিপোর্ট পাঠান' : 'Submit Report'}
                  </button>
                </>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { Language } from '../types';
import {
  BANGLADESH_DIVISIONS,
  DistrictInfo,
  UpazilaInfo,
  getUpazilaSubAreas,
  UpazilaSubAreas
} from '../data/bangladeshAreas';
import { t } from '../data/translations';
import {
  MapPin,
  X,
  Compass,
  CheckCircle2,
  Building2,
  Trees,
  Hash,
  Search,
  Layers,
  ChevronRight
} from 'lucide-react';

export interface AreaFilterState {
  division: string;
  district: string;
  upazila: string;
  union: string;
}

interface AreaSelectorBarProps {
  lang: Language;
  filter: AreaFilterState;
  onFilterChange: (filter: AreaFilterState) => void;
  totalFilteredCount?: number;
}

export const AreaSelectorBar: React.FC<AreaSelectorBarProps> = ({
  lang,
  filter,
  onFilterChange,
  totalFilteredCount
}) => {
  const [unionSearchInput, setUnionSearchInput] = useState(filter.union || '');

  const divFilter = (filter?.division || '').toLowerCase().trim();
  const distFilter = (filter?.district || '').toLowerCase().trim();
  const upaFilter = (filter?.upazila || '').toLowerCase().trim();

  // Find currently selected division object
  const currentDivisionObj = useMemo(() => {
    if (!divFilter) return undefined;
    return BANGLADESH_DIVISIONS.find(
      (d) => d.name_en.toLowerCase() === divFilter || d.name_bn === filter?.division
    );
  }, [divFilter, filter?.division]);

  // Districts list: If division selected, show division's districts. If not, provide all 64 districts!
  const availableDistricts = useMemo(() => {
    if (currentDivisionObj) {
      return currentDivisionObj.districts || [];
    }
    // Flatten all 64 districts
    return BANGLADESH_DIVISIONS.flatMap((d) => d.districts || []);
  }, [currentDivisionObj]);

  // Find currently selected district object
  const currentDistrictObj = useMemo(() => {
    if (!distFilter) return undefined;
    for (const div of BANGLADESH_DIVISIONS) {
      const found = (div.districts || []).find(
        (d) => d.name_en.toLowerCase() === distFilter || d.name_bn === filter?.district
      );
      if (found) return found;
    }
    return undefined;
  }, [distFilter, filter?.district]);

  // Upazilas list for selected district
  const availableUpazilas = useMemo(() => {
    if (!currentDistrictObj) return [];
    return currentDistrictObj.upazilas || [];
  }, [currentDistrictObj]);

  // Find currently selected upazila object
  const currentUpazilaObj = useMemo(() => {
    if (!upaFilter || !availableUpazilas.length) return undefined;
    return availableUpazilas.find(
      (u) => u.name_en.toLowerCase() === upaFilter || u.name_bn === filter?.upazila
    );
  }, [upaFilter, availableUpazilas, filter?.upazila]);

  // Sub-areas (Municipalities, Unions, Wards) for the selected upazila
  const subAreas: UpazilaSubAreas = useMemo(() => {
    if (!filter.upazila) {
      // If only district is selected, provide district sadar options
      return {
        municipalities: currentDistrictObj
          ? (lang === 'bn'
              ? [`${currentDistrictObj.name_bn} পৌরসভা`, `${currentDistrictObj.name_bn} সদর`]
              : [`${currentDistrictObj.name_en} Municipality`, `${currentDistrictObj.name_en} Sadar`])
          : [],
        unions: [],
        wards: lang === 'bn' ? ['১ নং ওয়ার্ড', '২ নং ওয়ার্ড', '৩ নং ওয়ার্ড', '৪ নং ওয়ার্ড', '৫ নং ওয়ার্ড', '৬ নং ওয়ার্ড', '৭ নং ওয়ার্ড', '৮ নং ওয়ার্ড', '৯ নং ওয়ার্ড'] : ['Ward 1', 'Ward 2', 'Ward 3', 'Ward 4', 'Ward 5', 'Ward 6', 'Ward 7', 'Ward 8', 'Ward 9'],
        all: []
      };
    }
    return getUpazilaSubAreas(currentUpazilaObj, filter.upazila, lang);
  }, [currentUpazilaObj, currentDistrictObj, filter.upazila, lang]);

  const isFilterActive = Boolean(
    filter?.division || filter?.district || filter?.upazila || filter?.union
  );

  const handleDivisionSelect = (divVal: string) => {
    setUnionSearchInput('');
    onFilterChange({
      division: divVal,
      district: '',
      upazila: '',
      union: ''
    });
  };

  const handleDistrictSelect = (distVal: string) => {
    setUnionSearchInput('');
    if (!distVal) {
      onFilterChange({
        ...filter,
        district: '',
        upazila: '',
        union: ''
      });
      return;
    }

    // Auto-detect division if not already selected
    let parentDivisionEn = filter.division;
    for (const div of BANGLADESH_DIVISIONS) {
      const found = (div.districts || []).some(
        (d) => d.name_en.toLowerCase() === distVal.toLowerCase() || d.name_bn === distVal
      );
      if (found) {
        parentDivisionEn = div.name_en;
        break;
      }
    }

    onFilterChange({
      division: parentDivisionEn,
      district: distVal,
      upazila: '',
      union: ''
    });
  };

  const handleUpazilaSelect = (upaVal: string) => {
    setUnionSearchInput('');
    onFilterChange({
      ...filter,
      upazila: upaVal,
      union: ''
    });
  };

  const handleUnionSelect = (unVal: string) => {
    setUnionSearchInput(unVal);
    onFilterChange({
      ...filter,
      union: unVal
    });
  };

  const clearAllFilters = () => {
    setUnionSearchInput('');
    onFilterChange({
      division: '',
      district: '',
      upazila: '',
      union: ''
    });
  };

  const clearUnionFilterOnly = () => {
    setUnionSearchInput('');
    onFilterChange({
      ...filter,
      union: ''
    });
  };

  const setQuickPreset = (division: string, district: string, upazila = '', union = '') => {
    setUnionSearchInput(union);
    onFilterChange({
      division,
      district,
      upazila,
      union
    });
  };

  // Human-readable labels for active filter
  const displayDivision = currentDivisionObj
    ? (lang === 'bn' ? `${currentDivisionObj.name_bn} বিভাগ` : `${currentDivisionObj.name_en} Div`)
    : filter.division;
  const displayDistrict = currentDistrictObj
    ? (lang === 'bn' ? `${currentDistrictObj.name_bn} জেলা` : `${currentDistrictObj.name_en} Dist`)
    : filter.district;
  const displayUpazila = currentUpazilaObj
    ? (lang === 'bn' ? `${currentUpazilaObj.name_bn} উপজেলা` : `${currentUpazilaObj.name_en} Upazila`)
    : filter.upazila;

  // Selected Upazila name for UI headings
  const upazilaLabel = currentUpazilaObj
    ? (lang === 'bn' ? currentUpazilaObj.name_bn : currentUpazilaObj.name_en)
    : (filter.upazila || (lang === 'bn' ? 'উপজেলা' : 'Upazila'));

  return (
    <div id="area-selector-filter-section" className="bg-gradient-to-r from-sky-950 via-slate-900 to-slate-950 text-white border-b border-sky-800/80 shadow-md py-3.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar: Title & Popular presets */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 mb-3">
          {/* Section Header */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-400 shadow-sm">
              <Compass className="w-4 h-4 text-sky-300 animate-spin-slow" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2 flex-wrap">
                <span>{t('header.area_selector_title', lang)}</span>
                <span className="text-xs font-semibold text-emerald-300 bg-emerald-950/90 border border-emerald-500/40 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  {lang === 'bn' ? 'জেলা, উপজেলা, পৌরসভা, ইউনিয়ন ও ওয়ার্ড ভিত্তিক' : 'District, Upazila, Municipality, Union & Ward'}
                </span>
              </h2>
            </div>
          </div>

          {/* Quick Area Presets - Kept exactly as requested */}
          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            <span className="text-slate-400 font-medium">
              {lang === 'bn' ? 'জনপ্রিয় এলাকা:' : 'Quick Presets:'}
            </span>
            <button
              id="preset-btn-savar"
              onClick={() => setQuickPreset('Dhaka', 'Dhaka', 'Savar')}
              className={`px-2.5 py-1 rounded-full transition cursor-pointer flex items-center gap-1 text-xs ${
                filter.upazila === 'Savar'
                  ? 'bg-emerald-600 text-white font-bold border border-emerald-400 shadow'
                  : 'bg-slate-800/90 hover:bg-sky-700 text-slate-200 border border-slate-700 hover:border-sky-400'
              }`}
            >
              <span>📍</span>
              <span>{lang === 'bn' ? 'সাভার' : 'Savar'}</span>
            </button>
            <button
              id="preset-btn-mirpur"
              onClick={() => setQuickPreset('Dhaka', 'Dhaka', 'Mirpur')}
              className={`px-2.5 py-1 rounded-full transition cursor-pointer flex items-center gap-1 text-xs ${
                filter.upazila === 'Mirpur'
                  ? 'bg-emerald-600 text-white font-bold border border-emerald-400 shadow'
                  : 'bg-slate-800/90 hover:bg-sky-700 text-slate-200 border border-slate-700 hover:border-sky-400'
              }`}
            >
              <span>📍</span>
              <span>{lang === 'bn' ? 'মিরপুর' : 'Mirpur'}</span>
            </button>
            <button
              id="preset-btn-gazipur"
              onClick={() => setQuickPreset('Dhaka', 'Gazipur', 'Sreepur', 'মাওনা')}
              className={`px-2.5 py-1 rounded-full transition cursor-pointer flex items-center gap-1 text-xs ${
                filter.upazila === 'Sreepur'
                  ? 'bg-emerald-600 text-white font-bold border border-emerald-400 shadow'
                  : 'bg-slate-800/90 hover:bg-sky-700 text-slate-200 border border-slate-700 hover:border-sky-400'
              }`}
            >
              <span>📍</span>
              <span>{lang === 'bn' ? 'শ্রীপুর (মাওনা)' : 'Sreepur (Maona)'}</span>
            </button>
            <button
              id="preset-btn-chittagong"
              onClick={() => setQuickPreset('Chittagong', 'Chittagong', 'Kotwali')}
              className={`px-2.5 py-1 rounded-full transition cursor-pointer flex items-center gap-1 text-xs ${
                filter.upazila === 'Kotwali'
                  ? 'bg-emerald-600 text-white font-bold border border-emerald-400 shadow'
                  : 'bg-slate-800/90 hover:bg-sky-700 text-slate-200 border border-slate-700 hover:border-sky-400'
              }`}
            >
              <span>📍</span>
              <span>{lang === 'bn' ? 'চট্টগ্রাম কোতোয়ালী' : 'Chattogram'}</span>
            </button>
            <button
              id="preset-btn-sylhet"
              onClick={() => setQuickPreset('Sylhet', 'Sylhet', 'Sylhet Sadar', 'খাদিমনগর')}
              className={`px-2.5 py-1 rounded-full transition cursor-pointer flex items-center gap-1 text-xs ${
                filter.upazila === 'Sylhet Sadar'
                  ? 'bg-emerald-600 text-white font-bold border border-emerald-400 shadow'
                  : 'bg-slate-800/90 hover:bg-sky-700 text-slate-200 border border-slate-700 hover:border-sky-400'
              }`}
            >
              <span>📍</span>
              <span>{lang === 'bn' ? 'সিলেট সদর' : 'Sylhet Sadar'}</span>
            </button>
          </div>
        </div>

        {/* 4-Level Dropdowns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 items-center">
          {/* 1. Division Dropdown */}
          <div className="relative">
            <label htmlFor="area-select-division" className="text-[11px] text-slate-400 mb-1 block font-medium">
              {lang === 'bn' ? '১. বিভাগ নির্বাচন:' : '1. Select Division:'}
            </label>
            <select
              id="area-select-division"
              value={filter.division}
              onChange={(e) => handleDivisionSelect(e.target.value)}
              className="w-full bg-slate-800/95 border border-slate-700 hover:border-sky-400 focus:border-sky-400 text-white text-xs sm:text-sm rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400/50 cursor-pointer shadow-inner"
            >
              <option value="">{lang === 'bn' ? '— সকল বিভাগ (৮টি) —' : '— All Divisions (8) —'}</option>
              {BANGLADESH_DIVISIONS.map((div) => (
                <option key={div.name_en} value={div.name_en}>
                  {lang === 'bn' ? `${div.name_bn} বিভাগ` : `${div.name_en} Division`}
                </option>
              ))}
            </select>
          </div>

          {/* 2. District Dropdown (Works with or without division selected!) */}
          <div className="relative">
            <label htmlFor="area-select-district" className="text-[11px] text-slate-400 mb-1 block font-medium">
              {lang === 'bn' ? '২. জেলা নির্বাচন:' : '2. Select District:'}
            </label>
            <select
              id="area-select-district"
              value={filter.district}
              onChange={(e) => handleDistrictSelect(e.target.value)}
              className="w-full bg-slate-800/95 border border-slate-700 hover:border-sky-400 focus:border-sky-400 text-white text-xs sm:text-sm rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400/50 cursor-pointer shadow-inner"
            >
              <option value="">
                {filter.division
                  ? (lang === 'bn' ? `— ${displayDivision}-এর জেলাসমূহ —` : `— Districts of ${displayDivision} —`)
                  : (lang === 'bn' ? '— সকল জেলা (৬৪টি জেলা) —' : '— All Districts (64) —')}
              </option>

              {currentDivisionObj ? (
                availableDistricts.map((dist) => (
                  <option key={dist.name_en} value={dist.name_en}>
                    {lang === 'bn' ? `${dist.name_bn} জেলা` : `${dist.name_en} District`}
                  </option>
                ))
              ) : (
                BANGLADESH_DIVISIONS.map((div) => (
                  <optgroup
                    key={div.name_en}
                    label={lang === 'bn' ? `${div.name_bn} বিভাগ (${div.districts.length}টি জেলা)` : `${div.name_en} Division`}
                    className="bg-slate-900 text-sky-300 font-semibold"
                  >
                    {div.districts.map((dist) => (
                      <option key={dist.name_en} value={dist.name_en} className="text-white font-normal bg-slate-800">
                        {lang === 'bn' ? `${dist.name_bn} জেলা` : `${dist.name_en} District`}
                      </option>
                    ))}
                  </optgroup>
                ))
              )}
            </select>
          </div>

          {/* 3. Upazila / Thana Dropdown */}
          <div className="relative">
            <label htmlFor="area-select-upazila" className="text-[11px] text-slate-400 mb-1 block font-medium">
              {lang === 'bn' ? '৩. উপজেলা / থানা নির্বাচন:' : '3. Select Upazila / Thana:'}
            </label>
            <select
              id="area-select-upazila"
              disabled={!filter.district}
              value={filter.upazila}
              onChange={(e) => handleUpazilaSelect(e.target.value)}
              className="w-full bg-slate-800/95 border border-slate-700 hover:border-sky-400 focus:border-sky-400 text-white text-xs sm:text-sm rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400/50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-inner"
            >
              <option value="">
                {filter.district
                  ? (lang === 'bn' ? `— সকল উপজেলা / থানা (${availableUpazilas.length}টি) —` : '— All Upazilas / Thanas —')
                  : (lang === 'bn' ? '— প্রথমে জেলা নির্বাচন করুন —' : '— Select District First —')}
              </option>
              {availableUpazilas.map((upa) => (
                <option key={upa.name_en} value={upa.name_en}>
                  {lang === 'bn' ? upa.name_bn : upa.name_en}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Comprehensive Union / Municipality / Ward Dropdown */}
          <div className="relative">
            <label htmlFor="area-select-union" className="text-[11px] text-slate-400 mb-1 block font-medium flex items-center justify-between">
              <span>{lang === 'bn' ? '৪. পৌরসভা, ইউনিয়ন ও ওয়ার্ড:' : '4. Municipality, Union & Ward:'}</span>
              {filter.union && (
                <button
                  type="button"
                  onClick={clearUnionFilterOnly}
                  className="text-red-400 hover:text-red-300 font-normal hover:underline text-[10px]"
                >
                  {lang === 'bn' ? 'মুছুন ✕' : 'Clear ✕'}
                </button>
              )}
            </label>
            <select
              id="area-select-union"
              disabled={!filter.upazila && !filter.district}
              value={filter.union}
              onChange={(e) => handleUnionSelect(e.target.value)}
              className="w-full bg-slate-800/95 border border-slate-700 hover:border-sky-400 focus:border-sky-400 text-white text-xs sm:text-sm rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-400/50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-inner"
            >
              <option value="">
                {filter.upazila
                  ? (lang === 'bn' ? `— সকল ইউনিয়ন / ওয়ার্ড / পৌরসভা —` : '— All Unions / Wards / Municipalities —')
                  : filter.district
                  ? (lang === 'bn' ? '— উপজেলা নির্বাচন করুন বা ওয়ার্ড বাছুন —' : '— Choose Upazila or Ward —')
                  : (lang === 'bn' ? '— প্রথমে জেলা ও উপজেলা বাছুন —' : '— Select Upazila First —')}
              </option>

              {/* Group 1: Municipalities & Urban Centers */}
              {subAreas.municipalities.length > 0 && (
                <optgroup label={lang === 'bn' ? '🏛️ পৌরসভা ও শহর এলাকা' : '🏛️ Municipalities & City Areas'} className="bg-slate-900 text-amber-300 font-semibold">
                  {subAreas.municipalities.map((muni) => (
                    <option key={`muni-${muni}`} value={muni} className="text-white font-normal bg-slate-800">
                      {muni}
                    </option>
                  ))}
                </optgroup>
              )}

              {/* Group 2: All Union Parishads */}
              {subAreas.unions.length > 0 && (
                <optgroup label={lang === 'bn' ? `🌾 সকল ইউনিয়ন পরিষদ (${subAreas.unions.length}টি)` : `🌾 All Unions (${subAreas.unions.length})`} className="bg-slate-900 text-emerald-300 font-semibold">
                  {subAreas.unions.map((un) => (
                    <option key={`union-${un}`} value={un} className="text-white font-normal bg-slate-800">
                      {un} {lang === 'bn' && !un.includes('ইউনিয়ন') && !un.includes('ওয়ার্ড') ? 'ইউনিয়ন' : ''}
                    </option>
                  ))}
                </optgroup>
              )}

              {/* Group 3: Standard Wards 1 to 9 */}
              <optgroup label={lang === 'bn' ? '🔢 ওয়ার্ড ভিত্তিক বিকল্প (১ থেকে ৯ নং ওয়ার্ড)' : '🔢 Wards 1 to 9'} className="bg-slate-900 text-sky-300 font-semibold">
                {subAreas.wards.map((w) => (
                  <option key={`ward-${w}`} value={w} className="text-white font-normal bg-slate-800">
                    {w}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        {/* Quick Search and Clickable Chips for the selected Upazila */}
        {filter.upazila && (
          <div className="mt-3 pt-2.5 border-t border-slate-800/80">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
              {/* Left: Instant clickable chips for Municipality, Unions & Wards */}
              <div className="flex-1">
                <div className="flex items-center gap-1.5 flex-wrap text-xs">
                  <span className="text-slate-400 font-medium flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-sky-400" />
                    <span>{lang === 'bn' ? `${upazilaLabel}-এর ইউনিয়ন ও পৌরসভা:` : `Unions & Municipalities of ${upazilaLabel}:`}</span>
                  </span>

                  {/* Reset to All in this Upazila */}
                  <button
                    type="button"
                    onClick={clearUnionFilterOnly}
                    className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition cursor-pointer ${
                      !filter.union
                        ? 'bg-sky-600 text-white font-bold border border-sky-400 shadow-sm'
                        : 'bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {lang === 'bn' ? 'সকল এলাকা' : 'All Areas'}
                  </button>

                  {/* Municipality Chip (if present) */}
                  {subAreas.municipalities.slice(0, 1).map((muni) => {
                    const isActive = filter.union === muni;
                    return (
                      <button
                        key={muni}
                        type="button"
                        onClick={() => handleUnionSelect(muni)}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition cursor-pointer flex items-center gap-1 ${
                          isActive
                            ? 'bg-emerald-600 text-white font-bold border border-emerald-400 shadow-sm'
                            : 'bg-amber-950/70 hover:bg-amber-900/90 text-amber-200 border border-amber-500/40'
                        }`}
                      >
                        <Building2 className="w-3 h-3 text-amber-300" />
                        <span>{muni}</span>
                      </button>
                    );
                  })}

                  {/* Top Unions Chips */}
                  {subAreas.unions.slice(0, 7).map((un) => {
                    const isActive = filter.union === un;
                    return (
                      <button
                        key={un}
                        type="button"
                        onClick={() => handleUnionSelect(un)}
                        className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition cursor-pointer flex items-center gap-1 ${
                          isActive
                            ? 'bg-emerald-600 text-white font-bold border border-emerald-400 shadow-sm'
                            : 'bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700'
                        }`}
                      >
                        <Trees className="w-3 h-3 text-emerald-400" />
                        <span>{un}</span>
                      </button>
                    );
                  })}

                  {/* Sample Ward Chips (Ward 1, 2, 3) */}
                  {subAreas.wards.slice(0, 3).map((w) => {
                    const isActive = filter.union === w;
                    return (
                      <button
                        key={w}
                        type="button"
                        onClick={() => handleUnionSelect(w)}
                        className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition cursor-pointer flex items-center gap-1 ${
                          isActive
                            ? 'bg-emerald-600 text-white font-bold border border-emerald-400 shadow-sm'
                            : 'bg-slate-800/90 hover:bg-slate-700 text-slate-300 border border-slate-700'
                        }`}
                      >
                        <Hash className="w-3 h-3 text-sky-400" />
                        <span>{w}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Direct Search / Custom Input for any Union, Ward or Village */}
              <div className="flex items-center gap-1.5 w-full md:w-72 shrink-0">
                <div className="relative w-full">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    list="union-subarea-suggestions"
                    value={unionSearchInput}
                    onChange={(e) => {
                      setUnionSearchInput(e.target.value);
                      onFilterChange({
                        ...filter,
                        union: e.target.value
                      });
                    }}
                    placeholder={lang === 'bn' ? 'ইউনিয়ন বা ওয়ার্ড খুঁজুন / লিখুন...' : 'Search union or ward...'}
                    className="w-full bg-slate-800/90 border border-slate-700 hover:border-sky-400 focus:border-sky-400 text-white text-xs rounded-lg pl-8 pr-7 py-1.5 outline-none focus:ring-1 focus:ring-sky-400"
                  />
                  {unionSearchInput && (
                    <button
                      type="button"
                      onClick={clearUnionFilterOnly}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Datalist for autocomplete */}
                <datalist id="union-subarea-suggestions">
                  {subAreas.all.map((item) => (
                    <option key={`opt-${item}`} value={item} />
                  ))}
                </datalist>
              </div>
            </div>
          </div>
        )}

        {/* Active Filter Indicator Bar */}
        {isFilterActive && (
          <div className="mt-3 pt-2.5 border-t border-slate-800/90 flex items-center justify-between flex-wrap gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-sky-200 font-medium flex-wrap">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-slate-400">{t('header.filter_active', lang)}:</span>
              <span className="bg-sky-950/80 text-sky-200 border border-sky-400/40 px-2.5 py-1 rounded-md font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                {[displayDivision, displayDistrict, displayUpazila, filter.union].filter(Boolean).join(' › ')}
              </span>
              {totalFilteredCount !== undefined && (
                <span className="text-slate-300 ml-1 bg-slate-800 px-2 py-0.5 rounded text-[11px] border border-slate-700">
                  {totalFilteredCount} {lang === 'bn' ? 'টি সংবাদ ও নাগরিক তথ্য' : 'items found'}
                </span>
              )}
            </div>

            <button
              id="clear-area-filter-btn"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white bg-slate-800/90 hover:bg-red-900/60 px-2.5 py-1 rounded border border-slate-700 hover:border-red-500/50 cursor-pointer transition text-xs font-medium"
            >
              <X className="w-3.5 h-3.5 text-red-400" />
              <span>{t('header.clear_filter', lang)}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

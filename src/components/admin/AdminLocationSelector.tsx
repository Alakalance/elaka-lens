import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Language, LocationHierarchy } from '../../types';
import {
  BANGLADESH_DIVISIONS,
  BANGLADESH_STANDARD_WARDS_BN,
  getUpazilaSubAreas
} from '../../data/bangladeshAreas';
import {
  ChevronDown,
  Search,
  X,
  Check,
  Edit3,
  List,
  Globe,
  MapPin
} from 'lucide-react';

interface LocationOption {
  value: string;
  label: string;
  sublabel?: string;
  keywords?: string;
}

interface FilterableSelectWithCustomProps {
  label: string;
  value: string;
  options: LocationOption[];
  placeholder: string;
  customPlaceholder?: string;
  emptyMessage?: string;
  allowClear?: boolean;
  lang?: Language;
  onChange: (nextValue: string) => void;
  extraHeaderAction?: React.ReactNode;
}

const FilterableSelectWithCustom: React.FC<FilterableSelectWithCustomProps> = ({
  label,
  value,
  options,
  placeholder,
  customPlaceholder = 'নিজস্ব নাম লিখুন...',
  emptyMessage = 'তালিকায় কোনো মিল পাওয়া যায়নি',
  allowClear = true,
  lang = 'bn',
  onChange,
  extraHeaderAction
}) => {
  const isBn = lang === 'bn';
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCustomMode, setIsCustomMode] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const customInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Auto-focus search input when opening dropdown
  useEffect(() => {
    if (isOpen) {
      setSearchTerm('');
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 20);
    }
  }, [isOpen]);

  // Auto-focus custom input when switching to custom mode
  useEffect(() => {
    if (isCustomMode) {
      setTimeout(() => {
        customInputRef.current?.focus();
      }, 20);
    }
  }, [isCustomMode]);

  // Find display label for current value
  const matchedOption = useMemo(() => {
    if (!value) return undefined;
    const lower = value.trim().toLowerCase();
    return options.find(
      (o) =>
        o.value.toLowerCase() === lower ||
        o.label.toLowerCase() === lower ||
        (o.sublabel && o.sublabel.toLowerCase() === lower)
    );
  }, [value, options]);

  const displayText = matchedOption
    ? matchedOption.sublabel && matchedOption.sublabel !== matchedOption.label
      ? `${matchedOption.label} (${matchedOption.sublabel})`
      : matchedOption.label
    : value;

  const filteredOptions = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => {
      const haystack = `${o.label} ${o.value} ${o.sublabel || ''} ${o.keywords || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [options, searchTerm]);

  const handleSelectOption = (val: string) => {
    setIsCustomMode(false);
    setIsOpen(false);
    setSearchTerm('');
    onChange(val);
  };

  const handleEnterCustomMode = (initialText?: string) => {
    setIsOpen(false);
    setIsCustomMode(true);
    if (initialText !== undefined) {
      onChange(initialText);
    }
    setSearchTerm('');
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center justify-between mb-1">
        <label className="text-slate-400">{label}</label>
        {isCustomMode && (
          <button
            type="button"
            onClick={() => {
              setIsCustomMode(false);
              setIsOpen(true);
            }}
            className="text-[10px] text-sky-400 hover:text-sky-300 flex items-center gap-0.5 font-medium cursor-pointer"
          >
            <List className="w-3 h-3" />
            <span>{isBn ? 'তালিকা থেকে বাছুন' : 'Choose from list'}</span>
          </button>
        )}
      </div>

      {isCustomMode ? (
        <div className="relative flex items-center">
          <input
            ref={customInputRef}
            type="text"
            value={value}
            placeholder={customPlaceholder}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setIsCustomMode(false);
              }
            }}
            className="w-full bg-slate-950 border border-amber-500/70 focus:border-amber-400 rounded p-2 pr-14 text-white text-xs outline-none"
          />
          <div className="absolute right-1.5 flex items-center gap-1">
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                title={isBn ? 'মুছুন' : 'Clear'}
                className="p-0.5 text-slate-400 hover:text-red-400 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setIsCustomMode(false);
                setIsOpen(true);
              }}
              title={isBn ? 'তালিকা খুলুন' : 'Open list'}
              className="p-1 bg-slate-800 hover:bg-slate-700 text-sky-300 rounded text-[10px] cursor-pointer"
            >
              <List className="w-3 h-3" />
            </button>
          </div>
        </div>
      ) : (
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className={`w-full bg-slate-950 border ${
              isOpen ? 'border-sky-500 ring-1 ring-sky-500/40' : 'border-slate-700 hover:border-slate-500'
            } rounded p-2 text-left text-xs flex items-center justify-between gap-1.5 cursor-pointer transition`}
          >
            <span className={`truncate ${value ? 'text-white font-medium' : 'text-slate-500'}`}>
              {value ? displayText : placeholder}
            </span>
            <span className="flex items-center gap-1 shrink-0">
              {allowClear && value && (
                <span
                  role="button"
                  tabIndex={-1}
                  title={isBn ? 'মুছুন' : 'Clear'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange('');
                  }}
                  className="p-0.5 rounded hover:bg-slate-800 text-slate-400 hover:text-red-400"
                >
                  <X className="w-3 h-3" />
                </span>
              )}
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                  isOpen ? 'rotate-180 text-sky-400' : ''
                }`}
              />
            </span>
          </button>

          {isOpen && (
            <div className="absolute left-0 right-0 top-full mt-1 z-50 bg-slate-900 border border-sky-500/60 rounded-lg shadow-2xl overflow-hidden min-w-[210px]">
              {/* Search / Filter Input */}
              <div className="p-1.5 border-b border-slate-800 bg-slate-950/90">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        setIsOpen(false);
                      } else if (e.key === 'Enter') {
                        e.preventDefault();
                        if (filteredOptions.length > 0) {
                          handleSelectOption(filteredOptions[0].value);
                        } else if (searchTerm.trim()) {
                          handleEnterCustomMode(searchTerm.trim());
                        }
                      }
                    }}
                    placeholder={isBn ? 'ফিল্টার / খুঁজুন...' : 'Filter / search...'}
                    className="w-full bg-slate-900 border border-slate-700 focus:border-sky-500 rounded pl-7 pr-6 py-1.5 text-xs text-white placeholder-slate-500 outline-none"
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
                {extraHeaderAction && <div className="mt-1.5">{extraHeaderAction}</div>}
              </div>

              {/* Options List */}
              <div className="max-h-48 overflow-y-auto divide-y divide-slate-800/40">
                {allowClear && !searchTerm && (
                  <button
                    type="button"
                    onClick={() => handleSelectOption('')}
                    className={`w-full px-2.5 py-1.5 text-left text-[11px] flex items-center justify-between hover:bg-slate-800 transition cursor-pointer ${
                      !value ? 'bg-slate-800/70 text-sky-300 font-semibold' : 'text-slate-400'
                    }`}
                  >
                    <span>{isBn ? '— প্রযোজ্য নয় / খালি রাখুন —' : '— N/A / Leave empty —'}</span>
                    {!value && <Check className="w-3 h-3 text-sky-400" />}
                  </button>
                )}

                {filteredOptions.length > 0 ? (
                  filteredOptions.map((opt) => {
                    const isSelected =
                      value.trim().toLowerCase() === opt.value.toLowerCase() ||
                      value.trim().toLowerCase() === opt.label.toLowerCase();
                    return (
                      <button
                        key={`${opt.value}-${opt.label}`}
                        type="button"
                        onClick={() => handleSelectOption(opt.value)}
                        className={`w-full px-2.5 py-1.5 text-left text-xs flex items-center justify-between gap-2 hover:bg-sky-900/50 transition cursor-pointer ${
                          isSelected ? 'bg-sky-950/90 text-sky-300 font-semibold' : 'text-slate-200'
                        }`}
                      >
                        <div className="truncate">
                          <span>{opt.label}</span>
                          {opt.sublabel && opt.sublabel !== opt.label && (
                            <span className="ml-1.5 text-[10px] text-slate-400">({opt.sublabel})</span>
                          )}
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                      </button>
                    );
                  })
                ) : (
                  <div className="px-3 py-2.5 text-[11px] text-slate-400 text-center">
                    {emptyMessage}
                  </div>
                )}
              </div>

              {/* Custom Option Footer */}
              <div className="border-t border-slate-800 bg-slate-950/90 p-1">
                {searchTerm.trim() ? (
                  <button
                    type="button"
                    onClick={() => handleEnterCustomMode(searchTerm.trim())}
                    className="w-full px-2 py-1.5 rounded text-left text-[11px] font-semibold text-amber-300 hover:bg-amber-950/60 flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <Edit3 className="w-3 h-3 shrink-0" />
                    <span className="truncate">
                      {isBn
                        ? `কাস্টম ব্যবহার করুন: "${searchTerm.trim()}"`
                        : `Use custom: "${searchTerm.trim()}"`}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleEnterCustomMode(value)}
                    className="w-full px-2 py-1.5 rounded text-left text-[11px] font-semibold text-amber-300 hover:bg-amber-950/60 flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <Edit3 className="w-3 h-3 shrink-0" />
                    <span>
                      {isBn ? '✏️ কাস্টম লিখুন (তালিকায় না থাকলে)' : '✏️ Custom Entry (if not listed)'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface AdminLocationSelectorProps {
  location?: Partial<LocationHierarchy>;
  lang?: Language;
  onChange: (nextLocation: LocationHierarchy) => void;
}

export const AdminLocationSelector: React.FC<AdminLocationSelectorProps> = ({
  location,
  lang = 'bn',
  onChange
}) => {
  const isBn = lang === 'bn';
  const [showAllDistricts, setShowAllDistricts] = useState(false);

  const currentDivisionVal = location?.division ?? 'Dhaka';
  const currentDistrictVal = location?.district ?? '';
  const currentUpazilaVal = location?.upazila ?? '';
  const currentMunicipalityVal = location?.municipality ?? '';
  const currentUnionVal = location?.union ?? '';
  const currentWardVal = location?.ward ?? '';

  // Resolve Division object
  const currentDivisionObj = useMemo(() => {
    const q = currentDivisionVal.trim().toLowerCase();
    if (!q) return undefined;
    return BANGLADESH_DIVISIONS.find(
      (d) => d.name_en.toLowerCase() === q || d.name_bn === currentDivisionVal.trim()
    );
  }, [currentDivisionVal]);

  // Resolve District object (search across all divisions so even if division isn't set, we find it)
  const currentDistrictInfo = useMemo(() => {
    const q = currentDistrictVal.trim().toLowerCase();
    if (!q) return undefined;
    for (const div of BANGLADESH_DIVISIONS) {
      const dist = div.districts.find(
        (d) => d.name_en.toLowerCase() === q || d.name_bn === currentDistrictVal.trim()
      );
      if (dist) return { dist, div };
    }
    return undefined;
  }, [currentDistrictVal]);

  const currentDistrictObj = currentDistrictInfo?.dist;

  // Resolve Upazila object
  const currentUpazilaObj = useMemo(() => {
    const q = currentUpazilaVal.trim().toLowerCase();
    if (!q || !currentDistrictObj) return undefined;
    return currentDistrictObj.upazilas.find(
      (u) => u.name_en.toLowerCase() === q || u.name_bn === currentUpazilaVal.trim()
    );
  }, [currentUpazilaVal, currentDistrictObj]);

  // 1. Division Options
  const divisionOptions: LocationOption[] = useMemo(
    () =>
      BANGLADESH_DIVISIONS.map((div) => ({
        value: div.name_en,
        label: isBn ? `${div.name_bn} বিভাগ` : `${div.name_en} Division`,
        sublabel: isBn ? div.name_en : div.name_bn,
        keywords: `${div.name_bn} ${div.name_en}`
      })),
    [isBn]
  );

  // 2. District Options (filtered by division unless showAllDistricts is toggled or no division selected)
  const districtOptions: LocationOption[] = useMemo(() => {
    if (currentDivisionObj && !showAllDistricts) {
      return currentDivisionObj.districts.map((d) => ({
        value: d.name_en,
        label: isBn ? `${d.name_bn} জেলা` : d.name_en,
        sublabel: isBn ? d.name_en : d.name_bn,
        keywords: `${d.name_bn} ${d.name_en} ${currentDivisionObj.name_bn} ${currentDivisionObj.name_en}`
      }));
    }
    return BANGLADESH_DIVISIONS.flatMap((div) =>
      div.districts.map((d) => ({
        value: d.name_en,
        label: isBn ? `${d.name_bn} জেলা` : d.name_en,
        sublabel: isBn ? `${div.name_bn} বিভাগ` : `${div.name_en} Division`,
        keywords: `${d.name_bn} ${d.name_en} ${div.name_bn} ${div.name_en}`
      }))
    );
  }, [currentDivisionObj, showAllDistricts, isBn]);

  // 3. Upazila / Thana Options
  const upazilaOptions: LocationOption[] = useMemo(() => {
    if (!currentDistrictObj) return [];
    return currentDistrictObj.upazilas.map((u) => ({
      value: u.name_en,
      label: isBn ? u.name_bn : u.name_en,
      sublabel: isBn ? u.name_en : u.name_bn,
      keywords: `${u.name_bn} ${u.name_en}`
    }));
  }, [currentDistrictObj, isBn]);

  // Sub-areas for selected Upazila / District
  const subAreas = useMemo(() => {
    const subLang: Language = isBn ? 'bn' : 'en';
    if (currentUpazilaObj || currentUpazilaVal) {
      return getUpazilaSubAreas(currentUpazilaObj, currentUpazilaVal, subLang);
    }
    const distMunicipalities = currentDistrictObj
      ? isBn
        ? [
            `${currentDistrictObj.name_bn} পৌরসভা`,
            `${currentDistrictObj.name_bn} সিটি কর্পোরেশন`,
            `${currentDistrictObj.name_bn} সদর`
          ]
        : [
            `${currentDistrictObj.name_en} Municipality`,
            `${currentDistrictObj.name_en} City Corporation`,
            `${currentDistrictObj.name_en} Sadar`
          ]
      : [];
    return {
      municipalities: distMunicipalities,
      unions: [] as string[],
      wards: [...BANGLADESH_STANDARD_WARDS_BN],
      all: [] as string[]
    };
  }, [currentUpazilaObj, currentUpazilaVal, currentDistrictObj, isBn]);

  // 4. Municipality Options (include City Corporation / Metro areas too)
  const municipalityOptions: LocationOption[] = useMemo(() => {
    const list: string[] = [...subAreas.municipalities];
    if (currentUpazilaObj?.unions) {
      for (const item of currentUpazilaObj.unions) {
        if (
          (item.includes('সিটি কর্পোরেশন') ||
            item.includes('পৌর') ||
            item.includes('মেট্রো')) &&
          !list.includes(item)
        ) {
          list.unshift(item);
        }
      }
    }
    return list.map((m) => ({
      value: m,
      label: m,
      keywords: m
    }));
  }, [subAreas.municipalities, currentUpazilaObj]);

  // 5. Union Parishad Options
  const unionOptions: LocationOption[] = useMemo(() => {
    return subAreas.unions.map((u) => ({
      value: u,
      label: !u.includes('ইউনিয়ন') && !u.includes('ইউনিয়ন') && !u.includes('সিটি কর্পোরেশন') ? `${u}` : u,
      keywords: `${u} ইউনিয়ন ইউনিয়ন পরিষদ`
    }));
  }, [subAreas.unions]);

  // 6. Ward Options
  const wardOptions: LocationOption[] = useMemo(() => {
    return subAreas.wards.map((w) => ({
      value: w,
      label: w,
      keywords: `${w} ওয়ার্ড ward`
    }));
  }, [subAreas.wards]);

  // Helper to build updated location object preserving extra fields like country/village/thana
  const emitLocation = (patch: Partial<LocationHierarchy>) => {
    onChange({
      country: location?.country || 'Bangladesh',
      division: currentDivisionVal,
      district: currentDistrictVal,
      upazila: currentUpazilaVal,
      municipality: currentMunicipalityVal,
      union: currentUnionVal,
      ward: currentWardVal,
      ...patch
    });
  };

  const handleDivisionChange = (nextDiv: string) => {
    if (nextDiv === currentDivisionVal) return;
    setShowAllDistricts(false);
    // If clearing division, keep existing district if it's set; otherwise reset child fields on division switch
    if (!nextDiv) {
      emitLocation({ division: '' });
      return;
    }
    emitLocation({
      division: nextDiv,
      district: '',
      upazila: '',
      municipality: '',
      union: '',
      ward: ''
    });
  };

  const handleDistrictChange = (nextDist: string) => {
    if (!nextDist) {
      emitLocation({
        district: '',
        upazila: '',
        municipality: '',
        union: '',
        ward: ''
      });
      return;
    }
    // Auto-detect parent division if district matches a known BD district
    let detectedDivision = currentDivisionVal;
    const q = nextDist.trim().toLowerCase();
    for (const div of BANGLADESH_DIVISIONS) {
      if (div.districts.some((d) => d.name_en.toLowerCase() === q || d.name_bn === nextDist.trim())) {
        detectedDivision = div.name_en;
        break;
      }
    }
    setShowAllDistricts(false);

    if (nextDist === currentDistrictVal) {
      emitLocation({ division: detectedDivision });
      return;
    }

    emitLocation({
      division: detectedDivision,
      district: nextDist,
      upazila: '',
      municipality: '',
      union: '',
      ward: ''
    });
  };

  const handleUpazilaChange = (nextUpa: string) => {
    if (nextUpa === currentUpazilaVal) return;
    emitLocation({
      upazila: nextUpa,
      municipality: '',
      union: '',
      ward: ''
    });
  };

  return (
    <div className="space-y-3 bg-slate-950/40 border border-slate-800/90 rounded-xl p-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-[11px] font-bold text-sky-400 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5" />
          <span>
            {isBn
              ? 'এলাকা নির্বাচন ও ফিল্টার (তালিকায় না থাকলে কাস্টম লিখুন)'
              : 'Location Filter & Selector (Custom entry supported)'}
          </span>
        </span>
        {(currentDivisionVal || currentDistrictVal || currentUpazilaVal || currentMunicipalityVal || currentUnionVal || currentWardVal) && (
          <span className="text-[10px] text-slate-400">
            {isBn ? 'নির্বাচিত:' : 'Selected:'}{' '}
            <span className="text-slate-200 font-medium">
              {[
                currentDivisionObj ? (isBn ? currentDivisionObj.name_bn : currentDivisionObj.name_en) : currentDivisionVal,
                currentDistrictObj ? (isBn ? currentDistrictObj.name_bn : currentDistrictObj.name_en) : currentDistrictVal,
                currentUpazilaObj ? (isBn ? currentUpazilaObj.name_bn : currentUpazilaObj.name_en) : currentUpazilaVal,
                currentMunicipalityVal,
                currentUnionVal,
                currentWardVal
              ]
                .filter(Boolean)
                .join(' › ')}
            </span>
          </span>
        )}
      </div>

      {/* Row 1: Division, District, Upazila/Thana */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <FilterableSelectWithCustom
          lang={lang}
          label={isBn ? 'বিভাগ' : 'Division'}
          value={currentDivisionVal}
          options={divisionOptions}
          placeholder={isBn ? '— বিভাগ নির্বাচন করুন —' : '— Select Division —'}
          customPlaceholder={isBn ? 'বিভাগের নাম লিখুন...' : 'Enter division name...'}
          emptyMessage={isBn ? 'তালিকায় কোনো মিল পাওয়া যায়নি' : 'No matching option found'}
          onChange={handleDivisionChange}
        />

        <FilterableSelectWithCustom
          lang={lang}
          label={isBn ? 'জেলা' : 'District'}
          value={currentDistrictVal}
          options={districtOptions}
          placeholder={
            currentDivisionObj && !showAllDistricts
              ? isBn
                ? `— ${currentDivisionObj.name_bn} বিভাগের জেলা বাছুন —`
                : `— Select District in ${currentDivisionObj.name_en} —`
              : isBn
              ? '— জেলা নির্বাচন করুন (৬৪টি) —'
              : '— Select District (64) —'
          }
          customPlaceholder={isBn ? 'জেলার নাম লিখুন...' : 'Enter district name...'}
          emptyMessage={isBn ? 'তালিকায় কোনো মিল পাওয়া যায়নি' : 'No matching option found'}
          onChange={handleDistrictChange}
          extraHeaderAction={
            currentDivisionObj ? (
              <button
                type="button"
                onClick={() => setShowAllDistricts((prev) => !prev)}
                className="w-full px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-sky-300 font-medium flex items-center justify-center gap-1 cursor-pointer transition"
              >
                <Globe className="w-3 h-3" />
                <span>
                  {showAllDistricts
                    ? isBn
                      ? `শুধু ${currentDivisionObj.name_bn} বিভাগের জেলা দেখুন`
                      : `Show only ${currentDivisionObj.name_en} districts`
                    : isBn
                    ? 'সব বিভাগের ৬৪টি জেলা থেকে খুঁজুন'
                    : 'Search all 64 districts'}
                </span>
              </button>
            ) : undefined
          }
        />

        <FilterableSelectWithCustom
          lang={lang}
          label={isBn ? 'উপজেলা/থানা' : 'Upazila / Thana'}
          value={currentUpazilaVal}
          options={upazilaOptions}
          placeholder={
            currentDistrictObj
              ? isBn
                ? `— উপজেলা/থানা বাছুন (${upazilaOptions.length}টি) —`
                : `— Select Upazila/Thana (${upazilaOptions.length}) —`
              : isBn
              ? '— উপজেলা/থানা বাছুন বা লিখুন —'
              : '— Select or enter Upazila/Thana —'
          }
          customPlaceholder={isBn ? 'যেমন: সাভার / আশুলিয়া থানা' : 'e.g. Savar / Ashulia'}
          emptyMessage={
            currentDistrictObj
              ? isBn
                ? 'কোনো উপজেলা মেলেনি — নিচে থেকে কাস্টম লিখুন'
                : 'No upazila matched — enter custom below'
              : isBn
              ? 'প্রথমে জেলা বাছুন অথবা নিচে কাস্টম লিখুন'
              : 'Select a district first or enter custom below'
          }
          onChange={handleUpazilaChange}
        />
      </div>

      {/* Row 2: Municipality, Union Parishad, Ward */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <FilterableSelectWithCustom
          lang={lang}
          label={isBn ? 'পৌরসভা (ঐচ্ছিক)' : 'Municipality (Optional)'}
          value={currentMunicipalityVal}
          options={municipalityOptions}
          placeholder={isBn ? '— পৌরসভা বাছুন (ঐচ্ছিক) —' : '— Select Municipality —'}
          customPlaceholder={isBn ? 'যেমন: সাভার পৌরসভা' : 'e.g. Savar Municipality'}
          emptyMessage={isBn ? 'তালিকায় নেই — নিচে কাস্টম লিখুন' : 'Not listed — enter custom below'}
          onChange={(val) => emitLocation({ municipality: val })}
        />

        <FilterableSelectWithCustom
          lang={lang}
          label={isBn ? 'ইউনিয়ন পরিষদ (ঐচ্ছিক)' : 'Union Parishad (Optional)'}
          value={currentUnionVal}
          options={unionOptions}
          placeholder={
            unionOptions.length > 0
              ? isBn
                ? `— ইউনিয়ন বাছুন (${unionOptions.length}টি) —`
                : `— Select Union (${unionOptions.length}) —`
              : isBn
              ? '— ইউনিয়ন বাছুন / লিখুন —'
              : '— Select / Enter Union —'
          }
          customPlaceholder={isBn ? 'যেমন: মাওনা / বিরুলিয়া' : 'e.g. Maona / Birulia'}
          emptyMessage={
            currentUpazilaVal
              ? isBn
                ? 'তালিকায় নেই — নিচে কাস্টম লিখুন'
                : 'Not listed — enter custom below'
              : isBn
              ? 'উপজেলা বাছুন অথবা নিচে কাস্টম লিখুন'
              : 'Select Upazila or enter custom below'
          }
          onChange={(val) => emitLocation({ union: val })}
        />

        <FilterableSelectWithCustom
          lang={lang}
          label={isBn ? 'ওয়ার্ড (ঐচ্ছিক)' : 'Ward (Optional)'}
          value={currentWardVal}
          options={wardOptions}
          placeholder={isBn ? '— ওয়ার্ড বাছুন (ঐচ্ছিক) —' : '— Select Ward (Optional) —'}
          customPlaceholder={isBn ? 'যেমন: ওয়ার্ড ২ / ২ নং ওয়ার্ড' : 'e.g. Ward 2'}
          emptyMessage={isBn ? 'তালিকায় নেই — নিচে কাস্টম লিখুন' : 'Not listed — enter custom below'}
          onChange={(val) => emitLocation({ ward: val })}
        />
      </div>
    </div>
  );
};

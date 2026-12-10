import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Language, SiteSettings, ThemeMode } from '../types';
import { t } from '../data/translations';
import { getBanglaDate, getHijriDate, toBengaliDigits } from '../utils/calendarHelpers';
import {
  LiveWeatherData,
  detectVisitorLocationByIP,
  fetchOpenMeteoWeather,
  findAreaBanglaName,
  getLocationFromBrowserTimezone,
  getWeatherConditionText,
  reverseGeocodeCoords
} from '../utils/liveWeather';
import {
  Globe,
  Lock,
  Sun,
  Moon,
  PlusCircle,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudRain,
  CloudLightning,
  CloudFog,
  MapPin
} from 'lucide-react';

interface TopBarProps {
  lang: Language;
  theme: ThemeMode;
  onThemeToggle: () => void;
  onLanguageChange: (lang: Language) => void;
  onOpenAdmin: () => void;
  onOpenPage: (page: string) => void;
  onOpenRequestPortal?: () => void;
  settings: SiteSettings;
}

interface LiveDateInfo {
  gregorianDate: string;
  timeStr: string;
  banglaDate: string;
  hijriDate: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  theme,
  onThemeToggle,
  onLanguageChange,
  onOpenAdmin,
  onOpenPage,
  onOpenRequestPortal,
  settings
}) => {
  const [dateInfo, setDateInfo] = useState<LiveDateInfo>({
    gregorianDate: '',
    timeStr: '',
    banglaDate: '',
    hijriDate: ''
  });

  const [weather, setWeather] = useState<LiveWeatherData | null>(null);
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(true);
  const gpsCoordsRef = useRef<{ lat: number; lon: number; cityEn: string; cityBn: string } | null>(null);

  // Real-time clock & Gregorian/Bangla/Hijri date ticker (follows viewer's local device timezone)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      if (lang === 'bn') {
        const dateStr = now.toLocaleDateString('bn-BD', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
        const timeStr = now.toLocaleTimeString('bn-BD', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        });
        setDateInfo({
          gregorianDate: dateStr,
          timeStr,
          banglaDate: getBanglaDate(now, 'bn'),
          hijriDate: getHijriDate(now, 'bn')
        });
      } else {
        const dateStr = now.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        });
        const timeStr = now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        });
        setDateInfo({
          gregorianDate: dateStr,
          timeStr,
          banglaDate: getBanglaDate(now, 'en'),
          hijriDate: getHijriDate(now, 'en')
        });
      }
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, [lang]);

  // Fetch live weather from coordinates
  const updateWeatherFromCoords = useCallback(
    async (lat: number, lon: number, cityEn: string, cityBn: string, source: 'gps' | 'ip' | 'timezone') => {
      const live = await fetchOpenMeteoWeather(lat, lon);
      if (!live) return false;
      setWeather({
        cityEn,
        cityBn: cityBn || findAreaBanglaName(cityEn) || cityEn,
        temperatureC: live.temperatureC,
        humidity: live.humidity,
        weatherCode: live.weatherCode,
        isDay: live.isDay,
        source,
        updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      return true;
    },
    []
  );

  // Detect viewer's exact physical location (IP first for instant load + GPS precision if available)
  const detectAndRefreshWeather = useCallback(
    async (forceGpsPrompt = false) => {
      setIsWeatherLoading(true);
      try {
        // 1. If we already have verified GPS coordinates, refresh live weather from them
        if (gpsCoordsRef.current && !forceGpsPrompt) {
          const { lat, lon, cityEn, cityBn } = gpsCoordsRef.current;
          const ok = await updateWeatherFromCoords(lat, lon, cityEn, cityBn, 'gps');
          if (ok) return;
        }

        // 2. Fast IP Geolocation for immediate viewer city + country detection
        const ipLoc = await detectVisitorLocationByIP();
        if (ipLoc) {
          await updateWeatherFromCoords(
            ipLoc.lat,
            ipLoc.lon,
            ipLoc.city,
            findAreaBanglaName(ipLoc.city),
            'ip'
          );
        } else {
          // 3. Browser timezone fallback if IP endpoints are blocked
          const tzLoc = await getLocationFromBrowserTimezone();
          await updateWeatherFromCoords(
            tzLoc.lat,
            tzLoc.lon,
            tzLoc.cityEn,
            findAreaBanglaName(tzLoc.cityEn),
            'timezone'
          );
        }

        // 4. Refine with Browser GPS for district/city-level accuracy (e.g., Chandpur, Feni, Cumilla)
        if (typeof navigator !== 'undefined' && navigator.geolocation) {
          let shouldRequestGps = forceGpsPrompt;
          if (!shouldRequestGps) {
            if (navigator.permissions) {
              try {
                const perm = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
                // Request automatically unless explicitly denied
                shouldRequestGps = perm.state !== 'denied';
              } catch {
                shouldRequestGps = true;
              }
            } else {
              shouldRequestGps = true;
            }
          }

          if (shouldRequestGps) {
            navigator.geolocation.getCurrentPosition(
              async (pos) => {
                const { latitude, longitude } = pos.coords;
                const names = await reverseGeocodeCoords(latitude, longitude);
                gpsCoordsRef.current = {
                  lat: latitude,
                  lon: longitude,
                  cityEn: names.cityEn,
                  cityBn: names.cityBn
                };
                await updateWeatherFromCoords(latitude, longitude, names.cityEn, names.cityBn, 'gps');
              },
              () => {
                // Keep IP/Timezone weather silently if visitor declines or iframe blocks GPS
              },
              { enableHighAccuracy: false, timeout: 8000, maximumAge: 180000 }
            );
          }
        }
      } finally {
        setIsWeatherLoading(false);
      }
    },
    [updateWeatherFromCoords]
  );

  // Initial detect + real-time auto-update every 2 minutes & when tab becomes active
  useEffect(() => {
    detectAndRefreshWeather(false);

    const interval = setInterval(() => {
      detectAndRefreshWeather(false);
    }, 2 * 60 * 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        detectAndRefreshWeather(false);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [detectAndRefreshWeather]);

  const renderWeatherIcon = () => {
    if (!weather) return <CloudSun className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />;
    const code = weather.weatherCode;
    if (code === 0) {
      return weather.isDay ? (
        <Sun className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
      );
    }
    if (code <= 2) {
      return weather.isDay ? (
        <CloudSun className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />
      ) : (
        <CloudMoon className="w-3.5 h-3.5 text-sky-300 shrink-0" />
      );
    }
    if (code === 3) return <Cloud className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
    if (code === 45 || code === 48) return <CloudFog className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
      return <CloudRain className="w-3.5 h-3.5 text-sky-400 shrink-0" />;
    }
    if (code >= 95) return <CloudLightning className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
    return <CloudSun className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />;
  };

  const displayCity = weather ? (lang === 'bn' ? weather.cityBn : weather.cityEn) : '';
  const displayTemp = weather
    ? lang === 'bn'
      ? `${toBengaliDigits(weather.temperatureC)}°সে`
      : `${weather.temperatureC}°C`
    : '';
  const displayHumidity = weather
    ? lang === 'bn'
      ? `আর্দ্রতা ${toBengaliDigits(weather.humidity)}%`
      : `Humidity ${weather.humidity}%`
    : '';
  const weatherCondition = weather ? getWeatherConditionText(weather.weatherCode, lang) : '';

  void settings;

  return (
    <div
      id="elaka-top-bar"
      className="bg-[#faf7f1] dark:bg-slate-950 text-slate-700 dark:text-slate-200 text-[11.5px] border-b border-[#eae2d3] dark:border-slate-800 py-1.5 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-4 gap-y-1.5">
        {/* Left: Original Live Badge + 2-Line Stacked Editorial Dateline */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Original Live Pill Badge */}
          <div className="inline-flex items-center gap-1 bg-red-600/95 text-white font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider animate-pulse shrink-0 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
            <span>{t('top_bar.live', lang)}</span>
          </div>

          {/* 2-Line Stacked Dates, Time & Real-Time Viewer-Location Weather */}
          <div className="flex flex-col leading-snug">
            {/* Line 1: Gregorian Date | Live Time | Live Visitor-Location Weather */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px]">
              <span className="font-semibold text-slate-800 dark:text-white whitespace-nowrap">
                {dateInfo.gregorianDate}
              </span>

              <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">|</span>
              <span className="font-semibold text-slate-700 dark:text-slate-100 tabular-nums whitespace-nowrap">
                {dateInfo.timeStr}
              </span>

              <span className="hidden lg:inline text-slate-300 dark:text-slate-600">|</span>
              <button
                type="button"
                onClick={() => detectAndRefreshWeather(true)}
                className="hidden lg:inline-flex items-center gap-1 text-slate-700 dark:text-emerald-300 hover:text-sky-600 dark:hover:text-sky-300 whitespace-nowrap cursor-pointer transition"
                title={
                  weather
                    ? lang === 'bn'
                      ? `${displayCity}: ${weatherCondition} (${displayTemp}, ${displayHumidity})${weather.updatedAt ? ` • লাইভ আপডেট: ${weather.updatedAt}` : ''} — সঠিক GPS লোকেশন সিঙ্ক করতে ক্লিক করুন`
                      : `${displayCity}: ${weatherCondition} (${displayTemp}, ${displayHumidity})${weather.updatedAt ? ` • Updated: ${weather.updatedAt}` : ''} — Click to sync exact GPS location`
                    : lang === 'bn'
                    ? 'আপনার এলাকার লাইভ আবহাওয়া লোড হচ্ছে...'
                    : 'Detecting your live local weather...'
                }
              >
                {weather ? (
                  <>
                    {renderWeatherIcon()}
                    <MapPin className="w-3 h-3 text-rose-500 dark:text-rose-400 shrink-0" />
                    <span className={`font-medium ${isWeatherLoading ? 'opacity-70' : ''}`}>
                      {displayCity}: {displayTemp} · {displayHumidity}
                    </span>
                  </>
                ) : (
                  <>
                    <CloudSun className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0 animate-pulse" />
                    <span className="font-medium text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'লোকেশন ও আবহাওয়া লোড হচ্ছে...' : 'Detecting local weather...'}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Line 2: Bangla Date & Hijri Date stacked cleanly right below */}
            {(dateInfo.banglaDate || dateInfo.hijriDate) && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                {dateInfo.banglaDate && (
                  <span className="text-sky-700 dark:text-sky-300 whitespace-nowrap">
                    {dateInfo.banglaDate}
                  </span>
                )}
                {dateInfo.banglaDate && dateInfo.hijriDate && (
                  <span className="text-slate-400 dark:text-slate-500">•</span>
                )}
                {dateInfo.hijriDate && (
                  <span className="text-amber-700 dark:text-amber-300 whitespace-nowrap">
                    {dateInfo.hijriDate}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Clean Navigation Links & Harmonized Compact Utilities */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 whitespace-nowrap ml-auto">
          <div className="hidden lg:flex items-center gap-3 text-slate-600 dark:text-slate-200 font-medium">
            <button
              id="top-epaper-btn"
              onClick={() => onOpenPage('about')}
              className="hidden xl:inline hover:text-sky-600 dark:hover:text-sky-300 transition cursor-pointer"
            >
              {t('footer.pages.about', lang)}
            </button>

            <button
              id="top-advertise-btn"
              onClick={() => onOpenPage('advertise')}
              className="hover:text-sky-600 dark:hover:text-sky-300 transition cursor-pointer"
            >
              {t('top_bar.advertise', lang)}
            </button>

            <button
              id="top-contact-btn"
              onClick={() => onOpenPage('contact')}
              className="hidden xl:inline hover:text-sky-600 dark:hover:text-sky-300 transition cursor-pointer"
            >
              {t('top_bar.contact_us', lang)}
            </button>

            <span className="h-3.5 w-px bg-slate-300 dark:bg-slate-700"></span>
          </div>

          {onOpenRequestPortal && (
            <button
              id="top-community-request-btn"
              onClick={onOpenRequestPortal}
              className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-300 hover:bg-sky-500/15 px-2 py-1 rounded-md font-semibold cursor-pointer transition"
              title={
                lang === 'bn'
                  ? 'রক্তদাতা, বাসা ভাড়া, জমি, হারানো-পাওয়া ও সার্ভিস রিকোয়েস্ট পাঠান'
                  : 'Submit Community Request'
              }
            >
              <PlusCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{lang === 'bn' ? 'রিকোয়েস্ট করুন' : 'Request'}</span>
            </button>
          )}

          {/* Theme Toggle */}
          <button
            id="theme-switcher-top-btn"
            onClick={onThemeToggle}
            className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 px-2 py-1 rounded-md font-medium cursor-pointer transition"
            title={
              theme === 'dark'
                ? lang === 'bn'
                  ? 'লাইট মোডে পরিবর্তন করুন'
                  : 'Switch to Light Mode'
                : lang === 'bn'
                ? 'ডার্ক মোডে পরিবর্তন করুন'
                : 'Switch to Dark Mode'
            }
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="hidden md:inline">{lang === 'bn' ? 'লাইট' : 'Light'}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                <span className="hidden md:inline">{lang === 'bn' ? 'ডার্ক' : 'Dark'}</span>
              </>
            )}
          </button>

          {/* Language Toggle */}
          <button
            id="language-switcher-btn"
            onClick={() => onLanguageChange(lang === 'bn' ? 'en' : 'bn')}
            className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 px-2 py-1 rounded-md font-medium cursor-pointer transition"
            title={lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>

          {/* Admin Button */}
          <button
            id="admin-login-shortcut-btn"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1 bg-slate-200/80 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 px-2.5 py-1 rounded-md border border-[#ddd2bd] dark:border-slate-700 font-semibold cursor-pointer transition"
            title={lang === 'bn' ? 'অ্যাডমিন ও রিপোর্টার প্যানেল' : 'Admin & Reporter Portal'}
          >
            <Lock className="w-3 h-3 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>{lang === 'bn' ? 'অ্যাডমিন' : 'Admin'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

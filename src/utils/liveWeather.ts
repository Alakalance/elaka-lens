import { Language } from '../types';
import { BANGLADESH_DIVISIONS } from '../data/bangladeshAreas';
import { translateAreaName } from '../data/translations';

export interface LiveWeatherData {
  cityEn: string;
  cityBn: string;
  countryCode?: string;
  temperatureC: number;
  humidity: number;
  weatherCode: number;
  isDay: boolean;
  source: 'gps' | 'ip' | 'timezone';
  updatedAt: string;
}

const GLOBAL_CITY_BN: Record<string, string> = {
  Dhaka: 'ঢাকা',
  Chattogram: 'চট্টগ্রাম',
  Chittagong: 'চট্টগ্রাম',
  Sylhet: 'সিলেট',
  Rajshahi: 'রাজশাহী',
  Khulna: 'খুলনা',
  Barishal: 'বরিশাল',
  Barisal: 'বরিশাল',
  Rangpur: 'রংপুর',
  Mymensingh: 'ময়মনসিংহ',
  Chandpur: 'চাঁদপুর',
  Feni: 'ফেনী',
  Comilla: 'কুমিল্লা',
  Cumilla: 'কুমিল্লা',
  Noakhali: 'নোয়াখালী',
  Lakshmipur: 'লক্ষ্মীপুর',
  Brahmanbaria: 'ব্রাহ্মণবাড়িয়া',
  CoxsBazar: 'কক্সবাজার',
  "Cox's Bazar": 'কক্সবাজার',
  Gazipur: 'গাজীপুর',
  Narayanganj: 'নারায়ণগঞ্জ',
  Savar: 'সাভার',
  Tangail: 'টাঙ্গাইল',
  Narsingdi: 'নরসিংদী',
  Jessore: 'যশোর',
  Jashore: 'যশোর',
  Bogura: 'বগুড়া',
  Bogra: 'বগুড়া',
  Kushtia: 'কুষ্টিয়া',
  Pabna: 'পাবনা',
  Dinajpur: 'দিনাজপুর',
  Faridpur: 'ফরিদপুর',
  London: 'লন্ডন',
  'New York': 'নিউ ইয়র্ক',
  Singapore: 'সিঙ্গাপুর',
  Tokyo: 'টোকিও',
  Dubai: 'দুবাই',
  'Abu Dhabi': 'আবুধাবি',
  Sharjah: 'শারজাহ',
  Riyadh: 'রিয়াদ',
  Jeddah: 'জেদ্দা',
  Makkah: 'মক্কা',
  Madinah: 'মদিনা',
  Dammam: 'দাম্মাম',
  Doha: 'দোহা',
  Kuwait: 'কুয়েত',
  'Kuwait City': 'কুয়েত সিটি',
  Muscat: 'মাস্কাট',
  Manama: 'মানামা',
  Kolkata: 'কলকাতা',
  Delhi: 'দিল্লি',
  'New Delhi': 'নয়াদিল্লি',
  Mumbai: 'মুম্বাই',
  'Kuala Lumpur': 'কুয়ালালামপুর',
  Bangkok: 'ব্যাংকক',
  Toronto: 'টরন্টো',
  Montreal: 'মন্ট্রিল',
  Sydney: 'সিডনি',
  Melbourne: 'মেলবোর্ন',
  Paris: 'প্যারিস',
  Berlin: 'বার্লিন',
  Rome: 'রোম',
  Milan: 'মিলান',
  Madrid: 'মাদ্রিদ',
  Lisbon: 'লিসবন',
  Athens: 'অ্যাথেন্স',
  Seoul: 'সিউল',
  Beijing: 'বেইজিং',
  Shanghai: 'সাংহাই',
  Jakarta: 'জাকার্তা',
  'Los Angeles': 'লস অ্যাঞ্জেলেস',
  'San Francisco': 'সান ফ্রান্সিসকো',
  Chicago: 'শিকাগো',
  Houston: 'হিউস্টন',
  'Council Bluffs': 'কাউন্সিল ব্লাফস',
  Ashburn: 'অ্যাশবার্ন',
  Karachi: 'করাচি',
  Lahore: 'লাহোর',
  Kathmandu: 'কাঠমান্ডু',
  Colombo: 'কলম্বো',
  Male: 'মালে'
};

function cleanLocationName(raw: string): string {
  return raw
    .replace(/\s+(District|Division|Zila|Zilla|Upazila|Thana|City|Municipality|Pourashava|Sadar)$/i, '')
    .trim();
}

export function findAreaBanglaName(nameEn: string): string {
  if (!nameEn) return '';
  const trimmed = nameEn.trim();
  if (GLOBAL_CITY_BN[trimmed]) return GLOBAL_CITY_BN[trimmed];

  const cleaned = cleanLocationName(trimmed);
  if (GLOBAL_CITY_BN[cleaned]) return GLOBAL_CITY_BN[cleaned];

  const lowerCleaned = cleaned.toLowerCase();
  for (const [k, v] of Object.entries(GLOBAL_CITY_BN)) {
    if (k.toLowerCase() === lowerCleaned) return v;
  }

  for (const div of BANGLADESH_DIVISIONS) {
    if (div.name_en.toLowerCase() === lowerCleaned) return div.name_bn;
    for (const dist of div.districts) {
      if (dist.name_en.toLowerCase() === lowerCleaned) return dist.name_bn;
      for (const upa of dist.upazilas) {
        if (upa.name_en.toLowerCase() === lowerCleaned) return upa.name_bn;
      }
    }
  }

  const translated = translateAreaName(cleaned, 'bn');
  return translated !== cleaned ? translated : trimmed;
}

export function getWeatherConditionText(code: number, lang: Language): string {
  if (code === 0) return lang === 'bn' ? 'পরিষ্কার আকাশ' : 'Clear sky';
  if (code <= 2) return lang === 'bn' ? 'আংশিক মেঘলা' : 'Partly cloudy';
  if (code === 3) return lang === 'bn' ? 'মেঘলা আকাশ' : 'Overcast';
  if (code === 45 || code === 48) return lang === 'bn' ? 'কুয়াশাচ্ছন্ন' : 'Foggy';
  if (code >= 51 && code <= 67) return lang === 'bn' ? 'হালকা/মাঝারি বৃষ্টি' : 'Rain';
  if (code >= 71 && code <= 77) return lang === 'bn' ? 'তুষারপাত' : 'Snow';
  if (code >= 80 && code <= 82) return lang === 'bn' ? 'দমকা বৃষ্টি' : 'Showers';
  if (code >= 95) return lang === 'bn' ? 'বজ্রসহ বৃষ্টি' : 'Thunderstorm';
  return lang === 'bn' ? 'স্বাভাবিক আবহাওয়া' : 'Fair';
}

export async function fetchOpenMeteoWeather(
  lat: number,
  lon: number
): Promise<{ temperatureC: number; humidity: number; weatherCode: number; isDay: boolean } | null> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,is_day&timezone=auto`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    const cur = json?.current;
    if (!cur) return null;
    return {
      temperatureC: Math.round(Number(cur.temperature_2m)),
      humidity: Math.round(Number(cur.relative_humidity_2m)),
      weatherCode: Number(cur.weather_code ?? 1),
      isDay: cur.is_day === 1
    };
  } catch {
    return null;
  }
}

export async function detectVisitorLocationByIP(): Promise<{
  city: string;
  countryCode?: string;
  lat: number;
  lon: number;
} | null> {
  // 1. GeoJS (Cloudflare-backed, fast, CORS-friendly)
  try {
    const res = await fetch('https://get.geojs.io/v1/ip/geo.json', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      const lat = Number(data?.latitude);
      const lon = Number(data?.longitude);
      if (!Number.isNaN(lat) && !Number.isNaN(lon) && (lat !== 0 || lon !== 0)) {
        return {
          city: data.city || data.region || data.country || 'Dhaka',
          countryCode: data.country_code,
          lat,
          lon
        };
      }
    }
  } catch {
    // Try next provider
  }

  // 2. ipwho.is
  try {
    const res = await fetch('https://ipwho.is/', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data?.success && data.latitude && data.longitude) {
        return {
          city: data.city || data.region || data.country || 'Dhaka',
          countryCode: data.country_code,
          lat: Number(data.latitude),
          lon: Number(data.longitude)
        };
      }
    }
  } catch {
    // Try next provider
  }

  // 3. FreeIPAPI
  try {
    const res = await fetch('https://freeipapi.com/api/json', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data?.latitude && data?.longitude) {
        return {
          city: data.cityName || data.regionName || data.countryName || 'Dhaka',
          countryCode: data.countryCode,
          lat: Number(data.latitude),
          lon: Number(data.longitude)
        };
      }
    }
  } catch {
    // Try next provider
  }

  // 4. ipapi.co
  try {
    const res = await fetch('https://ipapi.co/json/', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data?.latitude && data?.longitude) {
        return {
          city: data.city || data.region || data.country_name || 'Dhaka',
          countryCode: data.country_code,
          lat: Number(data.latitude),
          lon: Number(data.longitude)
        };
      }
    }
  } catch {
    // Fallback below
  }

  return null;
}

export async function reverseGeocodeCoords(
  lat: number,
  lon: number
): Promise<{ cityEn: string; cityBn: string; countryCode?: string }> {
  // 1. BigDataCloud (fast, CORS-friendly, supports bn & en)
  try {
    const [enRes, bnRes] = await Promise.all([
      fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
      ),
      fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=bn`
      )
    ]);

    let cityEn = '';
    let cityBn = '';
    let countryCode = '';

    if (enRes.ok) {
      const enJson = await enRes.json();
      countryCode = enJson.countryCode || '';
      // Prefer city / locality, or district admin level (e.g. Chandpur, Feni, Cumilla)
      const adminList: Array<{ name?: string; adminLevel?: number }> = enJson.localityInfo?.administrative || [];
      const districtAdmin = adminList.find((a) => a.adminLevel === 5) || adminList.find((a) => a.adminLevel === 4);
      cityEn =
        cleanLocationName(enJson.city || '') ||
        cleanLocationName(enJson.locality || '') ||
        cleanLocationName(districtAdmin?.name || '') ||
        cleanLocationName(enJson.principalSubdivision || '');
    }

    if (bnRes.ok) {
      const bnJson = await bnRes.json();
      cityBn =
        cleanLocationName(bnJson.city || '') ||
        cleanLocationName(bnJson.locality || '') ||
        cleanLocationName(bnJson.principalSubdivision || '');
    }

    if (cityEn || cityBn) {
      const mappedBn = findAreaBanglaName(cityEn);
      return {
        cityEn: cityEn || cityBn,
        cityBn: mappedBn && mappedBn !== cityEn ? mappedBn : cityBn || cityEn,
        countryCode
      };
    }
  } catch {
    // Try OpenStreetMap Nominatim fallback
  }

  // 2. Nominatim fallback
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&accept-language=en`
    );
    if (res.ok) {
      const data = await res.json();
      const addr = data?.address || {};
      const cityEn = cleanLocationName(
        addr.city || addr.town || addr.state_district || addr.county || addr.state || ''
      );
      if (cityEn) {
        return {
          cityEn,
          cityBn: findAreaBanglaName(cityEn),
          countryCode: (addr.country_code || '').toUpperCase()
        };
      }
    }
  } catch {
    // Ignore
  }

  return { cityEn: 'Local Area', cityBn: 'বর্তমান এলাকা' };
}

export async function getLocationFromBrowserTimezone(): Promise<{
  cityEn: string;
  lat: number;
  lon: number;
}> {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka';
    const rawCity = tz.split('/').pop()?.replace(/_/g, ' ') || 'Dhaka';
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(rawCity)}&count=1&language=en&format=json`
    );
    if (res.ok) {
      const json = await res.json();
      const first = json?.results?.[0];
      if (first) {
        return { cityEn: first.name || rawCity, lat: first.latitude, lon: first.longitude };
      }
    }
    return { cityEn: rawCity, lat: 23.8103, lon: 90.4125 };
  } catch {
    return { cityEn: 'Dhaka', lat: 23.8103, lon: 90.4125 };
  }
}

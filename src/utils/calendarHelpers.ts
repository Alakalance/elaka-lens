import { Language } from '../types';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)] ?? d);
}

const BANGLA_MONTHS_BN = [
  'বৈশাখ',
  'জ্যৈষ্ঠ',
  'আষাঢ়',
  'শ্রাবণ',
  'ভাদ্র',
  'আশ্বিন',
  'কার্তিক',
  'অগ্রহায়ণ',
  'পৌষ',
  'মাঘ',
  'ফাল্গুন',
  'চৈত্র'
];

const BANGLA_MONTHS_EN = [
  'Boishakh',
  'Joishtho',
  'Asharh',
  'Srabon',
  'Bhadro',
  'Ashwin',
  'Kartik',
  'Agrahayan',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitra'
];

const HIJRI_MONTHS_BN = [
  'মুহররম',
  'সফর',
  'রবিউল আউয়াল',
  'রবিউস সানি',
  'জমাদিউল আউয়াল',
  'জমাদিউস সানি',
  'রজব',
  'শাবান',
  'রমজান',
  'শাওয়াল',
  'জিলকদ',
  'জিলহজ'
];

const HIJRI_MONTHS_EN = [
  'Muharram',
  'Safar',
  "Rabi' al-Awwal",
  "Rabi' al-Thani",
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  "Dhu al-Qi'dah",
  'Dhu al-Hijjah'
];

function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Revised Bangladesh Bangla Academy Calendar (effective 2019):
 * Boishakh 1 starts on April 14 every year.
 * Boishakh–Ashwin: 31 days each (6 months)
 * Kartik–Chaitra: 30 days each, except Falgun which has 29 days (30 in leap year).
 */
export function getBanglaDate(date: Date, lang: Language): string {
  const gYear = date.getFullYear();
  const gMonth = date.getMonth(); // 0-11
  const gDay = date.getDate();

  // Check if current date is on or after April 14 of gYear
  const isBeforePohelaBoishakh = gMonth < 3 || (gMonth === 3 && gDay < 14);
  const bYear = isBeforePohelaBoishakh ? gYear - 594 : gYear - 593;
  const startGregorianYear = isBeforePohelaBoishakh ? gYear - 1 : gYear;
  const falgunLeapYear = isGregorianLeapYear(startGregorianYear + 1);

  const boishakhStart = new Date(startGregorianYear, 3, 14);
  const currentDayMidnight = new Date(gYear, gMonth, gDay);
  let diffDays = Math.floor(
    (currentDayMidnight.getTime() - boishakhStart.getTime()) / (1000 * 60 * 60 * 24)
  );

  const monthLengths = [
    31, // Boishakh
    31, // Joishtho
    31, // Asharh
    31, // Srabon
    31, // Bhadro
    31, // Ashwin
    30, // Kartik
    30, // Agrahayan
    30, // Poush
    30, // Magh
    falgunLeapYear ? 30 : 29, // Falgun
    30 // Chaitra
  ];

  let bMonthIdx = 0;
  for (let i = 0; i < monthLengths.length; i++) {
    if (diffDays < monthLengths[i]) {
      bMonthIdx = i;
      break;
    }
    diffDays -= monthLengths[i];
  }
  const bDay = diffDays + 1;

  if (lang === 'bn') {
    return `${toBengaliDigits(bDay)} ${BANGLA_MONTHS_BN[bMonthIdx]} ${toBengaliDigits(bYear)}`;
  }
  return `${bDay} ${BANGLA_MONTHS_EN[bMonthIdx]} ${bYear}`;
}

/**
 * Hijri / Arabic Calendar using Intl islamic-umalqura (with islamic fallback)
 */
export function getHijriDate(date: Date, lang: Language): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric'
    });
    const parts = formatter.formatToParts(date);
    const dayNum = Number(parts.find((p) => p.type === 'day')?.value || '1');
    const monthNum = Number(parts.find((p) => p.type === 'month')?.value || '1');
    const yearNum = Number(parts.find((p) => p.type === 'year')?.value || '1448');

    const monthIdx = Math.max(0, Math.min(11, monthNum - 1));
    if (lang === 'bn') {
      return `${toBengaliDigits(dayNum)} ${HIJRI_MONTHS_BN[monthIdx]} ${toBengaliDigits(yearNum)}`;
    }
    return `${dayNum} ${HIJRI_MONTHS_EN[monthIdx]} ${yearNum}`;
  } catch {
    return '';
  }
}

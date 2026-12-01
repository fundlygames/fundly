// Vyloučené země (restricted-countries.html, AML zásady) — vynucení při nákupu (audit S12).
// Zdroj země: hlavička cf-ipcountry (pokud ji hostitel posílá) a časové pásmo prohlížeče
// (Intl...timeZone). Ani jedno není neprůstřelné (VPN), proto je v checkoutu i výslovné
// prohlášení zákazníka a před odměnou ověření totožnosti (KYC).

export const RESTRICTED_COUNTRIES = new Set([
  "AF", "BY", "CF", "CG", "CU", "GN", "HT", "IR", "IQ", "LY", "ML", "MM", "KP", "RU",
  "SO", "SS", "SD", "SY", "UA", "VE", "YE", "GU", "PR",
]);

// IANA časová pásma, která leží jen ve vyloučených zemích
const TZ_COUNTRY: Record<string, string> = {
  "Asia/Kabul": "AF", "Europe/Minsk": "BY", "Africa/Bangui": "CF", "Africa/Brazzaville": "CG",
  "America/Havana": "CU", "Cuba": "CU", "Africa/Conakry": "GN", "America/Port-au-Prince": "HT",
  "Asia/Tehran": "IR", "Iran": "IR", "Asia/Baghdad": "IQ", "Africa/Tripoli": "LY", "Libya": "LY",
  "Africa/Bamako": "ML", "Asia/Yangon": "MM", "Asia/Rangoon": "MM", "Asia/Pyongyang": "KP",
  "Africa/Mogadishu": "SO", "Africa/Juba": "SS", "Africa/Khartoum": "SD", "Asia/Damascus": "SY",
  "Europe/Kyiv": "UA", "Europe/Kiev": "UA", "Europe/Uzhgorod": "UA", "Europe/Zaporozhye": "UA",
  "Europe/Simferopol": "UA", "America/Caracas": "VE", "Asia/Aden": "YE", "Pacific/Guam": "GU",
  "America/Puerto_Rico": "PR",
  "Europe/Moscow": "RU", "W-SU": "RU", "Europe/Kaliningrad": "RU", "Europe/Samara": "RU",
  "Europe/Volgograd": "RU", "Europe/Saratov": "RU", "Europe/Ulyanovsk": "RU", "Europe/Astrakhan": "RU",
  "Europe/Kirov": "RU", "Asia/Yekaterinburg": "RU", "Asia/Omsk": "RU", "Asia/Novosibirsk": "RU",
  "Asia/Barnaul": "RU", "Asia/Tomsk": "RU", "Asia/Novokuznetsk": "RU", "Asia/Krasnoyarsk": "RU",
  "Asia/Irkutsk": "RU", "Asia/Chita": "RU", "Asia/Yakutsk": "RU", "Asia/Khandyga": "RU",
  "Asia/Vladivostok": "RU", "Asia/Ust-Nera": "RU", "Asia/Magadan": "RU", "Asia/Sakhalin": "RU",
  "Asia/Srednekolymsk": "RU", "Asia/Kamchatka": "RU", "Asia/Anadyr": "RU",
};

export function countryFromTimeZone(tz: unknown): string | null {
  const s = String(tz ?? "").slice(0, 64);
  return TZ_COUNTRY[s] ?? null;
}

/** Kód vyloučené země, pokud požadavek z vyloučené země pochází (jinak null). */
export function restrictedCountry(req: Request, tz: unknown): string | null {
  const cc = (req.headers.get("cf-ipcountry") ?? "").toUpperCase();
  if (RESTRICTED_COUNTRIES.has(cc)) return cc;
  const tzCc = countryFromTimeZone(tz);
  if (tzCc && RESTRICTED_COUNTRIES.has(tzCc)) return tzCc;
  return null;
}

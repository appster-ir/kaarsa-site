/* ==========================================================
   KAARSA WEBSITE LOGIC (kaarsa.ir)
   Dynamic data.json loader + Aparat Player + Shopkeeper Tools
   ========================================================== */

const FALLBACK_DATA = {"meta": {"schemaVersion": 1, "updatedAt": "2026-12-17T12:00:00Z"}, "site": {"name": "کارسا", "tagline": "حسابداری، انبارداری و صدور فاکتور هوشمند", "heroTitle": "حسابداری و انبارداری مغازه‌ات، ۱۰۰٪ آفلاین و ضدتورم", "heroSubtitle": "فاکتور فروش بزن، بارکد اسکن کن، چک‌های صیادی رو مدیریت کن و سود واقعی (ضدتورم) کسب‌وکارت رو بدون اشتراک ماهانه و بدون نیاز به اینترنت ببین.", "version": "۱.۱.۰", "bazaarUrl": "https://cafebazaar.ir/app/ir.appster.kaarsa", "rubikaUrl": "https://rubika.ir/appster", "websiteUrl": "https://kaarsa.ir", "developerName": "گروه توسعه‌دهندگان اپستر (Appster)", "instagramHandle": "@appster_ir", "defaultTheme": "dark"}, "promoBanner": {"enabled": false, "badge": "جشنواره تخفیف", "text": "۲۰٪ تخفیف ویژه فعال‌سازی نسخه حرفه‌ای دائمی کارسا در کافه‌بازار", "ctaText": "دریافت تخفیف", "ctaUrl": "https://cafebazaar.ir/app/ir.appster.kaarsa", "endDate": "2027-01-10T23:59:59+03:30"}, "pricing": {"proPrice": "۴۹۰,۰۰۰", "proOldPrice": "", "proDiscountBadge": "", "currency": "تومان", "note": "فقط یک‌بار پرداخت برای همیشه • بدون اشتراک ماهانه یا سالانه"}, "heroStats": [{"value": "۱۰۰٪ آفلاین", "label": "حفظ کامل حریم خصوصی روی گوشی"}, {"value": "بدون اشتراک", "label": "امکانات پایه رایگان و نامحدود"}, {"value": "سود ضدتورم", "label": "محاسبه بر اساس قیمت خرید روز"}, {"value": "پرینتر بلوتوثی", "label": "چاپ مستقیم فیش ۵۸ و ۸۰ میلی‌متری"}], "gallery": [{"id": "g1", "title": "داشبورد و سود ضدتورم", "caption": "نمایش فروش دوره، سود واقعی ضدتورم و نمودار روند فروش و سود", "image": "assets/slides/01_dashboard.webp"}, {"id": "g2", "title": "صدور فاکتور سریع", "caption": "اسکن بارکد با دوربین، تسویه نقدی و نسیه، خروجی PDF و چاپ بلوتوثی", "image": "assets/slides/02_sales.webp"}, {"id": "g3", "title": "انبارداری و انبارگردانی", "caption": "تبدیل کارتن به عدد، کاردکس گردش کالا و مدیریت چند انبار", "image": "assets/slides/03_inventory.webp"}, {"id": "g4", "title": "دفتر حساب و چک صیادی", "caption": "طلب و بدهی مشتریان، مدیریت چک‌ها و یادآور هوشمند سررسید", "image": "assets/slides/04_ledger.webp"}, {"id": "g5", "title": "امکانات حرفه‌ای و شخصی‌سازی", "caption": "خروجی اکسل ۴ شیت، بکاپ رمزنگاری‌شده (.ksb) و قفل اثرانگشت", "image": "assets/slides/05_settings.webp"}], "tutorials": [{"id": "tut-1", "title": "آموزش شروع سریع با کارسا و تعریف اولین کالا", "category": "شروع کار", "duration": "۰۳:۲۰", "aparatUrl": "", "description": "نحوه تنظیم نام فروشگاه، انتخاب واحد پول (تومان/ریال)، ثبت کالا با قیمت خرید روز و تعریف واحد عمده (کارتن به عدد)."}, {"id": "tut-2", "title": "صدور فاکتور فروش، اسکن بارکد و ارسال PDF", "category": "فاکتور و فروش", "duration": "۰۴:۱۰", "aparatUrl": "", "description": "فروش سریع با بارکدخوان دوربین گوشی، ثبت تسویه نقدی/کارتخوان/نسیه و اشتراک‌گذاری فاکتور شیک در پیام‌رسان‌ها."}, {"id": "tut-3", "title": "اتصال پرینتر حرارتی بلوتوثی و چاپ فیش و لیبل بارکد", "category": "پرینتر و بارکد", "duration": "۰۳:۴۵", "aparatUrl": "", "description": "آموزش جفت‌سازی پرینترهای ۵۸ و ۸۰ میلی‌متری با گوشی، تنظیم عرض کاغذ و چاپ مستقیم فاکتور و برچسب بارکد."}, {"id": "tut-4", "title": "مدیریت چک‌های صیادی، نسیه مشتریان و یادآور سررسید", "category": "چک و حساب", "duration": "۰۳:۵۰", "aparatUrl": "", "description": "ثبت چک دریافتی و پرداختی با شناسه صیادی، تغییر وضعیت به پاس/برگشتی و تنظیم هشدار خودکار قبل از سررسید."}, {"id": "tut-5", "title": "پشتیبان‌گیری رمزنگاری‌شده (.ksb) و خروجی اکسل ۴ شیت", "category": "بکاپ و اکسل", "duration": "۰۲:۵۵", "aparatUrl": "", "description": "نحوه گرفتن بکاپ امن برای انتقال به گوشی جدید و دریافت گزارش جامع اکسل فارسی برای حسابدار."}], "printers": {"intro": "کارسا از طریق پروتکل استاندارد بلوتوث (ESC/POS) با طیف گسترده‌ای از پرینترهای حرارتی رومیزی و جیبی ۵۸ و ۸۰ میلی‌متری بدون نیاز به درایور اضافه کار می‌کند.", "models": [{"brand": "میوا (Meva)", "models": "TP-860, TP-870, MP-58, MP-80", "width": "۵۸ و ۸۰ میلی‌متر"}, {"brand": "اسکار (Oscar)", "models": "POS88, POS58, سری بلوتوثی جیبی", "width": "۵۸ و ۸۰ میلی‌متر"}, {"brand": "بیکسلون (Bixolon)", "models": "SPP-R200, SPP-R310, SRP-350", "width": "۵۸ و ۸۰ میلی‌متر"}, {"brand": "اکس‌پرینتر (Xprinter)", "models": "XP-P300, XP-P800, XP-T80", "width": "۵۸ و ۸۰ میلی‌متر"}, {"brand": "رنگتا و پرینترهای عمومی", "models": "RPP02N, MPT-II, PT-210 و مدل‌های ESC/POS", "width": "۵۸ و ۸۰ میلی‌متر"}], "steps": ["ابتدا پرینتر را روشن کرده و در تنظیمات بلوتوث گوشی، آن را Pair (جفت) کنید (پین پیش‌فرض معمولاً 0000 یا 1234 است).", "وارد پیش‌نمایش فاکتور یا ساخت برچسب بارکد در کارسا شوید و روی «چاپ با پرینتر بلوتوثی» بزنید.", "نام پرینتر را از لیست انتخاب کرده و عرض کاغذ (۵۸ یا ۸۰ میلی‌متر) را تعیین کنید تا چاپ فوری انجام شود."]}, "articles": [{"id": "art-1", "title": "تفاوت سود دفتری و سود واقعی ضدتورم چیست؟", "category": "مدیریت مالی", "readTime": "۳ دقیقه", "summary": "چرا خیلی از مغازه‌داران با وجود فروش بالا، آخر سال سرمایه خرید مجدد جنس را ندارند و کارسا چطور این مشکل را حل می‌کند؟", "content": "فرض کنید کالایی را ماه گذشته ۱۰۰ هزار تومان خریده‌اید و امروز ۱۴۰ هزار تومان می‌فروشید. در حسابداری سنتی، سود شما ۴۰ هزار تومان ثبت می‌شود. اما اگر امروز بخواهید همان کالا را دوباره از عمده‌فروش بخرید و قیمت خرید روز آن ۱۲۵ هزار تومان شده باشد، شما ۲۵ هزار تومان فقط برای جایگزینی همان یک عدد کالا در قفسه نیاز دارید!\n\nبنابراین سود واقعی قابل برداشت شما تنها ۱۵ هزار تومان است. اگر کل ۴۰ هزار تومان را برداشت کنید، عملاً از اصل سرمایه مغازه خرج کرده‌اید و به مرور قفسه‌ها خالی می‌شوند.\n\nکارسا به‌صورت خودکار این دو عدد را تفکیک می‌کند: «ذخیره جایگزینی تورم» را کنار می‌گذارد و «سود واقعی ضدتورم» را به شما نشان می‌دهد تا تصمیم‌های مالی دقیق‌تری بگیرید."}, {"id": "art-2", "title": "چطور انبارگردانی مغازه را فقط با دوربین گوشی انجام دهیم؟", "category": "انبارداری", "readTime": "۲ دقیقه", "summary": "راهنمای عملی شمارش سریع قفسه‌ها بدون نیاز به دستگاه بارکدخوان گران‌قیمت و ثبت خودکار کسری یا اضافی انبار.", "content": "برای انبارگردانی دیگر نیازی به برگه کاغذ و اکسل‌های زمان‌بر ندارید. کافی است در کارسا وارد تب «انبار» و بخش «انبارگردانی» شوید.\n\nدکمه اسکن بارکد دوربین را بزنید و به‌صورت متوالی بارکد کالاهای هر قفسه را اسکن کنید. کارسا با هر اسکن، یک عدد به شمارش فیزیکی آن کالا اضافه می‌کند و در لحظه اختلاف آن را با موجودی سیستم نمایش می‌دهد.\n\nدر پایان با یک لمس، مغایرت‌ها ثبت و در کاردکس هر کالا تاریخچه دقیق انبارگردانی ذخیره می‌شود."}, {"id": "art-3", "title": "چرا حسابداری آفلاین برای کسب‌وکارهای کوچک امن‌تر و سریع‌تر است؟", "category": "امنیت داده", "readTime": "۲ دقیقه", "summary": "بررسی مزایای ذخیره داده‌های مالی روی حافظه گوشی همراه با بکاپ رمزنگاری‌شده (.ksb) در مقایسه با سرویس‌های وابسته به اینترنت.", "content": "در لحظات شلوغی مغازه، قطعی یا کندی اینترنت نباید جلوی صدور فاکتور و پاسخ به مشتری را بگیرد. اپلیکیشن ۱۰۰٪ آفلاین کارسا در کسری از ثانیه اجرا می‌شود و فاکتور صادر می‌کند.\n\nاز نظر محرمانگی نیز تمام لیست قیمت‌های خرید، حاشیه سود و حساب‌های مشتریان شما صرفاً روی گوشی خودتان می‌ماند و به هیچ سرور بیرونی ارسال نمی‌شود. با گرفتن بکاپ دوره‌ای رمزنگاری‌شده (.ksb) و نگهداری آن در جای امن، هم سرعت و محرمانگی را دارید و هم خیال‌تان از بابت تغییر یا گم شدن گوشی راحت است."}], "changelog": [{"version": "۱.۱.۰", "date": "آذر ۱۴۰۵", "badge": "نسخه فعلی", "items": ["افزودن ورود و اتصال به حساب کافه‌بازار جهت بازیابی خودکار نسخه حرفه‌ای", "ارائه نسخه حرفه‌ای دائمی (یک‌بار پرداخت همیشگی، بدون اشتراک ماهانه)", "بازطراحی و دسته‌بندی منظم صفحه تنظیمات در ۴ گروه کاربردی", "بهبود صفحه شروع (اسپلش) و ساده‌سازی واحدها و دسته‌بندی‌های پیش‌فرض", "افزودن بررسی هوشمند بروزرسانی از سرویس بومی کافه‌بازار"]}, {"version": "۱.۰.۰", "date": "آذر ۱۴۰۵", "badge": "انتشار اولیه", "items": ["انتشار رسمی حسابداری و انبارداری ۱۰۰٪ آفلاین کارسا با سود ضدتورم", "صدور فاکتور فروش، خرید و برگشت از فروش با خروجی PDF و تصویر", "مدیریت چک‌های صیادی، دفتر حساب مشتریان، بارکدخوان و چاپ بلوتوثی", "خروجی اکسل ۴ شیت فارسی (.xlsx) و پشتیبان‌گیری رمزنگاری‌شده (.ksb)"]}], "roadmap": ["اعلان‌های هوشمند تخفیف و اطلاعیه‌های آنی در نسخه ۱.۲.۰", "قالب‌های جدید و قابل شخصی‌سازی فاکتور فروش با لوگوی فروشگاه", "گزارش‌ساز پیشرفته پرفروش‌ترین کالاها و مشتریان وفادار"], "faqs": [{"q": "آیا برای استفاده از کارسا باید اشتراک ماهانه بخرم؟", "a": "خیر! تمام امکانات اصلی کارسا (ثبت نامحدود کالا، صدور فاکتور، دفتر حساب، چک صیادی، هزینه‌ها و داشبورد ضدتورم) برای همیشه رایگان هستند. امکانات حرفه‌ای نیز تنها با یک‌بار پرداخت دائمی از طریق کافه‌بازار فعال می‌شوند و هیچ تمدید ماهانه یا سالانه‌ای ندارند."}, {"q": "آیا کارسا بدون اینترنت کار می‌کند؟", "a": "بله، کارسا ۱۰۰٪ آفلاین طراحی شده است. حتی پس از فعال‌سازی نسخه حرفه‌ای، رسید خرید به‌صورت امن روی دستگاه شما ذخیره می‌شود و برای استفاده روزمره از هیچ‌کدام از بخش‌ها نیازی به اینترنت نخواهید داشت."}, {"q": "اگر گوشی‌ام را عوض کنم، نسخه حرفه‌ای و اطلاعاتم چه می‌شود؟", "a": "نسخه حرفه‌ای به حساب کافه‌بازار شما متصل است و روی گوشی جدید با یک کلیک به‌صورت خودکار بازیابی می‌شود. برای انتقال اطلاعات مالی هم کافی است فایل پشتیبان رمزنگاری‌شده (.ksb) را به گوشی جدید منتقل و بازیابی کنید."}, {"q": "اطلاعات مالی مغازه من روی سرورهای شما ذخیره می‌شود؟", "a": "خیر، به هیچ وجه. تمامی اطلاعات کالاها، فاکتورها، چک‌ها و حساب‌های مشتریان شما فقط روی حافظه داخلی گوشی خودتان ذخیره می‌شود و ما هیچ دسترسی به داده‌های شما نداریم."}, {"q": "چطور می‌توانم از پشتیبانی کارسا کمک بگیرم؟", "a": "تیم پشتیبانی اپستر از طریق پیام‌رسان روبیکا (rubika.ir/appster) پاسخگوی سوالات، راهنمایی اتصال پرینتر و پیشنهادهای شماست."}], "privacy": ["تمامی اطلاعات مالی، انبار و اشخاص صرفاً روی دیتابیس داخلی گوشی شما ذخیره می‌شود.", "دسترسی دوربین تنها برای اسکن لحظه‌ای بارکد است و هیچ عکس یا ویدیویی ذخیره یا ارسال نمی‌گردد.", "دسترسی بلوتوث صرفاً جهت اتصال به پرینتر حرارتی برای چاپ فاکتور و برچسب بارکد استفاده می‌شود.", "فایل‌های پشتیبان (.ksb) به‌صورت اختصاصی رمزنگاری می‌شوند و تنها داخل خود کارسا قابل بازیابی هستند."]};

let SITE_DATA = FALLBACK_DATA;
let activeSlideIdx = 0;
let activeTutCat = 'همه';
let tutQuery = '';
let countdownTimer = null;

// ==================== HELPERS ====================
const FA_DIGITS = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];

function toFa(val) {
  return String(val ?? '').replace(/\d/g, d => FA_DIGITS[Number(d)]);
}

function toEnDigits(str) {
  return String(str ?? '')
    .replace(/[۰-۹]/g, ch => String(FA_DIGITS.indexOf(ch)))
    .replace(/[٠-٩]/g, ch => String('٠١٢٣٤٥٦٧٨٩'.indexOf(ch)));
}

function parseNum(str) {
  const clean = toEnDigits(str).replace(/[^\d.]/g, '');
  const n = parseFloat(clean);
  return Number.isFinite(n) ? n : 0;
}

function fmtToman(n) {
  const rounded = Math.round(n);
  const sign = rounded < 0 ? '-' : '';
  return sign + toFa(Math.abs(rounded).toLocaleString('en-US')) + ' تومان';
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

// ==================== JALALI (SHAMSI) CONVERTER ====================
function gregorianToJalali(gy, gm, gd) {
  const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  let jy = (gy <= 1600) ? 0 : 979;
  gy -= (gy <= 1600) ? 621 : 1600;
  const gy2 = (gm > 2) ? (gy + 1) : gy;
  let days = (365 * gy) + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) +
             Math.floor((gy2 + 399) / 400) - 80 + gd + g_d_m[gm - 1];
  jy += 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  const jm = (days < 186) ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
  const jd = 1 + ((days < 186) ? (days % 31) : ((days - 186) % 30));
  return [jy, jm, jd];
}

function formatShamsi(dateObj) {
  const [jy, jm, jd] = gregorianToJalali(
    dateObj.getFullYear(),
    dateObj.getMonth() + 1,
    dateObj.getDate()
  );
  const months = [
    '', 'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
    'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
  ];
  return `${toFa(jd)} ${months[jm]} ${toFa(jy)} (${toFa(jy)}/${toFa(String(jm).padStart(2,'0'))}/${toFa(String(jd).padStart(2,'0'))})`;
}

// ==================== NUMBER TO PERSIAN WORDS (SAYAD CHECK) ====================
function numberToPersianWords(num) {
  num = Math.floor(Math.abs(Number(num) || 0));
  if (num === 0) return 'صفر';
  const ones = ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه'];
  const teens = ['ده', 'یازده', 'دوازده', 'سیزده', 'چهارده', 'پانزده', 'شانزده', 'هفده', 'هجده', 'نوزده'];
  const tens = ['', '', 'بیست', 'سی', 'چهل', 'پنجاه', 'شصت', 'هفتاد', 'هشتاد', 'نود'];
  const hundreds = ['', 'صد', 'دویست', 'سیصد', 'چهارصد', 'پانصد', 'ششصد', 'هفتصد', 'هشتصد', 'نهصد'];
  const scales = ['', 'هزار', 'میلیون', 'میلیارد', 'هزار میلیارد'];

  function threeDigit(n) {
    const parts = [];
    const h = Math.floor(n / 100);
    const rem = n % 100;
    if (h > 0) parts.push(hundreds[h]);
    if (rem >= 10 && rem < 20) {
      parts.push(teens[rem - 10]);
    } else {
      const t = Math.floor(rem / 10);
      const o = rem % 10;
      if (t > 0) parts.push(tens[t]);
      if (o > 0) parts.push(ones[o]);
    }
    return parts.join(' و ');
  }

  const groups = [];
  let sIdx = 0;
  let temp = num;
  while (temp > 0 && sIdx < scales.length) {
    const chunk = temp % 1000;
    if (chunk > 0) {
      const w = threeDigit(chunk);
      groups.unshift(scales[sIdx] ? `${w} ${scales[sIdx]}` : w);
    }
    temp = Math.floor(temp / 1000);
    sIdx++;
  }
  return groups.join(' و ');
}

// ==================== APARAT HASH EXTRACTOR ====================
function extractAparatHash(url) {
  const s = String(url ?? '').trim();
  if (!s) return '';
  const m1 = s.match(/aparat\.com\/v\/([A-Za-z0-9_-]+)/i);
  if (m1) return m1[1];
  const m2 = s.match(/videohash\/([A-Za-z0-9_-]+)/i);
  if (m2) return m2[1];
  if (/^[A-Za-z0-9_-]{4,16}$/.test(s)) return s;
  return '';
}

// ==================== THEME ====================
function initTheme(defaultTheme) {
  const saved = localStorage.getItem('kaarsa_theme') || defaultTheme || 'dark';
  applyTheme(saved);
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      localStorage.setItem('kaarsa_theme', next);
      applyTheme(next);
    });
  }
}

function applyTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  btn.innerHTML = mode === 'light'
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
}

// ==================== RENDER ALL DYNAMIC SECTIONS ====================
function renderSite(data) {
  SITE_DATA = data;
  const s = data.site || {};

  // Text & Links
  document.title = `${s.name || 'کارسا'} | ${s.tagline || 'حسابداری، انبارداری و فاکتور'}`;
  setText('navBrandName', s.name);
  setText('navBrandSub', s.tagline);
  setText('heroVersion', `نسخه جدید ${s.version || '۱.۱.۰'} در کافه‌بازار`);
  setText('heroTitle', s.heroTitle);
  setText('heroSubtitle', s.heroSubtitle);
  setText('footerDev', s.developerName);
  setText('footerMeta', `${(s.websiteUrl || 'kaarsa.ir').replace(/^https?:\/\//, '')}  •  ${s.instagramHandle || '@appster_ir'}`);

  document.querySelectorAll('[data-bazaar-link]').forEach(a => {
    a.href = s.bazaarUrl || 'https://cafebazaar.ir/app/ir.appster.kaarsa';
  });
  document.querySelectorAll('[data-rubika-link]').forEach(a => {
    a.href = s.rubikaUrl || 'https://rubika.ir/appster';
  });

  renderPromoBanner(data.promoBanner, s.bazaarUrl);
  renderHeroStats(data.heroStats || []);
  renderGallery(data.gallery || []);
  renderPricing(data.pricing || {}, s.bazaarUrl);
  renderTutorials(data.tutorials || []);
  renderPrinters(data.printers || {});
  renderArticles(data.articles || []);
  renderChangelog(data.changelog || [], data.roadmap || []);
  renderFaqs(data.faqs || []);
  renderPrivacy(data.privacy || []);
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && val !== undefined && val !== null) el.textContent = val;
}

function renderPromoBanner(promo, fallbackUrl) {
  const wrap = document.getElementById('promoBanner');
  if (!wrap) return;
  clearInterval(countdownTimer);
  if (!promo || !promo.enabled) {
    wrap.classList.add('hidden');
    return;
  }
  const endTs = promo.endDate ? new Date(promo.endDate).getTime() : 0;
  if (endTs && endTs <= Date.now()) {
    wrap.classList.add('hidden');
    return;
  }
  wrap.classList.remove('hidden');
  setText('promoBadge', promo.badge || 'تخفیف ویژه');
  setText('promoText', promo.text || '');
  const cta = document.getElementById('promoCta');
  if (cta) {
    cta.textContent = promo.ctaText || 'دریافت';
    cta.href = promo.ctaUrl || fallbackUrl || '#pricing';
  }
  const cdEl = document.getElementById('promoCountdown');
  if (endTs && cdEl) {
    cdEl.style.display = 'inline-block';
    const tick = () => {
      const diff = endTs - Date.now();
      if (diff <= 0) {
        wrap.classList.add('hidden');
        clearInterval(countdownTimer);
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const sec = Math.floor((diff % 60000) / 1000);
      cdEl.textContent = `${toFa(d)} روز : ${toFa(String(h).padStart(2,'0'))}:${toFa(String(m).padStart(2,'0'))}:${toFa(String(sec).padStart(2,'0'))}`;
    };
    tick();
    countdownTimer = setInterval(tick, 1000);
  } else if (cdEl) {
    cdEl.style.display = 'none';
  }
}

function renderHeroStats(stats) {
  const el = document.getElementById('heroStats');
  if (!el) return;
  el.innerHTML = stats.map(st => `
    <div class="glass-card stat-card">
      <div class="stat-val">${esc(st.value)}</div>
      <div class="stat-lbl">${esc(st.label)}</div>
    </div>
  `).join('');
}

function renderGallery(slides) {
  if (!slides.length) return;
  const img = document.getElementById('heroSlideImg');
  const pills = document.getElementById('heroSlidePills');
  if (!img || !pills) return;

  function showSlide(i) {
    activeSlideIdx = i;
    const item = slides[i];
    img.src = item.image;
    img.alt = item.title;
    pills.querySelectorAll('.slide-pill').forEach((b, idx) => {
      b.classList.toggle('active', idx === i);
    });
  }

  pills.innerHTML = slides.map((s, idx) =>
    `<button type="button" class="slide-pill ${idx === 0 ? 'active' : ''}" data-idx="${idx}">${esc(s.title)}</button>`
  ).join('');

  pills.querySelectorAll('.slide-pill').forEach(btn => {
    btn.addEventListener('click', () => showSlide(Number(btn.dataset.idx)));
  });

  const frame = document.getElementById('heroSlideFrame');
  if (frame) {
    frame.onclick = () => openLightbox(slides[activeSlideIdx]);
  }
  showSlide(0);
}

function renderPricing(p, bazaarUrl) {
  setText('proPriceNum', `${p.proPrice || '۴۹۰,۰۰۰'} ${p.currency || 'تومان'}`);
  setText('proNote', p.note || 'یک‌بار پرداخت برای همیشه • بدون اشتراک ماهانه');
  const oldEl = document.getElementById('proOldPrice');
  if (oldEl) {
    if (p.proOldPrice) {
      oldEl.textContent = `${p.proOldPrice} ${p.currency || 'تومان'}`;
      oldEl.style.display = 'inline';
    } else {
      oldEl.style.display = 'none';
    }
  }
  const discEl = document.getElementById('proDiscBadge');
  if (discEl) {
    if (p.proDiscountBadge) {
      discEl.textContent = p.proDiscountBadge;
      discEl.style.display = 'inline-block';
    } else {
      discEl.style.display = 'none';
    }
  }
}

// ==================== APARAT TRAINING CENTER ====================
function renderTutorials(list) {
  const catsWrap = document.getElementById('tutCats');
  const grid = document.getElementById('tutGrid');
  if (!catsWrap || !grid) return;

  const cats = ['همه', ...Array.from(new Set(list.map(t => t.category).filter(Boolean)))];
  catsWrap.innerHTML = cats.map(c =>
    `<button type="button" class="cat-pill ${c === activeTutCat ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`
  ).join('');

  catsWrap.querySelectorAll('.cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTutCat = btn.dataset.cat;
      renderTutorials(SITE_DATA.tutorials || []);
    });
  });

  const q = tutQuery.trim().toLowerCase();
  const filtered = list.filter(t => {
    const matchCat = activeTutCat === 'همه' || t.category === activeTutCat;
    const matchQ = !q || (t.title + ' ' + t.description + ' ' + t.category).toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (!filtered.length) {
    grid.innerHTML = '<div class="glass-card" style="grid-column:1/-1;padding:28px;text-align:center;color:var(--ink-muted)">ویدیویی با این فیلتر پیدا نشد.</div>';
    return;
  }

  grid.innerHTML = filtered.map(t => {
    const hasVideo = Boolean(extractAparatHash(t.aparatUrl));
    return `
      <article class="glass-card tut-card" data-tut-id="${esc(t.id)}">
        <div class="tut-thumb">
          ${t.thumbnail ? `<img src="${esc(t.thumbnail)}" alt="${esc(t.title)}" loading="lazy"/>` : ''}
          <span class="tut-status ${hasVideo ? '' : 'soon'}">${hasVideo ? 'پخش از آپارات' : 'به‌زودی'}</span>
          <div class="play-circle">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </div>
          ${t.duration ? `<span class="tut-duration">${esc(t.duration)}</span>` : ''}
        </div>
        <div class="tut-body">
          <div class="tut-cat">${esc(t.category)}</div>
          <h3>${esc(t.title)}</h3>
          <p>${esc(t.description)}</p>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.tut-card').forEach(card => {
    card.addEventListener('click', () => {
      const item = list.find(x => x.id === card.dataset.tutId);
      if (item) openVideoModal(item);
    });
  });
}

function openVideoModal(item) {
  const modal = document.getElementById('videoModal');
  const title = document.getElementById('videoModalTitle');
  const wrap = document.getElementById('videoPlayerWrap');
  const desc = document.getElementById('videoModalDesc');
  const extLink = document.getElementById('videoExtLink');
  if (!modal || !wrap) return;

  title.textContent = item.title;
  desc.textContent = item.description || '';
  const hash = extractAparatHash(item.aparatUrl);

  if (hash) {
    wrap.innerHTML = `<iframe src="https://www.aparat.com/video/video/embed/videohash/${encodeURIComponent(hash)}/vt/frame" allowFullScreen="true" webkitallowfullscreen="true" mozallowfullscreen="true" loading="lazy"></iframe>`;
    extLink.href = `https://www.aparat.com/v/${encodeURIComponent(hash)}`;
    extLink.style.display = 'inline-flex';
  } else {
    wrap.innerHTML = `
      <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;color:#d8cff2;">
        <div style="font-size:40px;margin-bottom:10px;">🎬</div>
        <strong style="font-size:16px;margin-bottom:6px;">ویدیوی این آموزش به‌زودی در آپارات منتشر می‌شود</strong>
        <span style="font-size:13px;color:#a699cb;">پس از بارگذاری در آپارات و ثبت لینک در پنل مدیریت کارسا، پخش مستقیم اینجا فعال می‌شود.</span>
      </div>`;
    extLink.style.display = 'none';
  }
  modal.classList.add('open');
}

function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  const wrap = document.getElementById('videoPlayerWrap');
  if (wrap) wrap.innerHTML = '';
  if (modal) modal.classList.remove('open');
}

// ==================== PRINTERS, ARTICLES, CHANGELOG, FAQ, PRIVACY ====================
function renderPrinters(pr) {
  setText('printersIntro', pr.intro);
  const tbody = document.getElementById('printerTableBody');
  if (tbody && Array.isArray(pr.models)) {
    tbody.innerHTML = pr.models.map(m => `
      <tr>
        <td><strong>${esc(m.brand)}</strong></td>
        <td style="direction:ltr;text-align:right;color:var(--ink-2)">${esc(m.models)}</td>
        <td>${esc(m.width)}</td>
      </tr>
    `).join('');
  }
  const stepsEl = document.getElementById('printerSteps');
  if (stepsEl && Array.isArray(pr.steps)) {
    stepsEl.innerHTML = pr.steps.map((st, idx) => `
      <div class="step-item">
        <span class="step-num">${toFa(idx + 1)}</span>
        <div style="font-size:13.5px;color:var(--ink-2)">${esc(st)}</div>
      </div>
    `).join('');
  }
}

function renderArticles(list) {
  const grid = document.getElementById('articlesGrid');
  if (!grid) return;
  grid.innerHTML = list.map(a => `
    <article class="glass-card art-card" data-art-id="${esc(a.id)}">
      <div class="art-meta">
        <span>${esc(a.category)}</span>
        <span>مطالعه: ${esc(a.readTime)}</span>
      </div>
      <h3>${esc(a.title)}</h3>
      <p>${esc(a.summary)}</p>
      <span class="art-more">ادامه مطلب ←</span>
    </article>
  `).join('');

  grid.querySelectorAll('.art-card').forEach(card => {
    card.addEventListener('click', () => {
      const item = list.find(x => x.id === card.dataset.artId);
      if (item) openArticleModal(item);
    });
  });
}

function openArticleModal(art) {
  const modal = document.getElementById('articleModal');
  setText('articleModalTitle', art.title);
  setText('articleModalMeta', `${art.category}  •  زمان مطالعه: ${art.readTime}`);
  const body = document.getElementById('articleModalBody');
  if (body) {
    body.innerHTML = String(art.content || '')
      .split(/\n+/)
      .filter(Boolean)
      .map(p => `<p style="margin-bottom:14px;font-size:14.5px;color:var(--ink-2);line-height:1.95;">${esc(p)}</p>`)
      .join('');
  }
  if (modal) modal.classList.add('open');
}

function openLightbox(slide) {
  const modal = document.getElementById('lightboxModal');
  setText('lightboxTitle', slide.title);
  setText('lightboxCaption', slide.caption);
  const img = document.getElementById('lightboxImg');
  if (img) img.src = slide.image;
  if (modal) modal.classList.add('open');
}

function renderChangelog(list, roadmap) {
  const wrap = document.getElementById('changelogWrap');
  if (wrap) {
    wrap.innerHTML = list.map(c => `
      <div class="glass-card changelog-item">
        <div class="changelog-head">
          <span class="ver-badge">نسخه ${esc(c.version)}</span>
          <strong style="font-size:14px">${esc(c.badge)}</strong>
          <span style="font-size:12.5px;color:var(--ink-muted)">• ${esc(c.date)}</span>
        </div>
        <ul class="changelog-list">
          ${(c.items || []).map(it => `<li>${esc(it)}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  }
  const rm = document.getElementById('roadmapList');
  if (rm) {
    rm.innerHTML = roadmap.map(r => `
      <div class="step-item">
        <span class="step-num">★</span>
        <div style="font-size:13.5px;color:var(--ink-2)">${esc(r)}</div>
      </div>
    `).join('');
  }
}

function renderFaqs(list) {
  const wrap = document.getElementById('faqList');
  if (!wrap) return;
  wrap.innerHTML = list.map((f, idx) => `
    <div class="glass-card faq-item ${idx === 0 ? 'open' : ''}">
      <button type="button" class="faq-q">
        <span>${esc(f.q)}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-a">${esc(f.a)}</div>
    </div>
  `).join('');

  wrap.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.classList.toggle('open');
    });
  });
}

function renderPrivacy(items) {
  const el = document.getElementById('privacyList');
  if (!el) return;
  el.innerHTML = items.map(p => `<li><span class="check-ic">✓</span><span>${esc(p)}</span></li>`).join('');
}

// ==================== SHOPKEEPER INTERACTIVE TOOLS ====================
function initShopkeeperTools() {
  // Tabs switching
  document.querySelectorAll('.tool-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tool-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tool-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });

  // 1. Anti-Inflation Profit Calculator
  const calcProfit = () => {
    const buy = parseNum(document.getElementById('pBuy').value);
    const rep = parseNum(document.getElementById('pRep').value);
    const sell = parseNum(document.getElementById('pSell').value);
    const qty = Math.max(1, parseNum(document.getElementById('pQty').value));

    const paperProfit = (sell - buy) * qty;
    const inflationReserve = Math.max(0, rep - buy) * qty;
    const realProfit = (sell - Math.max(buy, rep)) * qty;

    setText('resPaperProfit', fmtToman(paperProfit));
    setText('resInflationReserve', fmtToman(inflationReserve));
    const realEl = document.getElementById('resRealProfit');
    if (realEl) {
      realEl.textContent = fmtToman(realProfit);
      realEl.className = 'result-val ' + (realProfit > 0 ? 'val-good' : 'val-bad');
    }
    const alertEl = document.getElementById('profitAlert');
    if (alertEl) {
      if (sell < rep) {
        alertEl.className = 'result-alert warn';
        alertEl.textContent = '⚠️ هشدار: قیمت فروش شما کمتر از قیمت خرید روز (جایگزینی) است! با این فروش عملاً سرمایه مغازه کاهش می‌یابد.';
      } else if (inflationReserve > 0) {
        alertEl.className = 'result-alert';
        alertEl.textContent = `✅ مبلغ ${fmtToman(inflationReserve)} را برای خرید مجدد کالا کنار بگذارید و فقط ${fmtToman(realProfit)} را به‌عنوان سود قابل برداشت در نظر بگیرید.`;
      } else {
        alertEl.className = 'result-alert';
        alertEl.textContent = '✅ قیمت خرید روز تغییری نداشته و کل سود دفتری شما همان سود واقعی است.';
      }
    }
  };
  ['pBuy', 'pRep', 'pSell', 'pQty'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', calcProfit);
  });
  calcProfit();

  // 2. Check Ra's (Average Maturity Date) Calculator
  let checks = [
    { amount: 15000000, days: 30 },
    { amount: 25000000, days: 60 },
    { amount: 10000000, days: 90 }
  ];
  const checkRowsWrap = document.getElementById('checkRows');

  const calcRas = () => {
    let totalAmt = 0;
    let weighted = 0;
    checks.forEach(c => {
      const a = Number(c.amount) || 0;
      const d = Number(c.days) || 0;
      if (a > 0) {
        totalAmt += a;
        weighted += a * d;
      }
    });
    const avgDays = totalAmt > 0 ? Math.round(weighted / totalAmt) : 0;
    const rasDate = new Date(Date.now() + avgDays * 86400000);
    setText('rasTotal', fmtToman(totalAmt));
    setText('rasDays', `${toFa(avgDays)} روز از امروز`);
    setText('rasShamsi', totalAmt > 0 ? formatShamsi(rasDate) : '—');
  };

  const renderCheckRows = () => {
    if (!checkRowsWrap) return;
    checkRowsWrap.innerHTML = checks.map((c, idx) => `
      <div class="check-row">
        <input class="field-input chk-amt" data-idx="${idx}" type="text" inputmode="numeric" value="${c.amount}" placeholder="مبلغ (تومان)"/>
        <input class="field-input chk-days" data-idx="${idx}" type="text" inputmode="numeric" value="${c.days}" placeholder="تعداد روز تا سررسید"/>
        <button type="button" class="remove-btn" data-idx="${idx}" title="حذف">×</button>
      </div>
    `).join('');

    checkRowsWrap.querySelectorAll('.chk-amt').forEach(inp => {
      inp.addEventListener('input', () => {
        checks[Number(inp.dataset.idx)].amount = parseNum(inp.value);
        calcRas();
      });
    });
    checkRowsWrap.querySelectorAll('.chk-days').forEach(inp => {
      inp.addEventListener('input', () => {
        checks[Number(inp.dataset.idx)].days = parseNum(inp.value);
        calcRas();
      });
    });
    checkRowsWrap.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (checks.length <= 1) return;
        checks.splice(Number(btn.dataset.idx), 1);
        renderCheckRows();
      });
    });
    calcRas();
  };

  const addCheckBtn = document.getElementById('addCheckBtn');
  if (addCheckBtn) {
    addCheckBtn.addEventListener('click', () => {
      checks.push({ amount: 10000000, days: 45 });
      renderCheckRows();
    });
  }
  renderCheckRows();

  // 3. Number to Persian Words (Sayad Check)
  const calcWords = () => {
    const raw = parseNum(document.getElementById('sayadNum').value);
    const unit = document.getElementById('sayadUnit').value; // 'toman' or 'rial'
    const rialVal = unit === 'toman' ? raw * 10 : raw;
    const tomanVal = unit === 'toman' ? raw : Math.floor(raw / 10);

    const wordsRial = numberToPersianWords(rialVal) + ' ریال';
    const wordsToman = numberToPersianWords(tomanVal) + ' تومان';

    setText('sayadWordsRial', wordsRial);
    setText('sayadWordsToman', `معادل: ${wordsToman} (${toFa(rialVal.toLocaleString('en-US'))} ریال)`);
  };
  const sayadNum = document.getElementById('sayadNum');
  const sayadUnit = document.getElementById('sayadUnit');
  if (sayadNum) sayadNum.addEventListener('input', calcWords);
  if (sayadUnit) sayadUnit.addEventListener('change', calcWords);
  calcWords();

  const copyWordsBtn = document.getElementById('copyWordsBtn');
  if (copyWordsBtn) {
    copyWordsBtn.addEventListener('click', () => {
      const txt = document.getElementById('sayadWordsRial')?.textContent || '';
      if (navigator.clipboard && txt) {
        navigator.clipboard.writeText(txt).then(() => showToast('متن حروفی چک با موفقیت کپی شد'));
      }
    });
  }
}

// ==================== INIT ====================
async function boot() {
  // Mobile nav toggle
  const mobBtn = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobBtn && navLinks) {
    mobBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  // Tutorial search
  const tutSearch = document.getElementById('tutSearch');
  if (tutSearch) {
    tutSearch.addEventListener('input', () => {
      tutQuery = tutSearch.value;
      renderTutorials(SITE_DATA.tutorials || []);
    });
  }

  // Modal close handlers
  document.getElementById('closeVideoBtn')?.addEventListener('click', closeVideoModal);
  document.getElementById('videoModal')?.addEventListener('click', e => {
    if (e.target.id === 'videoModal') closeVideoModal();
  });
  document.getElementById('closeArticleBtn')?.addEventListener('click', () => {
    document.getElementById('articleModal')?.classList.remove('open');
  });
  document.getElementById('articleModal')?.addEventListener('click', e => {
    if (e.target.id === 'articleModal') e.target.classList.remove('open');
  });
  document.getElementById('closeLightboxBtn')?.addEventListener('click', () => {
    document.getElementById('lightboxModal')?.classList.remove('open');
  });
  document.getElementById('lightboxModal')?.addEventListener('click', e => {
    if (e.target.id === 'lightboxModal') e.target.classList.remove('open');
  });

  // Support quick copy
  document.getElementById('copySupportMsg')?.addEventListener('click', () => {
    const topic = document.getElementById('supTopic')?.value || 'پشتیبانی';
    const msg = document.getElementById('supMsg')?.value.trim() || '';
    const full = `سلام، درباره کارسا (${topic}):\n${msg || 'لطفاً راهنمایی بفرمایید.'}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(full).then(() => showToast('متن پیام کپی شد؛ در روبیکا ارسال کنید'));
    }
  });

  initShopkeeperTools();

  // Fetch fresh data.json from GitHub Pages (cache-busted so Admin App edits show immediately!)
  let loaded = FALLBACK_DATA;
  try {
    const res = await fetch(`data.json?v=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      loaded = await res.json();
    }
  } catch (_) {
    // Offline/file:// fallback already loaded
  }

  initTheme(loaded.site?.defaultTheme || 'dark');
  renderSite(loaded);
}

document.addEventListener('DOMContentLoaded', boot);

/**
 * data.js
 * All static bilingual (EN / BN) content for Mindful Soul.
 * Kept separate from app.js so content can be edited without touching logic.
 */

const HIJRI_MONTHS_EN = [
  "Muharram", "Safar", "Rabi' al-awwal", "Rabi' al-thani",
  "Jumada al-ula", "Jumada al-thani", "Rajab", "Sha'ban",
  "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah"
];

const HIJRI_MONTHS_BN = [
  "মুহররম", "সফর", "রবিউল আউয়াল", "রবিউস সানি",
  "জুমাদা আল আউয়াল", "জমাদিউস সানি", "রজব", "শাবান",
  "রমজান", "শাওয়াল", "জুল-ক্বাদাহ্", "জুল-হিজ্জাহ্"
];

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

const WEEKDAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WEEKDAYS_BN = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];

function toBnNumber(n) {
  return String(n).split("").map(ch => (/\d/.test(ch) ? BN_DIGITS[+ch] : ch)).join("");
}

/* ---------------------------------------------------------------
 * HOME SCREEN — 2nd paragraph message bank
 * Each entry: { id, en:{title,body}, bn:{title,body} }
 * Selection priority handled in hijri.js -> pickHomeMessage()
 * ------------------------------------------------------------- */
const HOME_MESSAGES = {
  common: {
    en: { title: "", body: "Let's ask myself, \u201CAm I ready to meet my Lord today?\u201D Let's take according preparations, dear brothers and sisters!" },
    bn: { title: "", body: "চলুন, আমরা নিজেদেরকে প্রশ্ন করি, \u201Cআমি কি আজ আমার রবের সাক্ষাতের জন্য প্রস্তুত?\u201D আসুন, প্রিয় ভাই ও বোনেরা, সেই অনুযায়ী আজ থেকেই আমাদের প্রস্তুতি গ্রহণ করি।" }
  },
  morning: {
    en: { title: "Every Morning", body: "☀️ Allah has blessed us with another day to remember Him. Begin your morning with gratitude, adhk\u0101r, and sincere intention, perhaps today will be the day that changes your Hereafter." },
    bn: { title: "প্রতিদিন সকালে", body: "☀️ আল্লাহ আমাদের আরেকটি নতুন দিন দান করেছেন, তাঁকে স্মরণ করার, তাঁর ইবাদত করার এবং তাঁর সন্তুষ্টি অর্জনের জন্য। কৃতজ্ঞতা, সকালবেলার যিকির-আযকার এবং আন্তরিক নিয়তের মাধ্যমে দিনটি শুরু করুন। কে জানে, হয়তো আজকের এই দিনটিই আপনার আখিরাতের সফলতার মোড় ঘুরিয়ে দিতে পারে।" }
  },
  evening: {
    en: { title: "Every Evening", body: "🌙 As the day comes to an end, seek Allah's forgiveness, forgive others, and sleep with a heart that hopes in His mercy. Every night is another chance to return to Him." },
    bn: { title: "প্রতিদিন সন্ধ্যায়", body: "🌙 দিনের সমাপ্তিতে আল্লাহর কাছে ক্ষমা প্রার্থনা করুন, মানুষকে ক্ষমা করে দিন এবং তাঁর অসীম রহমতের আশা নিয়ে ঘুমাতে যান। প্রতিটি রাতই আল্লাহর দিকে ফিরে আসার, নিজের ভুলগুলো শুধরে নেওয়ার এবং নতুন আশায় আগামীকালকে বরণ করার আরেকটি মূল্যবান সুযোগ।" }
  },
  friday: {
    en: { title: "Jumu'ah, S\u016brah al-Kahf & Adhk\u0101r", body: "🕌 Jumu'ah Mub\u0101rak! \u201CWhoever recites S\u016brah al-Kahf on Friday will have a light that shines for him until the next Friday.\u201D (al-\u1e24\u0101kim, authenticated by al-Alb\u0101n\u012b) May Allah illuminate your week with His guidance. Today is the best day upon which the sun has risen. Increase your \u1e63al\u0101h upon the Prophet \uFDFA, recite S\u016brah al-Kahf, and remember Allah often. May your Friday be full of barakah." },
    bn: { title: "জুমু'আ, সূরা আল-কাহফ ও আযকার", body: "🕌 জুমু'আ মুবারক! রাসূলুল্লাহ ﷺ বলেছেন, \u201Cযে ব্যক্তি জুমু'আর দিনে সূরা আল-কাহফ তিলাওয়াত করবে, তার জন্য এ জুমু'আ থেকে পরবর্তী জুমু'আ পর্যন্ত একটি নূর (আলো) থাকবে।\u201D আল্লাহ তাআলা তাঁর হিদায়াতের নূর দিয়ে আপনার পুরো সপ্তাহকে আলোকিত করুন। আজ সেই মহিমান্বিত দিন, যেদিন সূর্য সর্বোত্তম দিনের আলো নিয়ে উদিত হয়েছে। আজ বেশি বেশি দরূদ পাঠ করুন, সূরা আল-কাহফ তিলাওয়াত করুন এবং আল্লাহর যিকিরে হৃদয়কে সজীব রাখুন। আল্লাহ আপনার জুমু'আকে বরকতময় করুন।" }
  },
  fastTomorrowSunWed: {
    en: { title: "Reminder for Tomorrow's Fast", body: "🌙 Tomorrow is an opportunity to draw closer to Allah through a voluntary fast. Prepare your intention tonight, perhaps this simple act will be among the deeds most beloved to Allah. Our beloved Prophet \uFDFA loved to fast on Mondays and Thursdays. May Allah grant us the strength to follow his beautiful Sunnah tomorrow." },
    bn: { title: "আগামীকালের রোজার স্মরণিকা", body: "🌙 আগামীকাল একটি নফল রোজার মাধ্যমে আল্লাহর আরও নৈকট্য অর্জনের সুবর্ণ সুযোগ। আজ রাতেই নিয়ত করে নিন; হয়তো এই ছোট্ট আমলটিই আল্লাহর কাছে আপনার সবচেয়ে প্রিয় আমলগুলোর একটি হয়ে যাবে। আমাদের প্রিয় নবী ﷺ সোমবার ও বৃহস্পতিবার নফল রোজা রাখতে ভালোবাসতেন। আল্লাহ আমাদের সবাইকে আগামীকাল তাঁর এই সুন্দর সুন্নাহ অনুসরণ করার তাওফীক দান করুন।" }
  },
  fastingCheckInMonThu: {
    en: { title: "A Loving Check-in", body: "🤲 How is your blessed fast today? The Prophet \uFDFA said: \u201CDeeds are presented on Mondays and Thursdays, and I love that my deeds be presented while I am fasting.\u201D (J\u0101mi\u02BF al-Tirmidh\u012b 747) May Allah accept your fasting and all your righteous deeds. May Allah make today's fast a means of forgiveness, purification, and closeness to Him." },
    bn: { title: "ভালোবাসার স্মরণিকা", body: "🤲 আজকের বরকতময় রোজাটি কেমন চলছে? রাসূলুল্লাহ ﷺ বলেছেন, \u201Cসোমবার ও বৃহস্পতিবার মানুষের আমল আল্লাহর কাছে পেশ করা হয়। আর আমি ভালোবাসি, আমার আমল যেন রোজা অবস্থায় পেশ করা হয়।\u201D আল্লাহ আপনার রোজা ও সকল নেক আমল কবুল করুন। আল্লাহ আজকের রোজাকে আপনার গুনাহ মাফ, আত্মশুদ্ধি এবং তাঁর নৈকট্য লাভের মাধ্যম বানিয়ে দিন।" }
  },
  reminderOfFridayThu: {
    en: { title: "Reminder of Friday", body: "🌿 Tomorrow is Jumu'ah; the best day on which the sun has risen, as our Prophet \uFDFA said. Prepare tonight by renewing your intention for worship, du\u02BF\u0101\u02BE, and abundant \u1e63al\u0101h upon the Messenger of Allah \uFDFA. Ask Allah for forgiveness, make sincere du\u02BF\u0101\u02BE, and look forward to the blessed hour in which du\u02BF\u0101\u02BE is answered." },
    bn: { title: "জুমু'আর স্মরণিকা", body: "🌿 আগামীকাল জুমু'আ; সপ্তাহের শ্রেষ্ঠ দিন, যেদিন সূর্য উদিত হয়েছে। আজ রাত থেকেই ইবাদতের প্রস্তুতি নিন, বেশি বেশি দরূদ পড়ুন, দু'আ করুন এবং আল্লাহর সন্তুষ্টি অর্জনের দৃঢ় নিয়ত করুন। জুমু'আর প্রস্তুতি শুধু পোশাকে নয়, হৃদয়েও হোক।" }
  },
  whiteDays: {
    en: { title: "The White Days", body: "🌕 Tomorrow begins one of the White Days. The Prophet \uFDFA encouraged fasting these blessed days every month. \u201CFasting three days of every month is like fasting for a lifetime.\u201D (\u1e62a\u1e25\u012b\u1e25 al-Bukh\u0101r\u012b; \u1e62a\u1e25\u012b\u1e25 Muslim) May Allah make us among those who remain constant in small but beloved deeds." },
    bn: { title: "আইয়্যামুল বীয", body: "🌕 আগামীকাল আইয়্যামুল বীযের (চাঁদের আলোয় উজ্জ্বল দিনগুলোর) একটি। রাসূলুল্লাহ ﷺ প্রতি মাসে এই দিনগুলোতে রোজা রাখার উৎসাহ দিয়েছেন। \u201Cপ্রতি মাসে তিন দিন রোজা রাখা যেন সারা জীবন রোজা রাখার সমান।\u201D আল্লাহ আমাদের নিয়মিত নেক আমলকারীদের অন্তর্ভুক্ত করুন।" }
  },
  arafah: {
    en: { title: "The Day of \u02BFArafah", body: "🌿 Tomorrow is the Day of \u02BFArafah. The Prophet \uFDFA said: \u201CFasting the Day of \u02BFArafah expiates the sins of the previous year and the coming year.\u201D" },
    bn: { title: "ইয়াওমে আরাফাহ", body: "🌿 আগামীকাল ইয়াওমে আরাফাহ। রাসূলুল্লাহ ﷺ বলেছেন, \u201Cআরাফার দিনের রোজা গত এক বছর ও আগামী এক বছরের গুনাহের কাফফারা হয়ে যায়।\u201D আল্লাহ আমাদের এই মহান সুযোগ থেকে বঞ্চিত না করুন।" }
  },
  ashura: {
    en: { title: "The Day of \u02BF\u0100sh\u016br\u0101\u02BE", body: "🌙 Tomorrow is the Day of \u02BF\u0100sh\u016br\u0101\u02BE. The Prophet \uFDFA said: \u201CI hope from Allah that fasting the Day of \u02BF\u0100sh\u016br\u0101\u02BE will expiate the sins of the previous year.\u201D" },
    bn: { title: "আশুরার দিন", body: "🌙 আগামীকাল আশুরার দিন। রাসূলুল্লাহ ﷺ বলেছেন, \u201Cআমি আল্লাহর কাছে আশা করি, আশুরার দিনের রোজা পূর্ববর্তী এক বছরের গুনাহের কাফফারা হবে।\u201D আল্লাহ আমাদের এ মহান সুন্নাহ পালন করার তাওফীক দান করুন।" }
  },
  ramadanStart: {
    en: { title: "The Month of Mercy", body: "🌙 The month of mercy has arrived. \u201CWhoever fasts Rama\u1e0d\u0101n with faith and hoping for reward, his previous sins will be forgiven.\u201D" },
    bn: { title: "রহমতের মাস", body: "🌙 রহমত, মাগফিরাত ও নাজাতের মাস রমযান এসে গেছে। রাসূলুল্লাহ ﷺ বলেছেন, \u201Cযে ব্যক্তি ঈমানের সাথে এবং সওয়াবের আশায় রমযানের রোজা রাখবে, তার পূর্বের গুনাহসমূহ ক্ষমা করে দেওয়া হবে।\u201D আল্লাহ আমাদের রমযানকে সফলতার মাস বানিয়ে দিন।" }
  },
  shawwalSix: {
    en: { title: "Six Days of Shaww\u0101l", body: "🌿 Rama\u1e0d\u0101n may have ended, but the rewards continue. \u201CWhoever fasts Rama\u1e0d\u0101n and follows it with six days of Shaww\u0101l, it is as though he fasted the entire year.\u201D" },
    bn: { title: "শাওয়ালের ছয় রোজা", body: "🌿 রমযান শেষ হয়েছে, কিন্তু নেক আমলের ধারা থেমে যায়নি। রাসূলুল্লাহ ﷺ বলেছেন, \u201Cযে ব্যক্তি রমযানের রোজা রাখার পর শাওয়ালের ছয়টি রোজা রাখে, সে যেন পুরো বছর রোজা রাখল।\u201D আল্লাহ আমাদের এই মহান সুন্নাহ পালনের তাওফীক দিন।" }
  }
};

/* ---------------------------------------------------------------
 * DAILY RECITATION SCHEDULE
 * One entry per practical item. `id` is used for routing; the
 * lettered "Screen A..R" naming in the brief maps 1:1 to these
 * items (English screen + its Bengali twin merge into one item
 * that simply re-renders in the active UI language).
 * ------------------------------------------------------------- */
const RECITATION_SCHEDULE_GROUPS = [
  { id: "afterFard", timeKey: "afterFard" },
  { id: "morningEvening", timeKey: "morningEvening" },
  { id: "beforeSleep", timeKey: "beforeSleep", items: ["ayatKursiSleep", "kafirun", "ikhlasFalaqNas", "lastTwoBaqarah"] },
  { id: "everyNight", timeKey: "everyNight" },
  { id: "everyFriday", timeKey: "everyFriday" },
  { id: "fridayFajr", timeKey: "fridayFajr" }
];

const RECITATION_ITEMS = {
  afterFard: {
    en: { heading: "After Every Far\u1e0d Prayer", verse: "\u0100yat al-Kurs\u012b", references: [{ "narrator": "Abū Umāmah al-Bāhilī (may Allah be pleased with him)", "text": "Whoever recites Āyat al-Kursī after every prescribed prayer, nothing prevents him from entering Paradise except death.", "ref": "Al-Mu'jam al-Kabīr of al-Ṭabarānī; Al-Nasā'ī (ʿAmal al-Yawm wa al-Laylah). Authenticated by a number of scholars, including Al-Albānī." }] },
    bn: { heading: "প্রত্যেক ফরয সালাতের পর", verse: "আয়াতুল কুরসী", references: [{ "narrator": "আবূ উমামাহ আল-বাহিলী (রাঃ)", "text": "যে ব্যক্তি প্রত্যেক ফরয সালাতের পর আয়াতুল কুরসী পাঠ করবে, তার জান্নাতে প্রবেশে মৃত্যু ছাড়া আর কোনো বাধা থাকবে না।", "ref": "আল-মু'জামুল কাবীর (ত্বাবারানী); ইমাম নাসাঈ, 'আমালুল ইয়াওমি ওয়াল লাইলাহ (সহীহ বলে প্রমাণিত)।" }] }
  },
  morningEvening: {
    en: { heading: "Morning & Evening", verse: "Al-Ikhl\u0101\u1e63 \u00D73, Al-Falaq \u00D73, Al-N\u0101s \u00D73", references: [{ "narrator": "ʿAbdullāh ibn Khubayb (may Allah be pleased with him)", "text": "Recite 'Qul huwa Allahu Ahad,' 'Qul a'udhu bi Rabbil-Falaq,' and 'Qul a'udhu bi Rabbin-Nas' three times every morning and every evening; they will suffice you against everything.", "ref": "Sunan al-Tirmidhī, 3575 (Ṣaḥīḥ)" }] },
    bn: { heading: "প্রতিদিন সকালে - সন্ধ্যায়", verse: "সূরা আল-ইখলাস ×৩, সূরা আল-ফালাক ×৩, সূরা আন-নাস ×৩", references: [{ "narrator": "আব্দুল্লাহ ইবনে খুবাইব (রাঃ)", "text": "প্রতিদিন সকাল ও সন্ধ্যায় 'কুল হুয়াল্লাহু আহাদ', 'কুল আ'উযু বিরাব্বিল ফালাক' এবং 'কুল আ'উযু বিরাব্বিন নাস' তিনবার করে পাঠ করো; এগুলো তোমাকে সব ধরনের অনিষ্ট থেকে যথেষ্ট হবে।", "ref": "সুনান আত-তিরমিযী, ৩৫৭৫ (সহীহ)" }] }
  },
  ayatKursiSleep: {
    en: { heading: "Before Sleep", verse: "\u0100yat al-Kurs\u012b", references: [{ "lead": "Narrated by Abū Hurayrah (may Allah be pleased with him) that the Messenger of Allah ﷺ appointed him to guard the zakāt of Ramaḍān, and said about the devil who had taught him Āyat al-Kursī:", "text": "He has told you the truth, although he is a liar. When you go to your bed, recite Āyat al-Kursī; Allah will appoint a guardian over you, and no devil will come near you until morning.", "ref": "Ṣaḥīḥ al-Bukhārī, 2311" }] },
    bn: { heading: "ঘুমানোর পূর্বে", verse: "আয়াতুল কুরসী", references: [{ "lead": "আবূ হুরাইরা (রাঃ) বর্ণনা করেন যে, রাসূলুল্লাহ ﷺ তাঁকে রমযানের যাকাত পাহারা দেওয়ার দায়িত্ব দিয়েছিলেন এবং তাঁকে আয়াতুল কুরসী শেখানো শয়তান সম্পর্কে বললেন:", "text": "সে তোমাকে সত্য বলেছে, যদিও সে মিথ্যাবাদী। যখন তুমি শয্যায় যাবে, তখন আয়াতুল কুরসী পাঠ করবে; এতে আল্লাহ তোমার জন্য একজন রক্ষক নিযুক্ত করবেন এবং সকাল পর্যন্ত কোনো শয়তান তোমার নিকটবর্তী হতে পারবে না।", "ref": "সহীহ আল-বুখারী, ২৩১১" }] }
  },
  kafirun: {
    en: { heading: "Before Sleep", verse: "S\u016brah Al-K\u0101fir\u016bn", references: [{ "narrator": "Farwah ibn Nawfal (may Allah be pleased with him)", "text": "Recite 'Qul yā ayyuhal-kāfirūn' before sleeping, for it is a declaration of freedom from shirk.", "ref": "Sunan Abū Dāwūd, 5055; Sunan al-Tirmidhī" }] },
    bn: { heading: "ঘুমানোর পূর্বে", verse: "সূরা আল-কাফিরূন", references: [{ "narrator": "ফারওয়া ইবনে নাওফাল (রাঃ)", "text": "ঘুমানোর আগে 'কুল ইয়া আইয়ুহাল কাফিরূন' পাঠ করো; কেননা এটি শির্ক থেকে মুক্তির ঘোষণা।", "ref": "সুনান আবূ দাউদ, ৫০৫৫; সুনান আত-তিরমিযী" }] }
  },
  ikhlasFalaqNas: {
    en: { heading: "Before Sleep", verse: "Al-Ikhl\u0101\u1e63, Al-Falaq & Al-N\u0101s", references: [{ "lead": "Narrated by ʿĀ'ishah (may Allah be pleased with her) that the Messenger of Allah ﷺ, whenever he went to bed, would recite Sūrah al-Ikhlāṣ, al-Falaq and al-Nās, blow into his palms, and wipe over his body; he repeated this three times.", "ref": "Ṣaḥīḥ al-Bukhārī, 5017; Ṣaḥīḥ Muslim" }] },
    bn: { heading: "ঘুমানোর পূর্বে", verse: "সূরা আল-ইখলাস, আল-ফালাক, আন-নাস", references: [{ "lead": "আয়েশা (রাঃ) বর্ণনা করেন যে, রাসূলুল্লাহ ﷺ যখন শয্যায় যেতেন, তখন সূরা আল-ইখলাস, আল-ফালাক ও আন-নাস তিলাওয়াত করে দুই হাতের তালুতে ফুঁ দিতেন এবং তা দিয়ে শরীর মুছে নিতেন; তিনি এভাবে তিনবার করতেন।", "ref": "সহীহ আল-বুখারী, ৫০১৭; সহীহ মুসলিম" }] }
  },
  lastTwoBaqarah: {
    en: { heading: "Before Sleep", verse: "Last Two Verses of S\u016brah Al-Baqarah", references: [{ "narrator": "Abū Masʿūd al-Anṣārī (may Allah be pleased with him)", "text": "Whoever recites the last two verses of Sūrah Al-Baqarah during the night, they will suffice him.", "ref": "Ṣaḥīḥ al-Bukhārī, 5009; Ṣaḥīḥ Muslim, 808" }] },
    bn: { heading: "ঘুমানোর পূর্বে", verse: "সূরা আল-বাকারার শেষ দুই আয়াত", references: [{ "narrator": "আবূ মাসউদ আল-আনসারী (রাঃ)", "text": "যে ব্যক্তি রাতে সূরা আল-বাকারার শেষ দুই আয়াত তিলাওয়াত করবে, তা তার জন্য যথেষ্ট হবে।", "ref": "সহীহ আল-বুখারী, ৫০০৯; সহীহ মুসলিম, ৮০৮" }] }
  },
  everyNight: {
    en: { heading: "Every Night", verse: "S\u016brah Al-Mulk", references: [{ "narrator": "Abū Hurayrah (may Allah be pleased with him)", "text": "There is a sūrah in the Qur'an consisting of thirty verses which interceded for a man until he was forgiven. It is: 'Tabāraka alladhī biyadihi al-mulk.'", "ref": "Sunan al-Tirmidhī 2891 (Ḥasan)" }, { "lead": "Narrated by Jābir ibn ʿAbdullāh (may Allah be pleased with him) that the Messenger of Allah ﷺ would not sleep until he had recited Sūrah al-Sajdah ('Alif-Lām-Mīm Tanzīl') and Sūrah al-Mulk ('Tabārakalladhī biyadihi al-mulk').", "ref": "Sunan al-Tirmidhī 2892" }] },
    bn: { heading: "প্রতি রাতে", verse: "সূরা আল-মুলক", references: [{ "narrator": "আবূ হুরাইরা (রাঃ)", "text": "কুরআনে ত্রিশ আয়াতবিশিষ্ট একটি সূরা রয়েছে, যা একজন ব্যক্তির জন্য সুপারিশ করতে থাকে, অবশেষে তাকে ক্ষমা করে দেওয়া হয়। সেটি হলো 'তাবারাকাল্লাযী বিইয়াদিহিল মুলক' (সূরা আল-মুলক)।", "ref": "সুনান আত-তিরমিযী ২৮৯১ (হাসান)" }, { "lead": "জাবির ইবনে আব্দুল্লাহ (রাঃ) বর্ণনা করেন যে, রাসূলুল্লাহ ﷺ সূরা আস-সাজদাহ ও সূরা আল-মুলক তিলাওয়াত না করে ঘুমাতেন না।", "ref": "সুনান আত-তিরমিযী ২৮৯২" }] }
  },
  everyFriday: {
    en: { heading: "Every Friday", verse: "S\u016brah Al-Kahf", references: [{ "narrator": "Abū Saʿīd al-Khudrī (may Allah be pleased with him)", "text": "Whoever recites Sūrah Al-Kahf on Friday will have a light that will shine for him between the two Fridays.", "ref": "Al-Mustadrak of al-Ḥākim, 3392; authenticated by al-Ḥākim and al-Dhahabī." }] },
    bn: { heading: "প্রতি জুমু'আর দিনে", verse: "সূরা আল-কাহফ", references: [{ "narrator": "আবূ সাঈদ আল-খুদরী (রাঃ)", "text": "যে ব্যক্তি জুমু'আর দিনে সূরা আল-কাহফ তিলাওয়াত করবে, তার জন্য এ জুমু'আ থেকে পরবর্তী জুমু'আ পর্যন্ত একটি নূর দান করা হবে।", "ref": "আল-মুস্তাদরাক, ইমাম হাকিম, ৩৩৯২ (ইমাম হাকিম ও ইমাম যাহাবী কর্তৃক সহীহ)" }] }
  },
  fridayFajr: {
    en: { heading: "Friday Fajr", verse: "S\u016brah Al-Sajdah & S\u016brah Al-Ins\u0101n", references: [{ "lead": "Narrated by Abū Hurayrah (may Allah be pleased with him) that the Messenger of Allah ﷺ used to recite Sūrah al-Sajdah and Sūrah al-Insān in the Fajr prayer on Fridays.", "ref": "Ṣaḥīḥ al-Bukhārī, 891; Ṣaḥīḥ Muslim, 879" }] },
    bn: { heading: "জুমু'আর ফজরের সালাতে", verse: "সূরা আস-সাজদাহ ও সূরা আল-ইনসান", references: [{ "lead": "আবূ হুরাইরা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ জুমু'আর দিনের ফজরের সালাতে নিয়মিত সূরা আস-সাজদাহ এবং সূরা আল-ইনসান তিলাওয়াত করতেন।", "ref": "সহীহ আল-বুখারী, ৮৯১; সহীহ মুসলিম, ৮৭৯" }] }
  }
};

/* ---------------------------------------------------------------
 * DHIKR — organised into segments on the Dhikr Tool main screen.
 * The same dhikr may appear in two segments (e.g. Tahlil and
 * Astaghfirullah are both Morning and After-Fard azkar); it still
 * has a single id, a single counter and a single detail screen.
 * `references` (per language) hold the hadith blocks shown on the
 * individual dhikr screen, formatted as:
 *   "Narrated by <companion> that the Messenger of Allah ﷺ said: ..."
 *   "Reference: <source>"
 * A second reference is only listed when its reward differs from
 * the first — narrations repeating the same reward are not repeated.
 * ------------------------------------------------------------- */
const DHIKR_SEGMENTS = [
  { id: "morning", en: "Morning Azkars", bn: "সকালের আযকার",
    ids: ["ayatulKursi", "surahFatiha", "surahIkhlas", "surahFalaq", "surahNas",
      "subhanallahiWaBihamdih", "tahlil", "astaghfirullah"],
    labels: {
      en: { surahIkhlas: "Surah Ikhlas ×3", surahFalaq: "Surah Falaq ×3", surahNas: "Surah Nas ×3" },
      bn: { surahIkhlas: "সূরা ইখলাস ×৩", surahFalaq: "সূরা ফালাক ×৩", surahNas: "সূরা নাস ×৩" }
    } },
  { id: "afterFard", en: "After Every Fard Prayer", bn: "প্রত্যেক ফরয সালাতের পর",
    ids: ["ayatulKursi", "surahFatiha", "surahIkhlas", "subhanallah", "alhamdulillah", "allahuAkbar",
      "yaHayyuYaQayyum", "salawat", "lahawla", "laIlahaIllaAnta", "tahlil", "hasbunallah", "astaghfirullah"] },
  { id: "evening", en: "Evening Azkars", bn: "সন্ধ্যার আযকার",
    ids: ["ayatulKursi", "surahFatiha", "surahIkhlas", "subhanallah", "alhamdulillah", "allahuAkbar"] },
  { id: "other", en: "Other Azkars", bn: "অন্যান্য আযকার",
    ids: ["laIlahaIllallah"] }
];

const DHIKR_DEFAULT_IDS = [...new Set(DHIKR_SEGMENTS.flatMap(s => s.ids))];

const DHIKR_LIBRARY = {
  subhanallah: {
    en: { name: "Subhānallāh", arabic: "سُبْحَانَ اللَّهِ",
      references: [
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "The most beloved words to Allah are four: 'Subḥānallāh, Alḥamdulillāh, Lā ilāha illallāh and Allāhu Akbar.' There is no harm in whichever of them you begin with.",
          ref: "Ṣaḥīḥ Muslim 2137" },
        { narrator: "ʿAlī ibn Abī Ṭālib (may Allah be pleased with him)",
          text: "Fāṭimah (may Allah be pleased with her) came to the Messenger of Allah ﷺ complaining of the hardship of her work and asking for a servant. He ﷺ said: 'Shall I not guide you to something better than that? When you go to your bed, glorify Allah thirty-three times, praise Him thirty-three times, and magnify Him thirty-four times — that is better for you than a servant.'",
          ref: "Ṣaḥīḥ al-Bukhārī 3113; Ṣaḥīḥ Muslim 2727" }
      ] },
    bn: { name: "সুবহানাল্লাহ",
      references: [
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "আল্লাহর নিকট সর্বাধিক প্রিয় বাক্য চারটি: 'সুবহানাল্লাহ, আলহামদুলিল্লাহ, লা ইলাহা ইল্লাল্লাহ এবং আল্লাহু আকবার।' এদের যেকোনোটি দিয়ে শুরু করলে তাতে কোনো অসুবিধা নেই।",
          ref: "সহীহ মুসলিম ২১৩৭" },
        { narrator: "আলী ইবনে আবী তালিব (রাঃ)",
          text: "ফাতিমা (রাঃ) তাঁর কাজের কষ্টের অভিযোগ নিয়ে এবং একজন সেবক চেয়ে রাসূলুল্লাহ ﷺ-এর নিকট এলেন। তিনি ﷺ বললেন: 'আমি কি তোমাকে এর চেয়েও উত্তম কিছুর সন্ধান দেব না? যখন শয্যায় যাবে, তেত্রিশবার আল্লাহর মহিমা বর্ণনা করো, তেত্রিশবার তাঁর প্রশংসা করো এবং চৌত্রিশবার তাঁর বড়ত্ব ঘোষণা করো — তা তোমার জন্য একজন সেবকের চেয়েও উত্তম।'",
          ref: "সহীহ আল-বুখারী ৩১১৩; সহীহ মুসলিম ২৭২৭" }
      ] }
  },
  alhamdulillah: {
    en: { name: "Alḥamdulillāh", arabic: "الْحَمْدُ لِلَّهِ",
      references: [
        { narrator: "Abū Mālik al-Ashʿarī (may Allah be pleased with him)",
          text: "Purification is half of faith, and 'Alḥamdulillāh' fills the Scale.",
          ref: "Ṣaḥīḥ Muslim 223" },
        { narrator: "ʿAlī ibn Abī Ṭālib (may Allah be pleased with him)",
          text: "Fāṭimah (may Allah be pleased with her) came to the Messenger of Allah ﷺ complaining of the hardship of her work and asking for a servant. He ﷺ said: 'Shall I not guide you to something better than that? When you go to your bed, glorify Allah thirty-three times, praise Him thirty-three times, and magnify Him thirty-four times — that is better for you than a servant.'",
          ref: "Ṣaḥīḥ al-Bukhārī 3113; Ṣaḥīḥ Muslim 2727" }
      ] },
    bn: { name: "আলহামদুলিল্লাহ",
      references: [
        { narrator: "আবূ মালিক আল-আশ'আরী (রাঃ)",
          text: "পবিত্রতা ঈমানের অর্ধেক, আর 'আলহামদুলিল্লাহ' (সমস্ত প্রশংসা আল্লাহর) মীযানকে পূর্ণ করে দেয়।",
          ref: "সহীহ মুসলিম ২২৩" },
        { narrator: "আলী ইবনে আবী তালিব (রাঃ)",
          text: "ফাতিমা (রাঃ) তাঁর কাজের কষ্টের অভিযোগ নিয়ে এবং একজন সেবক চেয়ে রাসূলুল্লাহ ﷺ-এর নিকট এলেন। তিনি ﷺ বললেন: 'আমি কি তোমাকে এর চেয়েও উত্তম কিছুর সন্ধান দেব না? যখন শয্যায় যাবে, তেত্রিশবার আল্লাহর মহিমা বর্ণনা করো, তেত্রিশবার তাঁর প্রশংসা করো এবং চৌত্রিশবার তাঁর বড়ত্ব ঘোষণা করো — তা তোমার জন্য একজন সেবকের চেয়েও উত্তম।'",
          ref: "সহীহ আল-বুখারী ৩১১৩; সহীহ মুসলিম ২৭২৭" }
      ] }
  },
  allahuAkbar: {
    en: { name: "Allāhu Akbar", arabic: "اللَّهُ أَكْبَرُ",
      references: [
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "Say 'Subḥānallāh' thirty-three times, 'Alḥamdulillāh' thirty-three times, and 'Allāhu Akbar' thirty-three times after every obligatory prayer. Whoever does so will attain a reward that those with wealth cannot surpass except by doing the same.",
          ref: "Ṣaḥīḥ al-Bukhārī 843; Ṣaḥīḥ Muslim 595" },
        { narrator: "ʿAlī ibn Abī Ṭālib (may Allah be pleased with him)",
          text: "Fāṭimah (may Allah be pleased with her) came to the Messenger of Allah ﷺ complaining of the hardship of her work and asking for a servant. He ﷺ said: 'Shall I not guide you to something better than that? When you go to your bed, glorify Allah thirty-three times, praise Him thirty-three times, and magnify Him thirty-four times — that is better for you than a servant.'",
          ref: "Ṣaḥīḥ al-Bukhārī 3113; Ṣaḥīḥ Muslim 2727" }
      ] },
    bn: { name: "আল্লাহু আকবার",
      references: [
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "প্রত্যেক ফরয সালাতের পর তেত্রিশবার 'সুবহানাল্লাহ', তেত্রিশবার 'আলহামদুলিল্লাহ' এবং তেত্রিশবার 'আল্লাহু আকবার' বলো। যে তা করবে, সে এমন সওয়াব লাভ করবে যা ধনীদের দান-সদকার সওয়াবের সমতুল্য।",
          ref: "সহীহ আল-বুখারী ৮৪৩; সহীহ মুসলিম ৫৯৫" },
        { narrator: "আলী ইবনে আবী তালিব (রাঃ)",
          text: "ফাতিমা (রাঃ) তাঁর কাজের কষ্টের অভিযোগ নিয়ে এবং একজন সেবক চেয়ে রাসূলুল্লাহ ﷺ-এর নিকট এলেন। তিনি ﷺ বললেন: 'আমি কি তোমাকে এর চেয়েও উত্তম কিছুর সন্ধান দেব না? যখন শয্যায় যাবে, তেত্রিশবার আল্লাহর মহিমা বর্ণনা করো, তেত্রিশবার তাঁর প্রশংসা করো এবং চৌত্রিশবার তাঁর বড়ত্ব ঘোষণা করো — তা তোমার জন্য একজন সেবকের চেয়েও উত্তম।'",
          ref: "সহীহ আল-বুখারী ৩১১৩; সহীহ মুসলিম ২৭২৭" }
      ] }
  },
  astaghfirullah: {
    en: { name: "Astaghfirullāh", arabic: "أَسْتَغْفِرُ اللَّهَ",
      references: [
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "Indeed, a covering comes upon my heart, so I seek Allah's forgiveness one hundred times every day.",
          ref: "Ṣaḥīḥ Muslim 2702" }
      ] },
    bn: { name: "আস্তাগফিরুল্লাহ",
      references: [
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "নিশ্চয়ই কখনও কখনও আমার অন্তরে এক ধরনের আবরণ এসে যায়; তাই আমি প্রতিদিন একশতবার আল্লাহর নিকট ক্ষমা প্রার্থনা করি।",
          ref: "সহীহ মুসলিম ২৭০২" }
      ] }
  },
  laIlahaIllallah: {
    en: { name: "Lā ilāha illallāh", arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
      references: [
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "Whoever says 'Lā ilāha illallāhu waḥdahu lā sharīka lahu, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shay'in qadīr' one hundred times in a day will receive the reward of freeing ten slaves, one hundred good deeds will be written for him, one hundred sins will be erased, and he will be protected from Satan until evening.",
          ref: "Ṣaḥīḥ al-Bukhārī 6403; Ṣaḥīḥ Muslim 2691" }
      ] },
    bn: { name: "লা ইলাহা ইল্লাল্লাহ",
      references: [
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "যে ব্যক্তি দিনে একশতবার 'লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শরিকী লাহু, লাহুল মুলকু ওয়াল হামদু, ওয়া হুওয়া আলা কুল্লি শাইয়িন কাদীর' পাঠ করবে, সে দশজন দাস মুক্ত করার সমপরিমাণ সওয়াব পাবে, তার জন্য একশত নেকি লেখা হবে, একশত গুনাহ মিটিয়ে দেওয়া হবে এবং সন্ধ্যা পর্যন্ত সে শয়তান থেকে সুরক্ষিত থাকবে।",
          ref: "সহীহ আল-বুখারী ৬৪০৩; সহীহ মুসলিম ২৬৯১" }
      ] }
  },
  salawat: {
    en: { name: "Ṣalawāt upon the Prophet ﷺ", arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ",
      references: [
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "Whoever sends one blessing upon me, Allah will send ten blessings upon him.",
          ref: "Ṣaḥīḥ Muslim 408" }
      ] },
    bn: { name: "দরূদ শরীফ",
      references: [
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "যে ব্যক্তি আমার ওপর একবার দরূদ পাঠ করবে, আল্লাহ তার ওপর দশটি রহমত নাযিল করবেন।",
          ref: "সহীহ মুসলিম ৪০৮" }
      ] }
  },
  subhanallahiWaBihamdih: {
    en: { name: "Subḥānallāhi wa biḥamdih", arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
      references: [
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "Whoever says 'Subḥānallāhi wa biḥamdih' one hundred times in a day, his sins will be forgiven even if they are like the foam of the sea.",
          ref: "Ṣaḥīḥ al-Bukhārī 6405; Ṣaḥīḥ Muslim 2691" },
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "Whoever says Subḥānallāhi wa biḥamdih one hundred times in the morning and one hundred times in the evening, nobody will come on the Day of Resurrection with anything better than what he has brought, except someone who has said the same or more.",
          arabic: "مَنْ قَالَ حِينَ يُصْبِحُ وَحِينَ يُمْسِي: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ مِائَةَ مَرَّةٍ، لَمْ يَأْتِ أَحَدٌ يَوْمَ الْقِيَامَةِ بِأَفْضَلَ مِمَّا جَاءَ بِهِ، إِلَّا أَحَدٌ قَالَ مِثْلَ مَا قَالَ أَوْ زَادَ عَلَيْهِ.",
          ref: "Ṣaḥīḥ Muslim 2692" },
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "Two words are light on the tongue, heavy on the Scale, and beloved to the Most Merciful: 'Subḥānallāhi wa biḥamdih, Subḥānallāhil-ʿAẓīm.'",
          ref: "Ṣaḥīḥ al-Bukhārī 6406; Ṣaḥīḥ Muslim 2694" },
        { narrator: "Juwayriyyah bint al-Ḥārith (may Allah be pleased with her)",
          text: "I have said four phrases three times after leaving you. If they were weighed against everything you have recited since this morning, they would outweigh it: 'Subḥānallāhi wa biḥamdih, ʿadada khalqih, wa riḍā nafsih, wa zinata ʿarshih, wa midāda kalimātih' (Glory and praise be to Allah, as numerous as His creation, as much as pleases Him, as weighty as His Throne, and as extensive as the ink of His words).",
          arabic: "لَقَدْ قُلْتُ بَعْدَكِ أَرْبَعَ كَلِمَاتٍ ثَلَاثَ مَرَّاتٍ، لَوْ وُزِنَتْ بِمَا قُلْتِ مُنْذُ الْيَوْمِ لَوَزَنَتْهُنَّ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.",
          ref: "Ṣaḥīḥ Muslim 2726" }
      ] },
    bn: { name: "সুবহানাল্লাহি ওয়া বিহামদিহি",
      references: [
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "যে ব্যক্তি দিনে একশতবার 'সুবহানাল্লাহি ওয়া বিহামদিহি' পাঠ করবে, তার গুনাহসমূহ ক্ষমা করে দেওয়া হবে, যদিও তা সমুদ্রের ফেনার ন্যায় অসংখ্য হয়।",
          ref: "সহীহ আল-বুখারী ৬৪০৫; সহীহ মুসলিম ২৬৯১" },
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "যে ব্যক্তি সকালে একশতবার এবং সন্ধ্যায় একশতবার 'সুবহানাল্লাহি ওয়া বিহামদিহি' বলবে, কিয়ামতের দিন কেউ এর চেয়ে উত্তম কিছু নিয়ে আসতে পারবে না — কেবল সেই ব্যক্তি ছাড়া, যে ঠিক এরূপ বলেছে অথবা তার চেয়ে বেশি বলেছে।",
          arabic: "مَنْ قَالَ حِينَ يُصْبِحُ وَحِينَ يُمْسِي: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ مِائَةَ مَرَّةٍ، لَمْ يَأْتِ أَحَدٌ يَوْمَ الْقِيَامَةِ بِأَفْضَلَ مِمَّا جَاءَ بِهِ، إِلَّا أَحَدٌ قَالَ مِثْلَ مَا قَالَ أَوْ زَادَ عَلَيْهِ.",
          ref: "সহীহ মুসলিম ২৬৯২" },
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "দুটি বাক্য জিহ্বায় হালকা, মীযানে ভারী এবং পরম দয়ালুর নিকট প্রিয়: 'সুবহানাল্লাহি ওয়া বিহামদিহি, সুবহানাল্লাহিল আযীম।'",
          ref: "সহীহ আল-বুখারী ৬৪০৬; সহীহ মুসলিম ২৬৯৪" },
        { narrator: "জুওয়াইরিয়্যা বিনতে আল-হারিস (রাঃ)",
          text: "তোমাকে রেখে যাওয়ার পর আমি চারটি বাক্য তিনবার বলেছি; আজ সকাল থেকে তুমি যা পড়েছ তার সবকিছুর বিপরীতে ওজন করলে এগুলোই তা অতিক্রম করবে: 'সুবহানাল্লাহি ওয়া বিহামদিহি, আদাদা খালকিহি, ওয়া রিদা নাফসিহি, ওয়া যিনাতা আরশিহি, ওয়া মিদাদা কালিমাতিহি' (আল্লাহর মহিমা ও প্রশংসা, তাঁর সৃষ্টির সংখ্যার সমান, তাঁর সন্তুষ্টি পরিমাণ, তাঁর আরশের ওজন পরিমাণ এবং তাঁর কালামের কালি পরিমাণ)।",
          arabic: "لَقَدْ قُلْتُ بَعْدَكِ أَرْبَعَ كَلِمَاتٍ ثَلَاثَ مَرَّاتٍ، لَوْ وُزِنَتْ بِمَا قُلْتِ مُنْذُ الْيَوْمِ لَوَزَنَتْهُنَّ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.",
          ref: "সহীহ মুসলিম ২৭২৬" }
      ] }
  },
  lahawla: {
    en: { name: "Lā ḥawla wa lā quwwata illā billāh", arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
      references: [
        { narrator: "Abū Mūsā al-Ashʿarī (may Allah be pleased with him)",
          text: "'Lā ḥawla wa lā quwwata illā billāh' is a treasure from the treasures of Paradise.",
          ref: "Ṣaḥīḥ al-Bukhārī 4205; Ṣaḥīḥ Muslim 2704" }
      ] },
    bn: { name: "লা হাওলা ওয়ালা কুওয়াতা",
      references: [
        { narrator: "আবূ মূসা আল-আশ'আরী (রাঃ)",
          text: "'লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ' জান্নাতের ভাণ্ডারসমূহের একটি অমূল্য ভাণ্ডার।",
          ref: "সহীহ আল-বুখারী ৪২০৫; সহীহ মুসলিম ২৭০৪" }
      ] }
  },
  yaHayyuYaQayyum: {
    en: { name: "Yā Ḥayyu Yā Qayyūm", arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
      references: [
        { narrator: "Anas ibn Mālik (may Allah be pleased with him)",
          text: "The supplication that the Messenger of Allah ﷺ made most frequently was: 'Yā Ḥayyu yā Qayyūm, bi-raḥmatika astaghīth' (O Ever-Living, O Self-Sustaining, by Your mercy I seek help).",
          ref: "Sunan al-Tirmidhī 3524 (Ḥasan)" },
        { narrator: "Asmā' bint Abī Bakr (may Allah be pleased with her)",
          text: "When a calamity befell her, the Messenger of Allah ﷺ taught her to say: 'Yā Ḥayyu yā Qayyūm, bi-raḥmatika astaghīth.'",
          ref: "Musnad Aḥmad 3486" }
      ] },
    bn: { name: "ইয়া হাইয়ু ইয়া কাইয়ূম",
      references: [
        { narrator: "আনাস ইবনে মালিক (রাঃ)",
          text: "রাসূলুল্লাহ ﷺ সর্বাধিক যে দোয়া পড়তেন তা হলো: 'ইয়া হাইয়ু ইয়া কাইয়ূম, বিরাহমাতিকা আস্তাগীছ' (হে চিরঞ্জীব, হে সর্বকিছুর ধারক, আপনার রহমতের উসিলায় আমি সাহায্য চাই)।",
          ref: "সুনান আত-তিরমিযী ৩৫২৪ (হাসান)" },
        { narrator: "আসমা বিনতে আবূ বকর (রাঃ)",
          text: "তাঁর কোনো বিপদ এলে রাসূলুল্লাহ ﷺ তাঁকে এই বাক্যটি বলতে শিখিয়ে দিতেন: 'ইয়া হাইয়ু ইয়া কাইয়ূম, বিরাহমাতিকা আস্তাগীছ।'",
          ref: "মুসনাদ আহমদ ৩৪৮৬" }
      ] }
  },
  laIlahaIllaAnta: {
    en: { name: "Lā ilāha illā anta subḥānaka", arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ، إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
      references: [
        { narrator: "Saʿd ibn Abī Waqqāṣ (may Allah be pleased with him)",
          text: "No Muslim supplicates with these words — the supplication of Dhū al-Nūn: 'Lā ilāha illā anta subḥānaka, innī kuntu min al-ẓālimīna' (There is no deity except You, glory be to You; indeed I was among the wrongdoers) — for anything, except that Allah grants it to him.",
          ref: "Sunan al-Tirmidhī 3505 (Ḥasan); Ṣaḥīḥ al-Ḥākim" }
      ] },
    bn: { name: "লা ইলাহা ইল্লা আন্তা সুবহানাকা",
      references: [
        { narrator: "সা'দ ইবনে আবী ওয়াক্কাস (রাঃ)",
          text: "কোনো মুসলিম এই শব্দগুলো দিয়ে — যুন-নূনের (ইউনুস আঃ) দোয়া: 'লা ইলাহা ইল্লা আন্তা সুবহানাকা, ইন্নি কুনতু মিনাজ-জালিমীন' (তুমি ছাড়া কোনো উপাস্য নেই, তুমি পবিত্র, নিশ্চয়ই আমি জালিমদের অন্তর্ভুক্ত) — কোনো কিছু প্রার্থনা করলে আল্লাহ তা তাকে মঞ্জুর করবেনই।",
          ref: "সুনান আত-তিরমিযী ৩৫০৫ (হাসান); সহীহ আল-হাকিম" }
      ] }
  },
  tahlil: {
    en: { name: "Tahlīl (Lā ilāha illallāhu waḥdahu)", arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
      references: [
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "Whoever says 'Lā ilāha illallāhu waḥdahu lā sharīka lahu, lahul-mulku wa lahul-ḥamdu wa huwa ʿalā kulli shay'in qadīr' one hundred times in a day will have the reward of freeing ten slaves, one hundred good deeds recorded for him, one hundred sins erased, and he will be protected from Satan until evening.",
          ref: "Ṣaḥīḥ al-Bukhārī 6403; Ṣaḥīḥ Muslim 2691" }
      ] },
    bn: { name: "তাহলীল (লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু)",
      references: [
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "যে ব্যক্তি দিনে একশতবার 'লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শরিকী লাহু, লাহুল মুলকু ওয়াল হামদু, ওয়া হুওয়া আলা কুল্লি শাইয়িন কাদীর' পাঠ করবে, সে দশজন দাস মুক্ত করার সমপরিমাণ সওয়াব পাবে, তার জন্য একশত নেকি লেখা হবে, একশত গুনাহ মিটিয়ে দেওয়া হবে এবং সন্ধ্যা পর্যন্ত সে শয়তান থেকে সুরক্ষিত থাকবে।",
          ref: "সহীহ আল-বুখারী ৬৪০৩; সহীহ মুসলিম ২৬৯১" }
      ] }
  },
  ayatulKursi: {
    en: { name: "Āyat al-Kursī", arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
      references: [
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "When you go to your bed, recite Āyat al-Kursī; then Allah will appoint a guardian over you, and no devil will come near you until morning.",
          ref: "Ṣaḥīḥ al-Bukhārī 2311" },
        { narrator: "Abū Umāmah al-Bāhilī (may Allah be pleased with him)",
          text: "Whoever recites Āyat al-Kursī after every obligatory prayer, nothing prevents him from entering Paradise except death.",
          ref: "al-Nasā'ī, ʿAmal al-Yawm wa al-Laylah; authenticated by al-Albānī (Ṣaḥīḥ al-Jāmiʿ 6464)" }
      ] },
    bn: { name: "আয়াতুল কুরসী",
      references: [
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "যখন শয্যায় যাবে, তখন আয়াতুল কুরসী পাঠ করবে; এতে আল্লাহ তোমার জন্য একজন রক্ষক নিযুক্ত করবেন এবং সকাল পর্যন্ত কোনো শয়তান তোমার নিকটবর্তী হতে পারবে না।",
          ref: "সহীহ আল-বুখারী ২৩১১" },
        { narrator: "আবূ উমামাহ আল-বাহিলী (রাঃ)",
          text: "যে ব্যক্তি প্রত্যেক ফরয সালাতের পর আয়াতুল কুরসী পাঠ করবে, তার জান্নাতে প্রবেশে মৃত্যু ছাড়া আর কোনো বাধা থাকবে না।",
          ref: "আন-নাসাঈ, আমালুল ইয়াওমি ওয়াল লাইলাহ; আলবানী কর্তৃক সহীহ (সহীহুল জামি' ৬৪৬৪)" }
      ] }
  },
  surahFatiha: {
    en: { name: "Sūrah al-Fātiḥah", arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      references: [
        { narrator: "Abū Hurayrah (may Allah be pleased with him)",
          text: "Allah said: 'I have divided the prayer between Myself and My servant into two halves, and My servant shall have what he asks.' When the servant says 'All praise is due to Allah, Lord of the worlds,' Allah says: 'My servant has praised Me' — and so on through the end of the sūrah, and Allah says: 'This is between Me and My servant, and My servant shall have what he asks.'",
          ref: "Ṣaḥīḥ Muslim 395" },
        { narrator: "Abū Saʿīd ibn al-Muʿallā (may Allah be pleased with him)",
          text: "The Messenger of Allah ﷺ taught him Sūrah al-Fātiḥah and said: 'It is the greatest sūrah in the Qur'an, the seven oft-repeated verses, and the mighty Qur'an that was given to me.'",
          ref: "Ṣaḥīḥ al-Bukhārī 4474" }
      ] },
    bn: { name: "সূরা আল-ফাতিহা",
      references: [
        { narrator: "আবূ হুরাইরা (রাঃ)",
          text: "আল্লাহ বলেছেন: 'আমি সালাতকে আমার ও আমার বান্দার মাঝে দুই ভাগে ভাগ করেছি, এবং আমার বান্দা যা চায় তাই সে পাবে।' যখন বান্দা বলে 'সমস্ত প্রশংসা আল্লাহর, যিনি বিশ্বজগতের প্রতিপালক', তখন আল্লাহ বলেন: 'আমার বান্দা আমার প্রশংসা করেছে' — এভাবে সূরার শেষ পর্যন্ত; এবং আল্লাহ বলেন: 'এটি আমার ও আমার বান্দার মাঝে, আর আমার বান্দা যা চায় তাই সে পাবে।'",
          ref: "সহীহ মুসলিম ৩৯৫" },
        { narrator: "আবূ সাঈদ ইবনে মু'আল্লা (রাঃ)",
          text: "রাসূলুল্লাহ ﷺ তাঁকে সূরা আল-ফাতিহা শিখিয়ে বললেন: 'এটি কুরআনের সর্বশ্রেষ্ঠ সূরা, বারবার পাঠ করা সাত আয়াত এবং আমাকে দেওয়া মহিমান্বিত কুরআন।'",
          ref: "সহীহ আল-বুখারী ৪৪৭৪" }
      ] }
  },
  hasbunallah: {
    en: { name: "Ḥasbunallāhu wa niʿmal wakīl", arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
      translit: "Hasbunallāhu wa niʿmal wakīl",
      references: [
        { narrator: "Ibn ʿAbbās (may Allah be pleased with him and his father)",
          text: "'Ḥasbunallāhu wa niʿmal wakīl' (Allah is sufficient for us, and He is the best Disposer of affairs) was the saying of Ibrāhīm (peace be upon him) when he was thrown into the fire, and the saying of Muḥammad ﷺ and his Companions when they were told: 'People have gathered against you, so fear them.' It increased them in faith, and they said: 'Ḥasbunallāhu wa niʿmal wakīl.'",
          ref: "Ṣaḥīḥ al-Bukhārī 4563 (on Qur'an 3:173)" }
      ] },
    bn: { name: "হাসবুনাল্লাহু ওয়া নি'মাল ওকীল",
      references: [
        { narrator: "ইবনে আব্বাস (রাঃ)",
          text: "'হাসবুনাল্লাহু ওয়া নি'মাল ওকীল' (আল্লাহই আমাদের জন্য যথেষ্ট এবং তিনি সর্বোত্তম কর্মবিধায়ক) — এটি ছিল ইবরাহীম (আঃ)-এর উক্তি যখন তাঁকে আগুনে নিক্ষেপ করা হয়েছিল, এবং মুহাম্মদ ﷺ ও তাঁর সাহাবীগণের উক্তি যখন তাঁদের বলা হলো: 'মানুষ তোমাদের বিরুদ্ধে সমবেত হয়েছে, কাজেই তাদের ভয় করো।' এতে তাদের ঈমান বৃদ্ধি পেল এবং তারা বলল: 'হাসবুনাল্লাহু ওয়া নি'মাল ওকীল।'",
          ref: "সহীহ আল-বুখারী ৪৫৬৩ (কুরআন ৩:১৭৩)" }
      ] }
  },
  surahIkhlas: {
    en: { name: "Surah al-Ikhlāṣ", arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
      references: [
        { narrator: "Abū Saʿīd al-Khudrī (may Allah be pleased with him)",
          text: "A man kept reciting 'Qul huwa Allāhu Aḥad' repeatedly; when this was mentioned to the Messenger of Allah ﷺ, he said: 'By the One in Whose Hand is my soul, it is equal to one-third of the Qur'an.'",
          ref: "Ṣaḥīḥ al-Bukhārī 5013" },
        { narrator: "ʿAbdullāh ibn Khubayb (may Allah be pleased with him)",
          text: "Recite 'Qul huwa Allāhu Aḥad', 'Qul aʿūdhu bi-Rabbil-Falaq' and 'Qul aʿūdhu bi-Rabbin-Nās' three times every morning and every evening; they will suffice you against everything.",
          ref: "Sunan al-Tirmidhī 3575 (Ḥasan Ṣaḥīḥ); Sunan Abī Dāwūd 5082" }
      ] },
    bn: { name: "সূরা আল-ইখলাস",
      references: [
        { narrator: "আবূ সাঈদ আল-খুদরী (রাঃ)",
          text: "এক ব্যক্তি বারবার 'কুল হুয়াল্লাহু আহাদ' পড়তে থাকলেন; রাসূলুল্লাহ ﷺ-এর নিকট এ কথা উল্লেখ করা হলে তিনি বললেন: 'যাঁর হাতে আমার প্রাণ, তাঁর শপথ, এটি কুরআনের এক-তৃতীয়াংশের সমান।'",
          ref: "সহীহ আল-বুখারী ৫০১৩" },
        { narrator: "আব্দুল্লাহ ইবনে খুবাইব (রাঃ)",
          text: "প্রতিদিন সকালে ও সন্ধ্যায় 'কুল হুয়াল্লাহু আহাদ', 'কুল আ'উযু বিরাব্বিল ফালাক' এবং 'কুল আ'উযু বিরাব্বিন নাস' তিনবার করে পাঠ করো; এগুলো তোমাকে সব কিছুর বিরুদ্ধে যথেষ্ট হবে।",
          ref: "সুনান আত-তিরমিযী ৩৫৭৫ (হাসান সহীহ); সুনান আবূ দাউদ ৫০৮২" }
      ] }
  },
  surahFalaq: {
    en: { name: "Surah al-Falaq", arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
      references: [
        { narrator: "ʿAbdullāh ibn Khubayb (may Allah be pleased with him)",
          text: "Recite 'Qul huwa Allāhu Aḥad', 'Qul aʿūdhu bi-Rabbil-Falaq' and 'Qul aʿūdhu bi-Rabbin-Nās' three times every morning and every evening; they will suffice you against everything.",
          ref: "Sunan al-Tirmidhī 3575 (Ḥasan Ṣaḥīḥ); Sunan Abī Dāwūd 5082" },
        { narrator: "ʿUqbah ibn ʿĀmir (may Allah be pleased with him)",
          text: "Have you not seen the verses that were revealed tonight, the like of which has never been seen? 'Qul aʿūdhu bi-Rabbil-Falaq' and 'Qul aʿūdhu bi-Rabbin-Nās' — the two protective sūrahs (al-Muʿawwidhatān).",
          ref: "Ṣaḥīḥ Muslim 814" }
      ] },
    bn: { name: "সূরা আল-ফালাক",
      references: [
        { narrator: "আব্দুল্লাহ ইবনে খুবাইব (রাঃ)",
          text: "প্রতিদিন সকালে ও সন্ধ্যায় 'কুল হুয়াল্লাহু আহাদ', 'কুল আ'উযু বিরাব্বিল ফালাক' এবং 'কুল আ'উযু বিরাব্বিন নাস' তিনবার করে পাঠ করো; এগুলো তোমাকে সব কিছুর বিরুদ্ধে যথেষ্ট হবে।",
          ref: "সুনান আত-তিরমিযী ৩৫৭৫ (হাসান সহীহ); সুনান আবূ দাউদ ৫০৮২" },
        { narrator: "উকবা ইবনে আমির (রাঃ)",
          text: "তুমি কি আজ রাতে নাযিল হওয়া আয়াতসমূহ দেখনি, যার অনুরূপ কিছুই দেখা যায়নি? 'কুল আ'উযু বিরাব্বিল ফালাক' এবং 'কুল আ'উযু বিরাব্বিন নাস' — দুই সুরক্ষাকারী সূরা (আল-মু'আওয়িযাতাইন)।",
          ref: "সহীহ মুসলিম ৮১৪" }
      ] }
  },
  surahNas: {
    en: { name: "Surah al-Nās", arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
      references: [
        { narrator: "ʿAbdullāh ibn Khubayb (may Allah be pleased with him)",
          text: "Recite 'Qul huwa Allāhu Aḥad', 'Qul aʿūdhu bi-Rabbil-Falaq' and 'Qul aʿūdhu bi-Rabbin-Nās' three times every morning and every evening; they will suffice you against everything.",
          ref: "Sunan al-Tirmidhī 3575 (Ḥasan Ṣaḥīḥ); Sunan Abī Dāwūd 5082" },
        { narrator: "ʿUqbah ibn ʿĀmir (may Allah be pleased with him)",
          text: "Have you not seen the verses that were revealed tonight, the like of which has never been seen? 'Qul aʿūdhu bi-Rabbil-Falaq' and 'Qul aʿūdhu bi-Rabbin-Nās' — the two protective sūrahs (al-Muʿawwidhatān).",
          ref: "Ṣaḥīḥ Muslim 814" }
      ] },
    bn: { name: "সূরা আন-নাস",
      references: [
        { narrator: "আব্দুল্লাহ ইবনে খুবাইব (রাঃ)",
          text: "প্রতিদিন সকালে ও সন্ধ্যায় 'কুল হুয়াল্লাহু আহাদ', 'কুল আ'উযু বিরাব্বিল ফালাক' এবং 'কুল আ'উযু বিরাব্বিন নাস' তিনবার করে পাঠ করো; এগুলো তোমাকে সব কিছুর বিরুদ্ধে যথেষ্ট হবে।",
          ref: "সুনান আত-তিরমিযী ৩৫৭৫ (হাসান সহীহ); সুনান আবূ দাউদ ৫০৮২" },
        { narrator: "উকবা ইবনে আমির (রাঃ)",
          text: "তুমি কি আজ রাতে নাযিল হওয়া আয়াতসমূহ দেখনি, যার অনুরূপ কিছুই দেখা যায়নি? 'কুল আ'উযু বিরাব্বিল ফালাক' এবং 'কুল আ'উযু বিরাব্বিন নাস' — দুই সুরক্ষাকারী সূরা (আল-মু'আওয়িযাতাইন)।",
          ref: "সহীহ মুসলিম ৮১৪" }
      ] }
  }

};

/* ---------------------------------------------------------------
 * DU'A SCREEN
 * ------------------------------------------------------------- */
const DUA_LIST = [
  { id: "sleep", emoji: "🌙", en: { title: "Before Sleeping" }, bn: { title: "ঘুমানোর পূর্বে" },
    arabic: "\u0628ِ\u0627\u0633ْمِكَ \u0627للَّهُمَّ \u0623َمُوتُ \u0648َ\u0623َحْيَا", translit: "Bismika All\u0101humma am\u016btu wa a\u1e25y\u0101.",
    en_body: "In Your Name, O Allah, I die and I live.",
    bn_body: "হে আল্লাহ! আপনারই নামে আমি নিদ্রিত হই (মৃত্যুর ন্যায়) এবং আপনারই নামে পুনরায় জেগে উঠি।",
    ref: "\u1e62a\u1e25\u012b\u1e25 al-Bukh\u0101r\u012b 6324" },

  { id: "waking", emoji: "🌅", en: { title: "Upon Waking" }, bn: { title: "ঘুম থেকে জাগার পর" },
    arabic: "\u0627لْحَمْدُ لِلَّهِ \u0627لَّذِي \u0623َحْيَانَا بَعْدَ مَا \u0623َمَاتَنَا \u0648َ\u0625ِلَيْهِ \u0627لنُّشُورُ",
    translit: "Al-\u1e25amdu lill\u0101hil-ladh\u012b a\u1e25y\u0101n\u0101 ba\u2018da m\u0101 am\u0101tan\u0101 wa ilayhin-nush\u016br.",
    en_body: "All praise is due to Allah who gave us life after causing us to die, and to Him is the resurrection.",
    bn_body: "সকল প্রশংসা আল্লাহর, যিনি আমাদের মৃত্যুর ন্যায় নিদ্রার পর পুনরায় জীবন দান করেছেন; আর তাঁর কাছেই পুনরুত্থান।",
    ref: "\u1e62a\u1e25\u012b\u1e25 al-Bukh\u0101r\u012b 6312" },

  { id: "enterToilet", emoji: "🚪", en: { title: "Entering the Toilet" }, bn: { title: "টয়লেটে প্রবেশ করার সময়" },
    arabic: "\u0627للَّهُمَّ \u0625ِنِّي \u0623َعُوذُ بِكَ مِنَ \u0627لْخُبُثِ \u0648َ\u0627لْخَبَائِثِ",
    translit: "All\u0101humma inn\u012b a\u2018\u016bdhu bika minal-khubthi wal-khab\u0101'ith.",
    en_body: "O Allah, I seek refuge in You from the male and female devils.",
    bn_body: "হে আল্লাহ! আমি আপনার নিকট সকল পুরুষ ও নারী শয়তানের অনিষ্ট থেকে আশ্রয় প্রার্থনা করছি।",
    ref: "\u1e62a\u1e25\u012b\u1e25 al-Bukh\u0101r\u012b 142, \u1e62a\u1e25\u012b\u1e25 Muslim 375" },

  { id: "leaveToilet", emoji: "🚿", en: { title: "Leaving the Toilet" }, bn: { title: "টয়লেট থেকে বের হওয়ার সময়" },
    arabic: "\u063A\u064F\u0641\u0652\u0631\u064E\u0627\u0646َكَ", translit: "Ghufr\u0101naka",
    en_body: "I seek Your forgiveness.",
    bn_body: "হে আল্লাহ! আমি আপনার ক্ষমা প্রার্থনা করছি।",
    ref: "Sunan at-Tirmidh\u012b 7 (\u1e62a\u1e25\u012b\u1e25)" },

  { id: "beforeEating", emoji: "🍽", en: { title: "Before Eating" }, bn: { title: "খাওয়ার পূর্বে" },
    arabic: "\u0628ِسْمِ \u0627للَّهِ", translit: "Bismill\u0101h",
    en_body: "In the Name of Allah.",
    bn_body: "আল্লাহর নামে (খাওয়া শুরু করছি)।",
    ref: "\u1e62a\u1e25\u012b\u1e25 Muslim 2022" },

  { id: "afterEating", emoji: "🍽", en: { title: "After Eating" }, bn: { title: "খাওয়ার পরে" },
    arabic: "\u0627لْحَمْدُ لِلَّهِ \u0627لَّذِي \u0623َطْعَمَنِي هَذَا \u0648َرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي \u0648َلَا قُوَّةٍ",
    translit: "Al-\u1e25amdu lill\u0101hil-ladh\u012b a\u1e6d\u2018aman\u012b h\u0101dh\u0101 wa razaqan\u012bhi min ghayri \u1e25awlin minn\u012b wa l\u0101 quwwah.",
    en_body: "Praise be to Allah who fed me this and provided it for me without any power or strength from myself.",
    bn_body: "সকল প্রশংসা আল্লাহর, যিনি আমাকে এ আহার দান করেছেন এবং আমার নিজের কোনো শক্তি বা সামর্থ্য ছাড়াই এর রিযিক দিয়েছেন।",
    ref: "Sunan Ab\u016b D\u0101w\u016bd 4023, Sunan at-Tirmidh\u012b 3458 (\u1e24asan)" },

  { id: "rizq", emoji: "💰", en: { title: "Seeking Rizq" }, bn: { title: "রিযিক প্রার্থনায়" },
    arabic: "\u0627للَّهُمَّ \u0627كْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ \u0648َ\u0623َغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    translit: "All\u0101humma-kfin\u012b bi-\u1e25al\u0101lika \u2018an \u1e25ar\u0101mika wa aghnin\u012b bi-fa\u1e0dlika \u2018amman siw\u0101k.",
    en_body: "O Allah, suffice me with what You have made lawful instead of what You have made unlawful, and enrich me by Your bounty so that I need no one besides You.",
    bn_body: "হে আল্লাহ! আপনার হালাল দ্বারা আমাকে হারাম থেকে অমুখাপেক্ষী করে দিন এবং আপনার অনুগ্রহে আমাকে এমনভাবে সমৃদ্ধ করুন যেন আপনার ছাড়া কারো মুখাপেক্ষী না হই।",
    ref: "Sunan at-Tirmidh\u012b 3563 (\u1e24asan)" },

  { id: "distress", emoji: "😔", en: { title: "Distress & Anxiety" }, bn: { title: "দুশ্চিন্তা ও উদ্বেগে" },
    arabic: "\u064A\u064E\u0627 حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ \u0623َسْتَغِيثُ",
    translit: "Y\u0101 \u1e24ayyu y\u0101 Qayy\u016bm, bi-ra\u1e25matika astagh\u012bth.",
    en_body: "O Ever-Living, O Self-Sustaining, by Your mercy I seek Your help.",
    bn_body: "হে চিরঞ্জীব! হে সর্বকিছুর ধারক ও পালনকর্তা! আপনার রহমতের উসিলায় আমি আপনার সাহায্য প্রার্থনা করছি।",
    ref: "Sunan at-Tirmidh\u012b 3524 (\u1e24asan)" },

  { id: "hardship", emoji: "😞", en: { title: "During Hardship" }, bn: { title: "কষ্টের সময়" },
    arabic: "\u0644َ\u0627 \u0625ِلَٰهَ \u0625ِلَّا \u0627للَّهُ \u0627لْعَظِيمُ \u0627لْحَلِيمُ\u2026",
    translit: "L\u0101 il\u0101ha illall\u0101hul-\u2018A\u1e93\u012bmul-\u1e24al\u012bm\u2026",
    en_body: "There is no deity worthy of worship except Allah, the Most Great, the Most Forbearing\u2026",
    bn_body: "মহামহিমান্বিত, পরম সহনশীল আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই\u2026",
    ref: "\u1e62a\u1e25\u012b\u1e25 al-Bukh\u0101r\u012b 6346, \u1e62a\u1e25\u012b\u1e25 Muslim 2730" },

  { id: "forgiveness", emoji: "🤲", en: { title: "Seeking Forgiveness" }, bn: { title: "ক্ষমা প্রার্থনায়" },
    arabic: "رَبِّ \u0627غْفِرْ لِي \u0648َتُبْ عَلَيَّ، \u0625ِنَّكَ \u0623َنْتَ \u0627لتَّوَّابُ \u0627لرَّحِيمُ",
    translit: "Rabbighfir l\u012b wa tub \u2018alayya, innaka Antat-Taww\u0101bur-Ra\u1e25\u012bm.",
    en_body: "My Lord, forgive me and accept my repentance. Indeed, You are the Acceptor of repentance, the Most Merciful.",
    bn_body: "হে আমার রব! আমাকে ক্ষমা করুন এবং আমার তাওবা কবুল করুন। নিশ্চয়ই আপনিই তাওবা কবুলকারী, পরম দয়ালু।",
    ref: "Sunan Ab\u016b D\u0101w\u016bd 1516 (\u1e62a\u1e25\u012b\u1e25)" },

  { id: "bestDua", emoji: "❤️", en: { title: "The Best General Du\u02BF\u0101\u02BE" }, bn: { title: "সর্বোত্তম দোয়া" },
    arabic: "رَبَّنَا \u0622تِنَا فِي \u0627لدُّنْيَا حَسَنَةً \u0648َفِي \u0627لْآخِرَةِ حَسَنَةً \u0648َقِنَا عَذَابَ \u0627لنَّارِ",
    translit: "Rabban\u0101 \u0101tin\u0101 fid-duny\u0101 \u1e25asanatan wa fil-\u0101khirati \u1e25asanatan wa qin\u0101 \u2018adh\u0101ban-n\u0101r.",
    en_body: "Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
    bn_body: "হে আমাদের রব! আমাদের দুনিয়ায় কল্যাণ দান করুন, আখিরাতেও কল্যাণ দান করুন এবং আমাদের জাহান্নামের শাস্তি থেকে রক্ষা করুন।",
    ref: "Qur'an 2:201; \u1e62a\u1e25\u012b\u1e25 al-Bukh\u0101r\u012b 6389, \u1e62a\u1e25\u012b\u1e25 Muslim 2690" },

  { id: "bestInLife", emoji: "🌟", en: { title: "Asking for the Best in This Life and the Next" }, bn: { title: "দুনিয়া ও আখিরাতের কল্যাণ কামনায়" },
    arabic: "\u0627للَّهُمَّ \u0625ِنِّي \u0623َسْأَلُكَ \u0627لْهُدَى \u0648َ\u0627لتُّقَى \u0648َ\u0627لْعَفَافَ \u0648َ\u0627لْغِنَى",
    translit: "All\u0101humma inn\u012b as'alukal-hud\u0101 wat-tuq\u0101 wal-\u2018af\u0101fa wal-ghin\u0101.",
    en_body: "O Allah, I ask You for guidance, piety, chastity, and contentment (or self-sufficiency).",
    bn_body: "হে আল্লাহ! আমি আপনার নিকট হিদায়াত, তাকওয়া, পবিত্রতা এবং অমুখাপেক্ষিতা প্রার্থনা করছি।",
    ref: "\u1e62a\u1e25\u012b\u1e25 Muslim 2721" },

  { id: "enterMasjid", emoji: "🕌", en: { title: "Entering the Masjid" }, bn: { title: "মসজিদে প্রবেশের সময়" },
    arabic: "\u0627للَّهُمَّ \u0627فْتَحْ لِي \u0623َبْوَابَ رَحْمَتِكَ",
    translit: "All\u0101humma-fta\u1e25 l\u012b abw\u0101ba ra\u1e25matik.",
    en_body: "O Allah, open for me the doors of Your mercy.",
    bn_body: "হে আল্লাহ! আমার জন্য আপনার রহমতের দরজাগুলো খুলে দিন।",
    ref: "\u1e62a\u1e25\u012b\u1e25 Muslim 713" },

  { id: "leaveMasjid", emoji: "🚶", en: { title: "Leaving the Masjid" }, bn: { title: "মসজিদ থেকে বের হওয়ার সময়" },
    arabic: "\u0627للَّهُمَّ \u0625ِنِّي \u0623َسْأَلُكَ مِنْ فَضْلِكَ",
    translit: "All\u0101humma inn\u012b as'aluka min fa\u1e0dlik.",
    en_body: "O Allah, I ask You for Your bounty.",
    bn_body: "হে আল্লাহ! আমি আপনার অনুগ্রহ ও অফুরন্ত দান প্রার্থনা করছি।",
    ref: "\u1e62a\u1e25\u012b\u1e25 Muslim 713" }
];

const UI_STRINGS = {
  en: {
    appTitle: "Mindful Soul",
    signupTitle: "Create your account",
    username: "Username", name: "Name", email: "Email Address",
    gender: "Gender", male: "Male", female: "Female",
    country: "Country", pin: "4-digit PIN", signup: "Sign Up",
    haveAccount: "Already have an account? Recover it here",
    signIn: "Sign In",
    recoveryPinTitle: "Your Recovery PIN",
    recoveryPinBody: "Save this 6-digit PIN somewhere safe. You'll need it to restore your account after reinstalling the app or on a new device.",
    continue: "Continue",
    pinPromptTitle: "Enter your 6-digit Recovery PIN",
    pinPromptBody: "We found this profile on a new device. Enter your Recovery PIN to continue.",
    unlock: "Unlock",
    usernamePrompt: "Username",
    home: "Home", recitation: "Qur\u2019an Plan", dhikr: "Dhikr Tool", dua: "Du\u2019a", dashboard: "Dashboard",
    scheduleTitle: "Daily Qur\u2019an Recitation Sunnah Schedule",
    account: "Account", language: "Language", theme: "Theme", logout: "Log out",
    dailyDhikrCount: "Daily Dhikr Count", recentDhikr: "Recent Dhikr", authenticRef: "Authentic Reference:",
    addDhikr: "Add a Dhikr", accountCredentials: "Account Credentials", dailyDhikrRecord: "Daily Dhikr Record",
    save: "Save", phone: "Phone Number", selectDate: "Select date", noRecords: "No dhikr recorded for this date.",
    times: "times", pronunciation: "Pronunciation", readSurah: "Read the Surah",
    ayatulKursiTitle: "\u0100yat al-Kurs\u012b, S\u016brah Al-Baqarah 2:255",
    lastTwoVersesTitle: "S\u016brah Al-Baqarah 2:285\u2013286",
    dashboardIntro: "Today's dhikr at a glance.",
    push: "Push", todayBtn: "Today", monthBtn: "Month", yearBtn: "Year", pickDate: "Pick a date",
    currentCounts: "Current counts (not yet pushed to Today)", thisMonthCounts: "counts for",
    noCountYet: "No counts yet — tap a dhikr and count, then press Push."
  },
  bn: {
    appTitle: "মগ্নচিত্ত",
    signupTitle: "আপনার অ্যাকাউন্ট তৈরি করুন",
    username: "ইউজারনেম", name: "নাম", email: "ইমেইল ঠিকানা",
    gender: "লিঙ্গ", male: "পুরুষ", female: "নারী",
    country: "দেশ", pin: "৪-সংখ্যার পিন", signup: "সাইন আপ",
    haveAccount: "আগে থেকে অ্যাকাউন্ট আছে? এখানে রিকভার করুন",
    signIn: "সাইন ইন",
    recoveryPinTitle: "আপনার রিকভারি পিন",
    recoveryPinBody: "এই ৬-সংখ্যার পিনটি নিরাপদ স্থানে সংরক্ষণ করুন। অ্যাপ পুনরায় ইনস্টল করলে বা নতুন ডিভাইসে অ্যাকাউন্ট ফিরিয়ে আনতে এটি প্রয়োজন হবে।",
    continue: "চালিয়ে যান",
    pinPromptTitle: "আপনার ৬-সংখ্যার রিকভারি পিন দিন",
    pinPromptBody: "এই প্রোফাইলটি একটি নতুন ডিভাইসে পাওয়া গেছে। চালিয়ে যেতে আপনার রিকভারি পিন দিন।",
    unlock: "আনলক করুন",
    usernamePrompt: "ইউজারনেম",
    home: "হোম", recitation: "কুরআন পরিকল্পনা", dhikr: "যিকির টুল", dua: "দোয়া", dashboard: "ড্যাশবোর্ড",
    scheduleTitle: "দৈনন্দিন সুন্নাহভিত্তিক কুরআন তিলাওয়াতের আমল",
    account: "অ্যাকাউন্ট", language: "ভাষা", theme: "থিম", logout: "লগ আউট",
    dailyDhikrCount: "দৈনিক যিকির সংখ্যা", recentDhikr: "সাম্প্রতিক যিকির", authenticRef: "প্রামাণ্য রেফারেন্স:",
    addDhikr: "যিকির যুক্ত করুন", accountCredentials: "অ্যাকাউন্ট তথ্য", dailyDhikrRecord: "দৈনিক যিকির রেকর্ড",
    save: "সংরক্ষণ করুন", phone: "ফোন নম্বর", selectDate: "তারিখ নির্বাচন করুন", noRecords: "এই তারিখে কোনো যিকির রেকর্ড নেই।",
    times: "বার", pronunciation: "উচ্চারণ", readSurah: "সূরাটি পড়ুন",
    ayatulKursiTitle: "আয়াতুল কুরসী, সূরা আল-বাকারা ২:২৫৫",
    lastTwoVersesTitle: "সূরা আল-বাকারা ২:২৮৫\u2013২৮৬",
    dashboardIntro: "আজকের যিকিরের সংক্ষিপ্ত চিত্র।",
    push: "পুশ", todayBtn: "আজ", monthBtn: "মাস", yearBtn: "বছর", pickDate: "তারিখ বাছাই করুন",
    currentCounts: "বর্তমান গণনা (এখনো আজ-এ পুশ করা হয়নি)", thisMonthCounts: "এর গণনা",
    noCountYet: "এখনো কোনো গণনা নেই — একটি যিকিরে ট্যাপ করে গুনুন, তারপর পুশ চাপুন।"
  }
};

/* ---------------------------------------------------------------
 * Reference-string translator: a handful of Arabic-transliterated
 * bibliographic terms recur across many hadith references. Rather
 * than hand-writing a Bengali twin for every single reference, we
 * translate the recurring terms in English refs on the fly when
 * the UI language is Bengali. Items that already ship a full native
 * Bengali `ref` (recitation items, dhikr library) are unaffected —
 * this is only used where a Bengali ref string doesn't already exist
 * (currently: the Du'a screen).
 * ------------------------------------------------------------- */
const REF_TRANSLATE_PAIRS = [
  [/\u1e62a\u1e25\u012b\u1e25 al-Bukh\u0101r\u012b/g, "সহীহ্‌ আল-বুখারী"],
  [/\u1e62a\u1e25\u012b\u1e25 Muslim/g, "সহীহ্‌ মুসলিম"],
  [/Sunan at-Tirmidh\u012b/g, "সুনান আত-তিরমিযী"],
  [/Sunan al-Tirmidh\u012b/g, "সুনান আত-তিরমিযী"],
  [/Sunan Ab\u016b D\u0101w\u016bd/g, "সুনান আবু দাউদ"],
  [/J\u0101mi\u02BF al-Tirmidh\u012b/g, "জামিউ আত-তিরমিযী"],
  [/Al-Mustadrak of al-\u1e24\u0101kim/g, "আল-মুস্তাদরাক, ইমাম হাকিম"],
  [/\u1e24asan/g, "হাসান"],
  [/\u1e62a\u1e25\u012b\u1e25/g, "সহীহ্‌"],
  [/Qur'an/g, "কুরআন"]
];
function translateRef(ref) {
  if (!ref) return ref;
  let out = ref;
  REF_TRANSLATE_PAIRS.forEach(([pattern, replacement]) => { out = out.replace(pattern, replacement); });
  return out;
}

/* ---------------------------------------------------------------
 * EMBEDDED VERSES — full Arabic text (with an original, non-verbatim
 * plain-language rendering in EN/BN) for the two recitation items
 * that call for the verse itself rather than just a hadith blurb.
 * ------------------------------------------------------------- */
const EMBEDDED_VERSES = {
  ayatulKursi: {
    arabic: "ٱللَّهُ لَآ إِلَـٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌۭ وَلَا نَوْمٌۭ ۚ لَّهُۥ مَا فِى ٱلسَّمَـٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍۢ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ",
    en: "Allah; there is no god but Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness nor sleep overtakes Him. Everything in the heavens and on the earth belongs to Him. Who can intercede with Him except by His permission? He knows what is before His creation and what is behind them, while they grasp nothing of His knowledge except what He wills. His throne extends over the heavens and the earth, and safeguarding both does not tire Him. He is the Most High, the Most Great.",
    bn: "আল্লাহ ছাড়া প্রকৃত কোনো উপাস্য নেই; তিনি চিরঞ্জীব, সমগ্র সৃষ্টির ধারক ও নিয়ন্ত্রক। তন্দ্রা বা নিদ্রা তাঁকে স্পর্শ করতে পারে না। আকাশমণ্ডলী ও পৃথিবীতে যা কিছু আছে, সবই তাঁর। তাঁর অনুমতি ছাড়া তাঁর কাছে কে সুপারিশ করতে পারে? সৃষ্টির সামনে ও পেছনে যা কিছু আছে, তিনি সব জানেন; অথচ তারা তাঁর জ্ঞানের কিছুই আয়ত্ত করতে পারে না, তিনি যতটুকু ইচ্ছা করেন তা ছাড়া। তাঁর কুরসি আকাশ ও পৃথিবীকে পরিবেষ্টন করে আছে, আর এ দুটির রক্ষণাবেক্ষণ তাঁকে ক্লান্ত করে না। তিনিই সর্বোচ্চ, সর্বমহান।"
  },
  lastTwoBaqarah: {
    arabic: "ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيْهِ مِن رَّبِّهِۦ وَٱلْمُؤْمِنُونَ ۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَـٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيْنَ أَحَدٍۢ مِّن رُّسُلِهِۦ ۚ وَقَالُوا۟ سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ ۝ لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا ٱكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَآ إِن نَّسِينَآ أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَآ إِصْرًۭا كَمَا حَمَلْتَهُۥ عَلَى ٱلَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِۦ ۖ وَٱعْفُ عَنَّا وَٱغْفِرْ لَنَا وَٱرْحَمْنَآ ۚ أَنتَ مَوْلَىٰنَا فَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَـٰفِرِينَ",
    en: "The Messenger believes in what has been revealed to him from his Lord, and so do the believers; each one believes in Allah, His angels, His books, and His messengers, saying: \u2018We make no distinction between any of His messengers.\u2019 And they say: \u2018We hear and we obey; grant us Your forgiveness, our Lord, for to You is our return.\u2019 Allah does not burden any soul beyond what it can bear; each soul is rewarded for the good it earns and answerable for the wrong it does. \u2018Our Lord, do not hold us accountable if we forget or make a mistake. Our Lord, do not place on us a burden like the one You placed on those before us. Our Lord, do not burden us with more than we have strength to bear. Pardon us, forgive us, and have mercy on us; You are our Protector, so grant us victory over the disbelieving people.\u2019",
    bn: "রাসূল তাঁর রবের পক্ষ থেকে যা তাঁর প্রতি নাযিল করা হয়েছে, তাতে বিশ্বাস স্থাপন করেছেন, আর মুমিনরাও তা বিশ্বাস করে; প্রত্যেকে আল্লাহ, তাঁর ফেরেশতাগণ, তাঁর কিতাবসমূহ ও তাঁর রাসূলগণের প্রতি ঈমান এনেছে; তারা বলে, 'আমরা তাঁর রাসূলগণের মধ্যে কোনো পার্থক্য করি না।' আর তারা বলে, 'আমরা শুনেছি ও মেনে নিয়েছি; হে আমাদের রব, আপনার ক্ষমা প্রার্থনা করছি, আর আপনার দিকেই প্রত্যাবর্তন।' আল্লাহ কাউকে তার সাধ্যের বাইরে দায়িত্ব দেন না; প্রত্যেকে তার অর্জিত ভালোর প্রতিদান পাবে এবং তার কৃত মন্দের জবাবদিহি করবে। 'হে আমাদের রব, আমরা ভুলে গেলে বা ভুল করলে আমাদের পাকড়াও করবেন না। হে আমাদের রব, আমাদের ওপর এমন কোনো ভার চাপাবেন না, যেমনটি আমাদের পূর্ববর্তীদের ওপর চাপিয়েছিলেন। হে আমাদের রব, যা বহন করার সাধ্য আমাদের নেই তা আমাদের ওপর চাপাবেন না। আমাদের মাফ করুন, ক্ষমা করুন এবং দয়া করুন; আপনিই আমাদের অভিভাবক, সুতরাং কাফের সম্প্রদায়ের বিরুদ্ধে আমাদের সাহায্য করুন।'"
  }
};

/* ---------------------------------------------------------------
 * "Read the Surah" capsule links (quran.com) for recitation items
 * that don't get their full text embedded above.
 * ------------------------------------------------------------- */
const SURAH_LINKS = {
  morningEvening: [
    { label: "Al-Ikhl\u0101\u1e63 (112)", url: "https://quran.com/112" },
    { label: "Al-Falaq (113)", url: "https://quran.com/113" },
    { label: "Al-N\u0101s (114)", url: "https://quran.com/114" }
  ],
  kafirun: [{ label: "Al-K\u0101fir\u016bn (109)", url: "https://quran.com/109" }],
  ikhlasFalaqNas: [
    { label: "Al-Ikhl\u0101\u1e63 (112)", url: "https://quran.com/112" },
    { label: "Al-Falaq (113)", url: "https://quran.com/113" },
    { label: "Al-N\u0101s (114)", url: "https://quran.com/114" }
  ],
  everyNight: [{ label: "Al-Mulk (67)", url: "https://quran.com/67" }],
  everyFriday: [{ label: "Al-Kahf (18)", url: "https://quran.com/18" }],
  fridayFajr: [
    { label: "As-Sajdah (32)", url: "https://quran.com/32" },
    { label: "Al-Ins\u0101n (76)", url: "https://quran.com/76" }
  ]
};

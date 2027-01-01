(() => {
  'use strict';

  const BRAND = 'فرسان القراءة';
  const SEED = window.FIRSAAN_DATA || {};

  const DAY_TITLES = [
    'البداية الحلوة',
    'أصدقاء الكتاب',
    'رحلة الحكايات',
    'فرسان الكلمات',
    'مستكشفو الصفحات',
    'لغز الشخصية',
    'نؤلّف حكاية',
    'يوم التتويج'
  ];

  /* جدول البرنامج كما ورد في بطاقة التعريف: أسبوعان، 4 أيام حضورية و4 عن بُعد. */
  const SCHEDULE = [
    {week:'الأسبوع الأول', day:'الأحد', mode:'حضوري'},
    {week:'الأسبوع الأول', day:'الاثنين', mode:'عن بُعد'},
    {week:'الأسبوع الأول', day:'الثلاثاء', mode:'عن بُعد'},
    {week:'الأسبوع الأول', day:'الأربعاء', mode:'حضوري'},
    {week:'الأسبوع الثاني', day:'الأحد', mode:'حضوري'},
    {week:'الأسبوع الثاني', day:'الاثنين', mode:'عن بُعد'},
    {week:'الأسبوع الثاني', day:'الثلاثاء', mode:'عن بُعد'},
    {week:'الأسبوع الثاني', day:'الأربعاء', mode:'حضوري'}
  ];

  const PROGRAM = [
    ['الفئة المستهدفة','طلاب المرحلة الابتدائية، من الصف الثالث الابتدائي إلى الصف السادس الابتدائي.'],
    ['مدة البرنامج','أسبوعان بواقع ثمانية أيام: أربعة أيام حضورية وأربعة أيام عن بُعد.'],
    ['تاريخ البداية','الأسبوع الأول يبدأ يوم الأحد 8-9، والأسبوع الثاني يبدأ يوم الأحد 16-8.'],
    ['توزيع الأيام','حضوريًا: الأحد والأربعاء من كل أسبوع (4 أيام). عن بُعد: الاثنين والثلاثاء من كل أسبوع عبر الواتساب. وبين الأسبوعين: الخميس والجمعة والسبت (7 أيام).'],
    ['فترة اللقاء الحضوري','من الساعة 4:00 إلى الساعة 5:00 مساءً.'],
    ['المقر','جمعية التنمية الأهلية بالمريديسية.']
  ];

  const DEFAULT_SENTENCES = [
    { text: 'الكتاب صديق وفيّ', level: 'easy' },
    { text: 'نلعب معاً ونجمع النقاط', level: 'easy' },
    { text: 'الحكاية تبدأ بسطر واحد', level: 'easy' },
    { text: 'كل يوم نكتشف كلمة جديدة', level: 'easy' },
    { text: 'الطفل القارئ يحب الحكايات الجميلة', level: 'medium' },
    { text: 'في المكتبة نقرأ قصصاً ممتعة كل يوم', level: 'medium' },
    { text: 'أصدقاء القراءة يتشاركون القصص الجميلة', level: 'medium' },
    { text: 'فرسان القراءة مكان ممتع للجميع', level: 'medium' },
    { text: 'عندما نفتح كتاباً جديداً نكتشف عالماً مليئاً بالمغامرات', level: 'hard' },
    { text: 'كل حكاية جميلة تبدأ بفكرة صغيرة ثم تكبر بخيالنا', level: 'hard' }
  ];

  const DEFAULT_WORDS = [
    { word: 'كتاب', clue: 'نقرأ فيه الحكايات والقصص', level: 'easy' },
    { word: 'قلم', clue: 'نكتب به على الورقة', level: 'easy' },
    { word: 'نجمة', clue: 'تلمع في السماء ليلاً', level: 'easy' },
    { word: 'صديق', clue: 'من يحبنا ويلعب معنا', level: 'easy' },
    { word: 'حكاية', clue: 'قصة جميلة ترويها لنا', level: 'medium' },
    { word: 'مكتبة', clue: 'مكان تجتمع فيه الكتب', level: 'medium' },
    { word: 'صفحة', clue: 'ورقة من داخل الكتاب', level: 'medium' },
    { word: 'خيال', clue: 'نطير به في عالم القصص', level: 'medium' },
    { word: 'مغامرة', clue: 'رحلة مليئة بالمفاجآت', level: 'hard' },
    { word: 'مؤلف', clue: 'من يكتب الكتب والحكايات', level: 'hard' },
    { word: 'قارئ', clue: 'من يحب القراءة ويتعلّم منها', level: 'hard' },
    { word: 'معرفة', clue: 'ما نكتسبه بالقراءة والتعلّم', level: 'hard' }
  ];


  const ORIGINAL_ART = {
    sentence: { title: 'عالم ورشة الحكايات', art: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="90" cy="62" r="48" fill="#C4A449" fill-opacity="0.12"/>
        <line x1="42" y1="0" x2="42" y2="34" stroke="#B99648" stroke-opacity="0.7"/>
        <path d="M34 34h16l-2 22H36l-2-22Z" fill="#E9C97E" fill-opacity="0.35" stroke="#C4A449"/>
        <circle cx="42" cy="46" r="4" fill="#F4D78D"/>
        <path d="M36 92c22-10 44-9 54 2v28c-10-11-32-12-54-2V92Z" fill="#FDF6E3" stroke="#D4B67C" stroke-width="1.4"/>
        <path d="M144 92c-22-10-44-9-54 2v28c10-11 32-12 54-2V92Z" fill="#F8EED5" stroke="#D4B67C" stroke-width="1.4"/>
        <path d="M32 96c22-10 46-9 58 2v30c-12-11-36-12-58-2V96Z" fill="#C8954E"/>
        <path d="M148 96c-22-10-46-9-58 2v30c12-11 36-12 58-2V96Z" fill="#B98541"/>
        <g stroke="#D6C39C" stroke-width="1.7" stroke-linecap="round">
          <path d="M44 104c12-5 25-5 35 1M44 112c12-5 25-5 35 1"/>
          <path d="M101 105c12-6 25-6 35-1M101 113c12-6 25-6 35-1"/>
        </g>
        <text x="104" y="34" font-family="Amiri, serif" font-size="17" font-weight="700" fill="#C4A449" transform="rotate(10 104 34)">حكاية</text>
        <text x="62" y="32" font-family="Amiri, serif" font-size="15" font-weight="700" fill="#35746C" transform="rotate(-10 62 32)">كلمة</text>
        <path d="M132 54l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7Z" fill="#E4C77B"/>
        <circle cx="150" cy="26" r="2" fill="#E4C77B"/>
        <circle cx="72" cy="16" r="1.8" fill="#E4C77B"/>
      </svg>` },
    'word-order': { title: 'عالم حديقة الحروف', art: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="138" cy="30" r="16" fill="#E9D98A" fill-opacity="0.55"/>
        <path d="M16 108h148" stroke="#8EB274" stroke-width="3" stroke-linecap="round"/>
        <path d="M90 108V64" stroke="#4A7A46" stroke-width="3" stroke-linecap="round"/>
        <path d="M90 82C90 66 103 56 118 56c0 14-10 26-28 26Z" fill="#A5CC8C" stroke="#4A7A46" stroke-width="1.5"/>
        <path d="M90 90C90 77 80 67 66 67c0 12 8 23 24 23Z" fill="#C4DEAA" stroke="#4A7A46" stroke-width="1.5"/>
        <g font-family="Amiri, serif" font-weight="700" font-size="19" fill="#2E5B36">
          <text x="36" y="70" transform="rotate(-12 36 70)">ك</text>
          <text x="126" y="92" transform="rotate(10 126 92)">ت</text>
          <text x="66" y="38" transform="rotate(8 66 38)">ا</text>
          <text x="136" y="62" transform="rotate(-8 136 62)">ب</text>
        </g>
        <path d="M54 50l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#E9D98A"/>
      </svg>` },
    'letter-catch': { title: 'عالم سماء الحروف', art: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="128" cy="34" r="18" fill="#F0D794" fill-opacity="0.9"/>
        <circle cx="135" cy="30" r="15" fill="#1B4A5A"/>
        <path d="M44 16l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7Z" fill="#F0D794"/>
        <circle cx="88" cy="24" r="2" fill="#F0D794"/>
        <circle cx="158" cy="74" r="2" fill="#F0D794"/>
        <g font-family="Amiri, serif" font-weight="700" font-size="20" fill="#FFF9EA">
          <rect x="30" y="54" width="34" height="34" rx="9" fill="#F0D794" fill-opacity="0.25" stroke="#F0D794"/>
          <text x="47" y="79" text-anchor="middle">ك</text>
          <rect x="78" y="78" width="34" height="34" rx="9" fill="#F0D794" fill-opacity="0.25" stroke="#F0D794"/>
          <text x="95" y="103" text-anchor="middle">ت</text>
          <rect x="122" y="58" width="34" height="34" rx="9" fill="#F0D794" fill-opacity="0.25" stroke="#F0D794"/>
          <text x="139" y="83" text-anchor="middle">ا</text>
        </g>
      </svg>` }
  };

  Object.assign(ORIGINAL_ART, {
    memory: { title: 'عالم خزانة البطاقات', art: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="rotate(-9 62 60)"><rect x="36" y="26" width="48" height="66" rx="7" fill="#FFFDF8" stroke="#B79BC0" stroke-width="1.5"/><text x="60" y="70" text-anchor="middle" font-family="Amiri, serif" font-size="24" fill="#4A3350">ك</text></g>
        <g transform="rotate(6 104 58)"><rect x="80" y="22" width="48" height="66" rx="7" fill="#FFFDF8" stroke="#B79BC0" stroke-width="1.5"/><text x="104" y="66" text-anchor="middle" font-family="Amiri, serif" font-size="24" fill="#4A3350">م</text></g>
        <rect x="118" y="48" width="42" height="60" rx="7" fill="#F3EAF6" stroke="#B79BC0" stroke-width="1.5" transform="rotate(14 139 78)"/>
        <circle cx="150" cy="26" r="3" fill="#C4A449"/>
        <path d="M32 108h116" stroke="#C9B6D2" stroke-width="2" stroke-linecap="round"/>
      </svg>` },
    synonyms: { title: 'عالم معاني الكلمات', art: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="42" width="58" height="44" rx="10" fill="#FFFDF6" stroke="#D7A07A" stroke-width="1.6"/>
        <text x="49" y="72" text-anchor="middle" font-family="Amiri, serif" font-size="20" fill="#6B3B2A">كبير</text>
        <text x="90" y="72" text-anchor="middle" font-family="Cairo, sans-serif" font-size="20" fill="#B4563F">=</text>
        <rect x="102" y="42" width="58" height="44" rx="10" fill="#FFFDF6" stroke="#D7A07A" stroke-width="1.6"/>
        <text x="131" y="72" text-anchor="middle" font-family="Amiri, serif" font-size="20" fill="#6B3B2A">ضخم</text>
        <path d="M30 100h120" stroke="#E6C8B8" stroke-width="2" stroke-linecap="round"/>
        <path d="M90 22l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7Z" fill="#C4A449"/>
      </svg>` },
    speed: { title: 'عالم برج الساعة', art: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="132" cy="36" r="21" fill="#F4ECD2" stroke="#C4A449" stroke-width="1.6"/>
        <path d="M132 23v13l9 5" stroke="#173e34" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 82c20-9 40-8 54 3v28c-14-11-34-12-54-3V82Z" fill="#FDF6E3" stroke="#D4B67C" stroke-width="1.5"/>
        <path d="M150 82c-20-9-40-8-54 3v28c14-11 34-12 54-3V82Z" fill="#F8EED5" stroke="#D4B67C" stroke-width="1.5"/>
        <g stroke="#D6C39C" stroke-width="1.7" stroke-linecap="round"><path d="M40 94c14-6 28-5 38 2M40 104c14-6 28-5 38 2M104 96c14-7 28-8 38-2M104 106c14-7 28-8 38-2"/></g>
        <path d="M90 40l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7Z" fill="#C4A449" fill-opacity="0.8"/>
      </svg>` }
  });

  const DAYS = DAY_TITLES.length;

  /* كل مسابقة تُفتح في «عالم» خاص بها، داخل هوية جليس: أخضر هادئ، عاجي، ذهبي. */
  const ROOMS = {
    'sentence-builder': {key:'workshop', name:'عالم ورشة الحكايات', motto:'هنا تُرتَّب الكلمات حتى تصبح جملة كاملة.'},
    'word-order': {key:'garden', name:'عالم حديقة الحروف', motto:'حروف مبعثرة، ورتّبها لتعود الكلمة.'},
    'letter-catch': {key:'sky', name:'عالم سماء الحروف', motto:'حروف تلمع في السماء، واختر الصحيح منها.'},
    'memory': {key:'cards', name:'عالم خزانة البطاقات', motto:'اقلب البطاقات واعثر على الزوج المتطابق.'},
    'synonyms': {key:'meanings', name:'عالم معاني الكلمات', motto:'كلمتان بمعنى واحد، اعرفها من أول نظرة.'},
    'speed': {key:'clock', name:'عالم برج الساعة', motto:'اقرأ بصوت واضح، والوقت يمشي معك.'}
  };
  const roomFor = id => {
    const base = ROOMS[id] || {key:'main', name:'عالم المسابقات', motto:'مسابقة يديرها المشرف مع المجموعات.'};
    return {...base, ...(WORLDS[base.key] || WORLDS.main)};
  };
  /* كل عالم: خلفية مرسومة ونبرة خاصة، داخل هوية جليس الهادئة. */
  const WORLDS = {
    workshop: {
      kicker: 'العالم الأول · الورشة',
      line: 'طاولة خشب، أوراق صغيرة، وكلمات تنتظر من يرتبها.',
      scene: `<svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="1080" cy="40" r="240" fill="#f1dfae" opacity=".45"/>
        <circle cx="90" cy="610" r="210" fill="#efe0bd" opacity=".5"/>
        <g stroke="#e2d0a8" stroke-width="1" opacity=".8">
          <path d="M0 110h1200M0 220h1200M0 330h1200M0 440h1200M0 550h1200"/>
        </g>
        <g stroke="#9a7a36" stroke-width="3" fill="none" opacity=".42" stroke-linecap="round">
          <path d="M150 0v70"/><path d="M150 70h46l-7 26h-32z" fill="#e3c98c"/>
          <path d="M238 0v52"/><path d="M214 52h48v14h-48z" fill="#e3c98c"/>
          <path d="M1052 0v86"/><path d="M1026 86c0-15 12-26 26-26s26 11 26 26v10h-52z" fill="#e3c98c"/>
        </g>
        <g opacity=".55">
          <rect x="868" y="462" width="238" height="52" rx="5" fill="#fffdf6" stroke="#dcc79a"/>
          <rect x="896" y="480" width="128" height="4" rx="2" fill="#c9ae74"/>
          <rect x="896" y="493" width="84" height="4" rx="2" fill="#dcc79a"/>
          <g transform="rotate(-5 730 556)"><rect x="620" y="532" width="196" height="44" rx="5" fill="#fffdf6" stroke="#dcc79a"/><rect x="644" y="548" width="104" height="4" rx="2" fill="#c9ae74"/></g>
        </g>
        <g fill="#c9a961" opacity=".55"><circle cx="330" cy="150" r="3"/><circle cx="540" cy="96" r="2"/><circle cx="782" cy="196" r="3"/><circle cx="980" cy="330" r="2"/><circle cx="430" cy="520" r="2.5"/></g>
      </svg>`
    },
    garden: {
      kicker: 'العالم الثاني · الحديقة',
      line: 'حروف سقطت بين الأوراق، ومن يرتبها تصير كلمة.',
      scene: `<svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="170" cy="70" r="160" fill="#e4eed2" opacity=".9"/>
        <g fill="#cfe0bd" opacity=".8"><path d="M0 620c0-130 76-206 206-216-10 130-86 206-206 216Z"/><path d="M1200 0c0 130-76 206-206 216 10-130 86-206 206-216Z"/></g>
        <g fill="#bcd3a6" opacity=".5"><path d="M0 0c130 0 206 76 216 206C86 196 10 130 0 0Z"/><path d="M1200 620c-130 0-206-76-216-206 130 10 206 86 216 206Z"/></g>
        <g fill="#a8c48e" opacity=".45">
          <circle cx="120" cy="180" r="3"/><circle cx="180" cy="180" r="3"/><circle cx="240" cy="180" r="3"/>
          <circle cx="120" cy="240" r="3"/><circle cx="180" cy="240" r="3"/><circle cx="240" cy="240" r="3"/>
          <circle cx="960" cy="400" r="3"/><circle cx="1020" cy="400" r="3"/><circle cx="1080" cy="400" r="3"/>
          <circle cx="960" cy="460" r="3"/><circle cx="1020" cy="460" r="3"/><circle cx="1080" cy="460" r="3"/>
        </g>
        <g stroke="#8fae72" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round">
          <path d="M70 620c10-44 10-66 0-98"/><path d="M104 620c14-38 16-60 8-86"/><path d="M140 620c10-30 8-50 0-70"/>
          <path d="M1100 620c-10-44-10-66 0-98"/><path d="M1066 620c-14-38-16-60-8-86"/>
        </g>
        <g opacity=".5" fill="#c9a961"><path d="M900 170c18-16 40-16 58 0-18 16-40 16-58 0Zm29-9c-4 22-4 38 0 56" stroke="#c9a961" stroke-width="1.6" fill="none"/></g>
      </svg>`
    },
    sky: {
      kicker: 'العالم الثالث · السماء',
      line: 'سماء واسعة، حروف تلمع، واختيار واحد صحيح.',
      scene: `<svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="1010" cy="110" r="64" fill="#f2e6bd" opacity=".95"/><circle cx="1040" cy="96" r="58" fill="#e8f1f4"/>
        <g fill="#ffffff" opacity=".8">
          <ellipse cx="250" cy="118" rx="98" ry="34"/><ellipse cx="312" cy="102" rx="62" ry="26"/>
          <ellipse cx="880" cy="522" rx="124" ry="36"/><ellipse cx="816" cy="538" rx="72" ry="26"/>
        </g>
        <g stroke="#9dbfcc" stroke-width="1.4" fill="none" opacity=".55"><path d="M140 300 260 258 344 320 470 276"/></g>
        <g fill="#9dbfcc" opacity=".8"><circle cx="140" cy="300" r="4"/><circle cx="260" cy="258" r="3"/><circle cx="344" cy="320" r="3.5"/><circle cx="470" cy="276" r="4"/></g>
        <g font-family="Amiri, serif" font-size="30" fill="#1b4a5a" opacity=".3" text-anchor="middle">
          <rect x="1004" y="330" width="58" height="58" rx="15" fill="#ffffff" stroke="#c3d8e0"/><text x="1033" y="369">ك</text>
          <rect x="1078" y="386" width="58" height="58" rx="15" fill="#ffffff" stroke="#c3d8e0"/><text x="1107" y="425">ت</text>
          <rect x="1000" y="446" width="58" height="58" rx="15" fill="#ffffff" stroke="#c3d8e0"/><text x="1029" y="485">ا</text>
        </g>
        <g fill="#f0d794" opacity=".9"><path d="M120 470l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7Z"/><path d="M560 120l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2 2-5.5Z"/></g>
      </svg>`
    },
    cards: {
      kicker: 'العالم الرابع · الخزانة',
      line: 'بطاقات مقلوبة، وذاكرة تنتبه للزوج المتطابق.',
      scene: `<svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="140" cy="90" r="180" fill="#e9dfee" opacity=".85"/>
        <circle cx="1090" cy="560" r="200" fill="#ece2f0" opacity=".7"/>
        <g opacity=".5" fill="none" stroke="#d9cbe0" stroke-width="1">
          <path d="M60 60h1200M60 140h1200M60 220h1200M60 300h1200M60 380h1200M60 460h1200M60 540h1200"/>
        </g>
        <g transform="translate(940 380)" opacity=".45">
          <g transform="rotate(-16)"><rect width="120" height="168" rx="12" fill="#fff" stroke="#c9b6d2"/></g>
          <g transform="rotate(-4) translate(40 6)"><rect width="120" height="168" rx="12" fill="#fff" stroke="#c9b6d2"/><text x="60" y="96" text-anchor="middle" font-family="Amiri, serif" font-size="38" fill="#4a3350">م</text></g>
          <g transform="rotate(8) translate(80 14)"><rect width="120" height="168" rx="12" fill="#fff" stroke="#c9b6d2"/></g>
        </g>
        <g opacity=".5"><rect x="80" y="470" width="180" height="110" rx="12" fill="#fffdf8" stroke="#d9cbe0"/><rect x="104" y="500" width="90" height="5" rx="2.5" fill="#cbb9d4"/><rect x="104" y="518" width="130" height="5" rx="2.5" fill="#ded2e4"/><rect x="104" y="536" width="70" height="5" rx="2.5" fill="#ded2e4"/></g>
        <g fill="#c9a961" opacity=".5"><circle cx="620" cy="80" r="3"/><circle cx="760" cy="150" r="2"/><circle cx="500" cy="200" r="2.5"/></g>
      </svg>`
    },
    meanings: {
      kicker: 'العالم الخامس · بيت المعاني',
      line: 'رفوف وكتب، وكلمتان تلتقيان على معنى واحد.',
      scene: `<svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="150" cy="80" r="170" fill="#f3ded2" opacity=".8"/>
        <g fill="none" stroke="#e6c8b8" stroke-width="1.4" opacity=".9">
          <path d="M120 620V300a90 90 0 0 1 180 0v320"/>
          <path d="M420 620V330a80 80 0 0 1 160 0v290"/>
          <path d="M900 620V300a90 90 0 0 1 180 0v320"/>
        </g>
        <g opacity=".55" stroke="#b9825f" fill="none">
          <path d="M60 190h1080"/><path d="M60 360h1080"/>
        </g>
        <g opacity=".6">
          <rect x="80" y="150" width="22" height="40" rx="3" fill="#d9a87f"/><rect x="106" y="158" width="18" height="32" rx="3" fill="#c98f66"/><rect x="128" y="146" width="26" height="44" rx="3" fill="#e0b992"/>
          <rect x="180" y="154" width="20" height="36" rx="3" fill="#c98f66"/><rect x="204" y="148" width="24" height="42" rx="3" fill="#d9a87f"/>
          <rect x="980" y="322" width="24" height="38" rx="3" fill="#c98f66"/><rect x="1008" y="330" width="18" height="30" rx="3" fill="#d9a87f"/>
        </g>
        <g opacity=".5" stroke="#a96f4c" stroke-width="2" fill="none"><path d="M600 0v54"/><circle cx="600" cy="78" r="24" fill="#f0cf9f"/></g>
      </svg>`
    },
    clock: {
      kicker: 'العالم السادس · برج الساعة',
      line: 'وقت يمشي، وقراءة واضحة تسبقه.',
      scene: `<svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="1010" cy="120" r="210" fill="#dfe9dd" opacity=".9"/>
        <g fill="none" stroke="#c3d3c2" stroke-width="1.2" opacity=".9">
          <circle cx="1010" cy="120" r="150"/><circle cx="1010" cy="120" r="112"/><circle cx="1010" cy="120" r="74"/>
        </g>
        <g stroke="#9db09c" stroke-width="2" opacity=".8">
          <path d="M1010 14v22M1010 204v22M904 120h22M1094 120h22"/>
        </g>
        <g stroke="#1a4a3c" stroke-width="3" stroke-linecap="round" opacity=".55">
          <path d="M1010 120V70"/><path d="M1010 120l34 26"/>
        </g>
        <g fill="#1a4a3c" opacity=".5"><circle cx="1010" cy="120" r="5"/></g>
        <g fill="none" stroke="#c3d3c2" stroke-width="1.2" opacity=".7"><circle cx="170" cy="500" r="120"/><circle cx="170" cy="500" r="82"/></g>
        <g stroke="#9db09c" stroke-width="2" opacity=".6"><path d="M170 380v16M170 604v-16M50 500h16M274 500h16"/></g>
        <g font-family="Cairo, sans-serif" font-size="15" fill="#3d5a4f" opacity=".45" text-anchor="middle"><text x="1010" y="46">12</text><text x="1092" y="126">3</text><text x="1010" y="200">6</text><text x="928" y="126">9</text></g>
        <g fill="#c9a961" opacity=".55"><circle cx="620" cy="90" r="3"/><circle cx="760" cy="330" r="2.5"/><circle cx="470" cy="250" r="2"/></g>
      </svg>`
    },
    main: {
      kicker: 'عالم من عوالم فرسان القراءة',
      line: 'مسابقة يديرها المشرف مع المجموعات.',
      scene: `<svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="1080" cy="60" r="220" fill="#e3ecda" opacity=".9"/>
        <circle cx="110" cy="590" r="200" fill="#e6eeda" opacity=".8"/>
      </svg>`
    }
  };
  const LEVELS = ['الأول', 'الثاني', 'الثالث'];
  const OLD_LEVELS = ['easy', 'medium', 'hard'];
  const STORAGE = 'kid_reader_club_state_v1';
  const LOCK = 'kid_reader_club_supervisor_v1';
  const SECTIONS = {interactive:'المسابقات التفاعلية',reading:'المسابقات القرائية',individual:'القراءة الفردية',achievement:'ملف الإنجاز'};
  const READING = [
    {key:'story', name:'قراءة القصة', icon:'book', note:'اقرؤوا القصة معًا، وانتبهوا للشخصيات والأحداث.'},
    {key:'questions', name:'الإجابة عن الأسئلة', icon:'quiz', note:'ارجعوا إلى القصة وناقشوا الإجابات مع مجموعتكم.'},
    {key:'retell', name:'القصة بأسلوبك', icon:'pen', note:'أعيدوا رواية القصة بكلماتكم مع ترتيب أحداثها.'}
  ];
  const GAMES = [
    {id:'sentence-builder', type:'sentence', title:'تركيب الجمل', desc:'رتّب الكلمات لتعود الجملة إلى سطرها.', icon:'pen', mood:'sand', bank:'sentences', duration:90, points:5},
    {id:'word-order', type:'word-order', title:'رتّب الحروف', desc:'اقرأ اللغز ورتّب الحروف لتكتمل الكلمة.', icon:'leaf', mood:'leaf', bank:'words', duration:75, points:5},
    {id:'letter-catch', type:'letter-catch', title:'التقط الحروف', desc:'اختر من الحروف العشرة وأكمل المربعات الناقصة.', icon:'star', mood:'sky', bank:'words', duration:60, points:5},
    {id:'memory', type:'memory', title:'لعبة الذاكرة', desc:'اقلب البطاقات واعثر على أزواج الكلمات المتطابقة.', icon:'cards', mood:'plum', bank:'memory', duration:90, points:5},
    {id:'synonyms', type:'synonyms', title:'مسابقة المرادفات', desc:'اختر الكلمة الأقرب في المعنى.', icon:'quiz', mood:'sand', bank:'synonyms', duration:60, points:5},
    {id:'speed', type:'speed', title:'مسابقة أسرع قراءة', desc:'اقرؤوا النص بصوت مسموع. يقيس المشرف الوقت والدقة.', icon:'timer', mood:'leaf', bank:'passages', duration:60, points:5}
  ];
  const GAME_BY_ID = Object.fromEntries(GAMES.map(g => [g.id, g]));
  const BANKS = {
    sentences: {name:'تركيب الجمل', fields:[['text','الجملة']], defaults:DEFAULT_SENTENCES},
    words: {name:'بنك الحروف المشترك', fields:[['word','الكلمة'],['clue','اللغز أو الوصف']], defaults:DEFAULT_WORDS},
    memory: {name:'الذاكرة', fields:[['text','كلمات الجولة (4 إلى 8، افصل بينها بفاصلة)']], defaults:[
      {text:'كتاب، قمر، باب، نجم',level:'easy'}, {text:'قلم، شمس، بيت، زهرة',level:'easy'}, {text:'حصان، غيمة، مطر، شجرة',level:'easy'},
      {text:'مكتبة، حكاية، مركب، صديق، صفحة',level:'medium'}, {text:'حديقة، طائر، فراشة، جدول، بذرة',level:'medium'},
      {text:'مغامرة، مخطوطة، اكتشاف، رواية، معرفة، مدينة',level:'hard'}, {text:'مجرة، محيط، متحف، أسطورة، جزيرة، خريطة',level:'hard'}]},
    synonyms: {name:'المرادفات', fields:[['word','الكلمة'],['answer','المرادف الصحيح'],['choices','إجابتان بديلتان على الأقل، مفصولتان بفاصلة']], defaults:[
      {word:'فرِح',answer:'سعيد',choices:'حزين، خائف، هادئ',level:'easy'}, {word:'سريع',answer:'عاجل',choices:'بطيء، ثقيل، قصير',level:'easy'},
      {word:'صديق',answer:'رفيق',choices:'ضيف، جار، تلميذ',level:'easy'}, {word:'واسع',answer:'فسيح',choices:'ضيّق، عالٍ، قريب',level:'medium'},
      {word:'أنجز',answer:'أتمّ',choices:'أجّل، نسي، بدأ',level:'medium'}, {word:'اقترب',answer:'دنا',choices:'ابتعد، لبث، غاب',level:'medium'},
      {word:'تأمّل',answer:'تدبّر',choices:'تجاهل، تعجّل، تراجع',level:'hard'}, {word:'ازدهر',answer:'نما',choices:'تلاشى، هبط، تعثّر',level:'hard'},
      {word:'يزخر',answer:'يمتلئ',choices:'ينقص، ينتهي، يهدأ',level:'hard'}]},
    passages: {name:'نصوص أسرع قراءة', fields:[['text','النص المقروء']], defaults:[
      {text:'فتحت ريم كتابًا صغيرًا. قرأت فيه قصة عن عصفور عاد إلى عشه قبل المطر. ثم حدّثت صديقتها عما قرأت.',level:'easy'},
      {text:'خرج سالم إلى الحديقة. سقى شجرة صغيرة وجلس تحتها يقرأ. عاد بعد أسبوع فوجد على أغصانها أوراقًا جديدة.',level:'easy'},
      {text:'في آخر المكتبة ركن صغير يطل على حديقة المدرسة. جلست هند هناك تقرأ قصة عجيبة، ثم لاحظت عصفورًا يبني عشّه غصنًا غصنًا. فكّرت أن الصبر يجمع الأشياء الصغيرة حتى تصبح شيئًا كبيرًا.',level:'medium'},
      {text:'رسم مازن خريطة بسيطة للحي، ووضع عليها علامة عند كل مكان يحب زيارته. حين وصل إلى المكتبة وجدها تستقبل الأطفال لحكاية جديدة، فعاد في المساء ومعه قصة يقرؤها لأخته.',level:'medium'},
      {text:'لم يكن في الصندوق كنز من ذهب، بل رسائل كتبها أطفال الحي قبل سنوات. وصف بعضهم الألعاب التي جمعَتهم، وكتب آخرون أسماء الكتب التي تبادلوها في المكتبة. قرأت ليلى الرسائل، ثم اقترحت على أصدقائها أن يضيفوا رسالة جديدة تحكي عن يومهم.',level:'hard'},
      {text:'وجد فهد في دفتر الرحلات خريطة ناقصة. لم يَرَ على الخريطة سوى طريق ينتهي بشجرة كبيرة وسهم يشير إلى الشمال. اقترح على أصدقائه المقارنة بين الوصف وما يرونه في الطريق، فاكتشفوا عند المنعطف جسرًا صغيرًا لم يرسمه صاحب الخريطة.',level:'hard'}]}
  };
  const ICONS = {
    book:'<path d="M12 6c-3-2.2-6-2.4-9-1v13c3-1.4 6-1.2 9 1 3-2.2 6-2.4 9-1V5c-3-1.4-6-1.2-9 1Zm0 0v13M6 8h3m-3 3h3m6-3h3m-3 3h3"/>',
    games:'<path d="M6 8h12a4 4 0 0 1 4 4l-1 4a2.2 2.2 0 0 1-3.8 1l-2.3-2.2H9.1L6.8 17A2.2 2.2 0 0 1 3 16l-1-4a4 4 0 0 1 4-4Zm2 1.8v5m-2.5-2.5h5m6-.9h.1m2 2.1h.1"/>',
    quiz:'<path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3.5 4.6a2.7 2.7 0 0 1 5.2.8c0 2-2.7 2-2.7 3.8m0 3h.01"/>',
    pen:'<path d="m15.4 5.6 3 3M5 15.7 15.9 4.8a2.1 2.1 0 0 1 3 3L8 18.7l-4 1 1-4ZM12 20h8"/>',
    trophy:'<path d="M8 4h8v6.8a4 4 0 1 1-8 0V4Zm0 2H4v2.7a3 3 0 0 0 4 2.9m8-5.6h4v2.7a3 3 0 0 1-4 2.9M12 15v5m-4 0h8"/>',
    calendar:'<path d="M5 6h14a2 2 0 0 1 2 2v11H3V8a2 2 0 0 1 2-2Zm3-2v4m8-4v4M3 10h18m-13 4h3m2 0h3"/>',
    file:'<path d="M6 3h8l4 4v14H6V3Zm7 0v5h5m-9 5h6m-6 4h6"/>',
    star:'<path d="m12 3 2.6 5.7 6.2.7-4.6 4.2 1.3 6.2-5.5-3.1-5.5 3.1 1.3-6.2L3.2 9.4l6.2-.7L12 3Z"/>',
    cards:'<path d="m4 7 8-3 4 12-8 3L4 7Zm11-1h5v14h-8v-2m-3.1-8.2 2.2 1.15m-1.7-1.55-1.15 2.2"/>',
    leaf:'<path d="M12 21v-6m0 2c-5 0-8-2.5-8-7 5 0 8 2.5 8 7Zm0-2c0-5.8 2.5-9 8-10 0 6-3 9-8 10Z"/>',
    timer:'<path d="M10 3h4m-2 0v3m5.5 1.5 1-1M12 10v4l2 1m5-1a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>',
    back:'<path d="M4 12h16m-6-6 6 6-6 6"/>'
  };
  const HOME = [
    ['program','التعريف بالبرنامج','بطاقة البرنامج وأيامه','book','leaf'],
    ['interactive',SECTIONS.interactive,'ألغاز وألعاب وتحدّيات','games','sand'],
    ['reading',SECTIONS.reading,'اقرأ القصة وناقشها','quiz','sky'],
    ['individual',SECTIONS.individual,'وقت لكل قارئ مع كتابه','pen','plum'],
    ['results','النتائج','ترتيب المجموعات ودرجاتها','trophy','gold']
  ];
  const POINT_KEYS = ['interactive','story','questions','retell','individual','achievement'];
  const FIXED = POINT_KEYS.slice(1);
  const STRATEGIES = {difficulty:'صعوبة الكلمات',time:'المدة',count:'عدد الأسئلة'};
  const $ = s => document.querySelector(s);
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const num = n => Number(n).toLocaleString('en-US', {useGrouping:false,maximumFractionDigits:2});
  const uid = () => globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2);
  const clamp = (n, min, max, fallback) => n !== '' && n != null && Number.isFinite(Number(n)) ? Math.min(max, Math.max(min, Math.trunc(Number(n)))) : fallback;
  const clean = (n, max=100) => String(n ?? '').trim().slice(0,max);
  const icon = name => `<svg class="club-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  const btn = (label, action, attrs='', cls='btn') => `<button type="button" class="${cls}" data-do="${action}" ${attrs}>${label}</button>`;
  const words = t => t.trim().split(/\s+/u);
  const letters = t => [...t.normalize('NFC').replace(/[\p{Mark}\s]/gu,'')];
  const csv = t => [...new Set(t.split(/[،,]/u).map(w => w.trim()).filter(Boolean))];
  const sum = nums => nums.reduce((a,b) => a+b,0);
  const attr = (k,v) => `data-${k}="${esc(v)}"`;
  const shuffled = list => {
    const copy = [...list];
    for (let i=copy.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [copy[i],copy[j]]=[copy[j],copy[i]]; }
    return copy;
  };
  const group = id => state.groups.find(g => g.id === id);
  const blankScores = () => Object.fromEntries(POINT_KEYS.map(key => [key,0]));
  const readingTotal = g => sum(READING.map(s => g.scores[s.key]));
  const total = g => sum(POINT_KEYS.map(k => g.scores[k]));
  const sorted = () => [...state.groups].sort((a,b)=>total(b)-total(a)||a.name.localeCompare(b.name,'ar'));
  const getStored = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const setStored = (key,value) => { try { localStorage.setItem(key,value); return true; } catch { return false; } };
  const parse = text => { try { return JSON.parse(text); } catch { return null; } };
  const REMOTE_KEY = 'kid_reader_club_script_v1';
  /* رابط سكربت الشيت المعتمد: يكون مربوطًا افتراضيًا على كل جهاز، ويبقى تبويب «الربط» قادرًا على تغييره أو إزالته. */
  const DEFAULT_REMOTE_URL = 'https://script.google.com/macros/s/AKfycbyxtSzUFlFJNCJDgvqT0VNkQljH-VfqlxJbr7u1Bfe7uGPOlHKsy0bLSRQkIRDuAJiq/exec';
  const emptyRemote = () => ({url:DEFAULT_REMOTE_URL,lastSync:0,lastOk:false,message:''});
  let remote = (() => { const raw=parse(getStored(REMOTE_KEY)); return raw&&typeof raw==='object'?{...emptyRemote(),...raw}:emptyRemote(); })();

  function defaults() {
    return {
      version:2,savedAt:0,currentDay:1,settingsUpdatedAt:0,groups:['رواد الحكايات','أصدقاء الكتب','مستكشفو الصفحات','فرسان الكلمات'].map((name,i)=>({id:`group-${i+1}`,name,members:[],scores:blankScores(),updatedAt:0})),
      days:Object.fromEntries(DAY_TITLES.map((title,i)=>[i+1,{title,note:''}])),
      games:GAMES.map(({id,title,desc,duration,points})=>({id,title,desc,duration,points})),
      ...Object.fromEntries(Object.entries(BANKS).map(([k,b])=>[k,(Array.isArray(SEED[k])&&SEED[k].length?SEED[k]:b.defaults).map((entry,i)=>({...entry,level:seedLevel(entry.level),id:`${k}-${i+1}`}))])),
      strategy:'difficulty',times:[125,100,75],counts:[1,2,3],
      questions:(Array.isArray(SEED.questions)?SEED.questions:[]).map((text,i)=>({id:`q-${i+1}`,text})),
      story:clean(SEED.story,12000),history:[],customGames:[],dataVersion:Number(SEED.version)||0,
    };
  }
  function normalize(raw) {
    const out=defaults();
    if (!raw || typeof raw !== 'object') return out;
    out.savedAt=clamp(raw.savedAt,0,Number.MAX_SAFE_INTEGER,0);
    out.settingsUpdatedAt=clamp(raw.settingsUpdatedAt,0,Number.MAX_SAFE_INTEGER,0);
    out.currentDay=clamp(raw.currentDay,1,DAYS,out.currentDay);
    if (Array.isArray(raw.groups)) {
      const seen=new Set();
      out.groups=raw.groups.slice(0,60).map(g=>{
        let id=clean(g?.id)||uid(); if(seen.has(id)) id=uid(); seen.add(id);
        const scores=blankScores();
        POINT_KEYS.forEach(k=>{scores[k]=clamp(g?.scores?.[k],0,999999,k==='interactive'?clamp(g?.points,0,999999,0):0);});
        return {id,name:clean(g?.name,80)||'مجموعة',members:Array.isArray(g?.members)?g.members.slice(0,100).map(m=>clean(m,80)).filter(Boolean):[],scores,updatedAt:clamp(g?.updatedAt,0,Number.MAX_SAFE_INTEGER,0)};
      });
    }
    for (let i=1;i<=DAYS;i++) if(raw.days?.[i]) out.days[i]={title:clean(raw.days[i].title)||out.days[i].title,note:clean(raw.days[i].note,400)};
    if(Array.isArray(raw.games)) {
      const records=raw.games;
      out.games=out.games.map(g=>{
        const old=records.find(r=>r?.id===g.id || (raw.version!==2 && r?.type===GAME_BY_ID[g.id].type));
        if(!old) return g;
        const legacy=raw.version!==2;
        return {...g,title:legacy&&g.id==='letter-catch'?g.title:clean(old.title)||g.title,desc:legacy?g.desc:clean(old.desc,250)||g.desc,duration:clamp(old.duration,1,1800,g.duration),points:clamp(old.points,0,100,g.points)};
      });
    }
    const customs=raw.version===2?raw.customGames:raw.games?.filter?.(r=>r?.type==='custom');
    if(Array.isArray(customs)) {
      const used=new Set(GAMES.map(g=>g.id));
      out.customGames=customs.slice(0,30).map(g=>{
        let id=clean(g?.id)||uid(); if(used.has(id)) id=uid(); used.add(id);
        return {id,title:clean(g?.title)||'مسابقة مضافة',desc:clean(g?.desc??g?.description,250),duration:clamp(g?.duration,1,1800,60),points:clamp(g?.points,0,100,5)};
      });
    }
    Object.entries(BANKS).forEach(([k,b])=>{
      if(!Array.isArray(raw[k])) return;
      const seen=new Set();
      out[k]=raw[k].slice(0,200).filter(v=>v!=null).map(v=>{
        let id=clean(v.id)||uid(); if(seen.has(id)) id=uid(); seen.add(id);
        const item={id,level:seedLevel(v.level),...Object.fromEntries(b.fields.map(([key])=>[key,clean(typeof v==='string'?v:v[key],key==='text'?4000:250)]))};
        return validBank(k,item)?item:null;
      }).filter(Boolean);
    });
    if(Number(SEED.version||0)>Number(out.dataVersion||0)) {
      Object.entries(BANKS).forEach(([k,b])=>{
        const key=b.fields[0][0];
        const have=new Set(out[k].map(v=>v[key]));
        (SEED[k]||[]).forEach((v,i)=>{
          if(have.has(v[key])) return;
          const item={id:`${k}-s${i+1}`,level:seedLevel(v.level),...Object.fromEntries(b.fields.map(([f])=>[f,clean(v[f],f==='text'?4000:250)]))};
          if(validBank(k,item)) {out[k].push(item);have.add(v[key]);}
        });
      });
      if(!out.story) out.story=clean(SEED.story,12000);
      if(!out.questions.length && Array.isArray(SEED.questions)) out.questions=SEED.questions.map((text,i)=>({id:`q-${i+1}`,text:clean(text,500)}));
      out.dataVersion=Number(SEED.version)||0;
    }
    if(Object.hasOwn(STRATEGIES,raw.strategy)) out.strategy=raw.strategy;
    if(Array.isArray(raw.times)) out.times=out.times.map((v,i)=>clamp(raw.times[i],25,300,v));
    if(Array.isArray(raw.counts)) out.counts=out.counts.map((v,i)=>clamp(raw.counts[i],1,12,v));
    out.story=clean(raw.story,12000);
    if(Array.isArray(raw.questions)) out.questions=raw.questions.slice(0,100).filter(v=>v?.text).map(v=>({id:clean(v.id)||uid(),text:clean(v.text,500)}));
    if(Array.isArray(raw.history)) out.history=raw.history.slice(0,300).filter(x=>x?.groupId && Number.isFinite(Number(x.delta))).map(x=>({id:clean(x.id)||uid(),groupId:clean(x.groupId),key:POINT_KEYS.includes(x.key)?x.key:'interactive',delta:clamp(x.delta,-999999,999999,0),reason:clean(x.reason,160),at:clamp(x.at,0,Number.MAX_SAFE_INTEGER,0)}));
    return out;
  }
  const seedLevel = v => OLD_LEVELS[Number(v)-1] || (OLD_LEVELS.includes(v) ? v : 'easy');
  function validBank(k,v) {
    if(k==='words') return /^[\p{Script=Arabic}\p{Mark}]{2,20}$/u.test(v.word) && letters(v.word).length>=2;
    if(k==='sentences') return v.text.length>0 && words(v.text).length>=2 && words(v.text).length<=24;
    if(k==='memory') return csv(v.text).length>=4 && csv(v.text).length<=8 && csv(v.text).every(w=>w.length<=20);
    if(k==='synonyms') return Boolean(v.word&&v.answer&&csv(v.choices).filter(w=>w!==v.answer).length>=2);
    return Boolean(v.text);
  }
  const initStored=parse(getStored(STORAGE));
  const initEmbedded=parse($('#club-embedded-data')?.textContent);
  let state=normalize(initEmbedded && (!initStored || Number(initEmbedded.savedAt)>Number(initStored.savedAt)) ? initEmbedded : initStored);
  const SESSION_KEY='kid_reader_club_session_v1';
  let session=(()=>{const raw=parse(getStored(SESSION_KEY));return raw&&raw.token?raw:null;})();
  let supervisor=Boolean(session&&session.token), lockVerifier=parse(getStored(LOCK)), activeDay=state.currentDay;
  let tab='setup', selectedBank='sentences', readingKey='story', showAchievementScores=false;
  let game=null, clock=null, noticeTimeout=null, documentToken=0, pdfURL=null;
  const route=()=>{
    const h=location.hash.slice(1);
    if(/^play\/[\w-]+$/.test(h)) return h;
    return ['program','interactive','reading','individual','results','achievement'].includes(h)?h:'home';
  };
  const save=(push=true)=> {state.savedAt=Date.now(); if(!setStored(STORAGE,JSON.stringify(state))) notify('لم يُحفظ التعديل في المتصفح. نزّل نسخة احتياطية من لوحة التحكم.');writeLinked();if(push)schedulePush();};
  function notify(text) {
    const el=$('#notice');
    const receiver=document.querySelector('dialog[open]')||(!$('#stage').hidden?$('#stage'):document.body);
    receiver.append(el);el.textContent=text;el.classList.add('visible');
    clearTimeout(noticeTimeout); noticeTimeout=setTimeout(()=>el.classList.remove('visible'),3200);
  }
  function changeScore(id,key,delta,reason) {
    const g=group(id);
    if(!supervisor||!g||!POINT_KEYS.includes(key)||!Number.isSafeInteger(delta)) return 0;
    const applied=clamp(g.scores[key]+delta,0,999999,0)-g.scores[key];
    if(!applied) return 0;
    g.scores[key]+=applied; g.updatedAt=Date.now();
    state.history.unshift({id:uid(),groupId:id,key,delta:applied,reason,at:Date.now()});
    state.history=state.history.slice(0,300); save(); return applied;
  }

  function sectionTitle(title,tag,description,actions='') {
    return `<div class="section-intro"><a class="back-link" href="#home">${icon('back')}<span>الرئيسية</span></a>
      <div class="section-title-row"><div><span class="eyebrow">${tag}</span><h1 tabindex="-1" id="sectionTitle">${title}</h1><p>${description}</p></div>${actions}</div></div>`;
  }
  function render(focus=false) {
    const page=route(), playId=page.startsWith('play/')?page.slice(5):null, inRoom=Boolean(playId);
    document.documentElement.classList.toggle('room-view',inRoom);
    $('.topbar').hidden=inRoom; $('.footer').hidden=inRoom; $('#main-content').hidden=inRoom;
    $('#welcome').hidden=inRoom||page!=='home';
    if(inRoom) {
      if(!game||game.config.id!==playId) { closeGame(); openGame(playId); }
      else applyRoom();
      if(focus) { window.scrollTo(0,0); $('#worldName')?.focus({preventScroll:true}); }
      return;
    }
    closeGame();
    document.title='فرسان القراءة | برنامج قرائي لأبطال المرحلة الابتدائية';
    $('#screen').innerHTML=({home,program,interactive,reading,individual,results,achievement})[page]();
    if(page==='achievement') loadAchievement(); else { ++documentToken; releasePdf(); }
    if(focus) {
      window.scrollTo(0,0);
      $(page==='home'?'#heroTitle':'#sectionTitle')?.focus({preventScroll:true});
    }
  }
  function home() {
    return `<nav class="home-nav" aria-label="أقسام النادي">${HOME.map(([key,title,desc,symbol,mood])=>`<a class="home-card tone-${mood}" href="#${key}">
      <span class="tile-icon">${icon(symbol)}</span><strong>${title}</strong><span>${desc}</span><span class="tile-arrow" aria-hidden="true">‹</span></a>`).join('')}</nav>`;
  }
  function program() {
    const day=state.days[activeDay], slot=SCHEDULE[activeDay-1]||SCHEDULE[0];
    const steps=[['book','نقرأ','نختار كتابًا أو قصة ونخصص وقتًا للقراءة.'],['games','نتشارك ونتنافس','نناقش ما قرأنا ونشارك في أنشطة المجموعات.'],['file','نوثّق ونراجع','نسجل ما أنجزناه ونتابع نتائج المجموعات.']];
    return sectionTitle('التعريف بالبرنامج','برنامج فرسان القراءة','برنامج قرائي للصغار يجمع القراءة الفردية، ومناقشة القصص، والتحديات بين المجموعات.')+
      `<section class="surface content-panel program-card"><h2>بطاقة البرنامج</h2><dl class="program-table">${PROGRAM.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl></section>
      <div class="step-grid">${steps.map(([sym,title,desc],i)=>`<article class="surface step"><span class="tile-icon tone-leaf">${icon(sym)}</span><span class="step-no">0${num(i+1)}</span><h2>${title}</h2><p>${desc}</p></article>`).join('')}</div>
      <section class="surface journey"><div class="section-title-row"><div><h2>أيام الرحلة</h2><p>ثمانية أيام بين الحضور والمتابعة عن بُعد.</p></div><span class="badge">الجلسة ${num(activeDay)} من ${num(DAYS)}</span></div>
      <div class="days" aria-label="أيام الرحلة">${Object.entries(state.days).map(([i,item])=>btn(num(i),'day',`${attr('index',i)} aria-pressed="${Number(i)===activeDay}" aria-label="الجلسة ${num(i)}: ${esc(item.title)}"`,'day')).join('')}</div>
      <div class="day-detail"><span class="tile-icon tone-leaf">${icon('calendar')}</span><div><p class="eyebrow">${esc(slot.week)} · ${esc(slot.day)} · ${esc(slot.mode)}</p><h3>${esc(day.title)}</h3>${day.note?`<p>${esc(day.note)}</p>`:''}</div></div>
      <p class="subtext break-note">بين الأسبوعين: الخميس والجمعة والسبت (7 أيام) للقراءة الحرة وتحديات الواتساب.</p></section>`;
  }
  function levelDescription(i) {
    if(state.strategy==='time') return `${num(state.times[i])}٪ من الوقت الأساسي للمسابقة`;
    if(state.strategy==='count') return `${num(state.counts[i])} من أسئلة أو جولات المسابقة`;
    return ['كلمات ونصوص أقصر ومألوفة','مفردات وتراكيب أكثر تنوعًا','مفردات ونصوص تحتاج إلى قراءة أدق'][i];
  }
  function levelsSummary() {
    return `<div class="levels" aria-label="الفرق بين مستويات التحدي">${LEVELS.map((name,i)=>`<div><strong>المستوى ${name}</strong><span>${levelDescription(i)}</span></div>`).join('')}</div>`;
  }
  function interactive() {
    const cards=[...state.games,...state.customGames].map(g=>{
      const def=GAME_BY_ID[g.id]||{mood:'gold',icon:'star'};
      const themed=ORIGINAL_ART[def.type];
      return `<article class="surface game-tile tone-${def.mood}"><div class="game-art">${themed?themed.art:icon(def.icon)}</div>
        <div class="game-copy"><span class="eyebrow">${esc(roomFor(g.id).name)}</span><h2>${esc(g.title)}</h2><p>${esc(g.desc)}</p>
        <div class="game-meta"><span>${icon('timer')} ${num(g.duration)} ث أساسيًا</span><span>${icon('star')} ${num(g.points)} لكل جولة</span></div>
        ${btn('دخول العالم','open-room',`${attr('href','#play/'+g.id)} aria-label="دخول ${esc(roomFor(g.id).name)}"`,'btn btn-primary')}</div></article>`;
    });
    return sectionTitle(SECTIONS.interactive,'تحدّيات المجموعات','اختَر مسابقة، ثم حدّد مستوى التحدي والمجموعات المشاركة.')+levelsSummary()+`<div class="game-grid">${cards.join('')}</div>`;
  }
  function scoreForm(key) {
    if(!supervisor) return `<div class="read-only-note">${btn('دخول المشرف','admin','','btn btn-secondary btn-small')}<span>إدخال الدرجات متاح للمشرف على جهازه.</span></div>`;
    if(!state.groups.length) return '<p class="empty">أضف مجموعة من لوحة التحكم أولًا.</p>';
    return `<form data-form="section-score" class="score-form"><input type="hidden" name="key" value="${key}">
      ${state.groups.map(g=>`<label class="score-row"><span>${esc(g.name)}</span><span class="sr-only">الدرجة</span><input class="input" type="number" min="0" max="999999" step="1" inputmode="numeric" required name="score" data-id="${esc(g.id)}" value="${g.scores[key]}"></label>`).join('')}
      <button class="btn btn-primary" type="submit">حفظ الدرجات</button></form>`;
  }
  function reading() {
    const step=READING.find(s=>s.key===readingKey);
    let content='';
    if(step.key==='story') content=state.story?`<p class="reading-passage">${esc(state.story)}</p>`:'<p class="empty">لم يُضَف نص القصة بعد. يمكن للمشرف إضافته من لوحة التحكم.</p>';
    if(step.key==='questions') content=state.questions.length?`<ol class="reading-questions">${state.questions.map(q=>`<li>${esc(q.text)}</li>`).join('')}</ol>`:'<p class="empty">لم تُضَف أسئلة القصة بعد.</p>';
    if(step.key==='retell') content='<ul class="retell-tips"><li>من الشخصيات؟ وأين حدثت القصة؟</li><li>ماذا حدث أولًا، ثم ماذا حدث بعده؟</li><li>كيف انتهت القصة؟</li></ul>';
    return sectionTitle(SECTIONS.reading,'من القصة إلى الحكاية','ثلاث خطوات مرتبة: القراءة، ثم النقاش، ثم الرواية بأسلوبكم.')+
      `<div class="step-grid reading-nav" aria-label="مراحل المسابقة القرائية">${READING.map((s,i)=>btn(`<span class="tile-icon tone-sand">${icon(s.icon)}</span><span><small>الخطوة ${num(i+1)}</small><strong>${s.name}</strong></span>`,'reading-step',`${attr('key',s.key)} aria-pressed="${s.key===step.key}"`,'surface step reading-step')).join('')}</div>
      <section class="surface content-panel"><h2>${step.name}</h2><p class="subtext">${step.note}</p>${content}<h3 class="score-heading">درجات المجموعات</h3>${scoreForm(step.key)}</section>`;
  }
  function individual() {
    return sectionTitle(SECTIONS.individual,'بين القارئ وكتابه','يقرأ كل مشارك كتابه المختار. يسجّل المشرف درجة المجموعة بعد مراجعة قراءاتها.')+
      `<section class="surface content-panel"><h2>درجات القراءة الفردية</h2><p class="subtext">تُضاف هذه الدرجات إلى مجموع كل مجموعة في النتائج.</p>${scoreForm('individual')}</section>`;
  }
  function achievement() {
    return sectionTitle(SECTIONS.achievement,'عرض الملف وشرح طريقته','يعرض هذا القسم ملف الإنجاز للمشاركين، وتظهر درجاته ضمن نتائج المجموعات.',
      btn(`${icon('star')} درجات ملف الإنجاز`,'achievement-scores',`aria-expanded="${showAchievementScores}" aria-controls="achievementScores"`,'btn btn-secondary btn-small'))+
      `<section class="surface content-panel"><div class="file-slot" id="documentPreview" aria-live="polite"><span class="tile-icon tone-sand">${icon('file')}</span><p>يجري التحقق من ملف الإنجاز.</p></div></section>
      <section class="surface content-panel" id="achievementScores" ${showAchievementScores?'':'hidden'}><h2>درجات ملف الإنجاز</h2>${showAchievementScores?scoreForm('achievement'):''}</section>`;
  }
  const RESULT_KEYS=[['interactive','المسابقات التفاعلية'],['reading','المسابقات القرائية'],['individual','القراءة الفردية'],['achievement','ملف الإنجاز']];
  const resultValue=(g,key)=>key==='reading'?readingTotal(g):g.scores[key];
  function results() {
    const groups=sorted(), top=groups[0], max=Math.max(1,...groups.map(total));
    const legend=`<ul class="chart-legend">${RESULT_KEYS.map(([key,label])=>`<li><i class="dot dot-${key}" aria-hidden="true"></i>${label}</li>`).join('')}</ul>`;
    const chart=groups.length?`<div class="chart-wrap"><div class="chart" role="img" aria-label="أعمدة نتائج المجموعات">${groups.map(g=>{
      const sum_=total(g);
      return `<div class="chart-col"><span class="chart-total">${num(sum_)}</span><div class="chart-stack" style="height:${Math.max(sum_?5:0,Math.round(sum_/max*100))}%">
        ${RESULT_KEYS.slice().reverse().map(([key,label])=>{const v=resultValue(g,key);return v?`<div class="chart-seg seg-${key}" style="flex:${v} 0 0" title="${esc(label)}: ${num(v)}">${v>=Math.max(3,Math.round(max*0.07))?num(v):''}</div>`:'';}).join('')}
        </div><div class="chart-name"><span class="chart-rank">${num(1+groups.findIndex(x=>total(x)===sum_))}</span><span>${esc(g.name)}</span></div></div>`;
    }).join('')}</div>${legend}</div>`:'';
    const table=groups.length?`<table class="results-table"><caption class="sr-only">درجات المجموعات في كل قسم</caption><thead><tr><th scope="col">المجموعة</th>${RESULT_KEYS.map(([,l])=>`<th scope="col">${l}</th>`).join('')}<th scope="col">المجموع</th></tr></thead><tbody>${groups.map(g=>`<tr><th scope="row">${esc(g.name)}</th>${RESULT_KEYS.map(([k])=>`<td>${num(resultValue(g,k))}</td>`).join('')}<td><strong>${num(total(g))}</strong></td></tr>`).join('')}</tbody></table>`:'';
    return sectionTitle('النتائج','حصيلة الرحلة','أعمدة كل مجموعة: المسابقات التفاعلية والقرائية، والقراءة الفردية، وملف الإنجاز.')+
      (groups.length?`<section class="surface results-panel"><div class="results-head"><div><h2>نتائج المجموعات</h2><p>ارتفاع العمود مجموع درجات المجموعة، وكل جزء فيه لون قسم من الأقسام.</p></div>${top&&total(top)>0?`<span class="badge">${icon('trophy')} أعلى مجموع: ${num(total(top))}</span>`:''}</div>${chart}${table}</section>`:'<p class="surface empty">لا توجد مجموعات بعد.</p>');
  }

  /* احتفال الإجابة الصحيحة: بطاقة قصيرة مع ورق ملوّن، ويُحترم تقليل الحركة. */
  const CONFETTI_COLORS=['#C4A449','#35746C','#B4563F','#E9C97E','#2E5B36'];
  function celebrate(earned,name){
    const host=$('#stageContent'); if(!host) return;
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    host.querySelector('.celebrate')?.remove();
    const layer=document.createElement('div'); layer.className='celebrate'; layer.setAttribute('aria-hidden','true');
    const card=document.createElement('div'); card.className='celebrate-card';
    card.innerHTML=earned==null?`<span class="celebrate-stars">★ ★ ★</span><strong>انتهى التحدّي!</strong><span>أحسنتم جميعًا</span>`
      :`<span class="celebrate-stars">★ ★ ★</span><strong>أحسنتم${name?` يا ${esc(name)}`:''}!</strong><span>+${num(earned)} نقطة</span>`;
    layer.append(card);
    if(!reduced) for(let i=0;i<40;i++){
      const bit=document.createElement('i'); bit.className='confetti';
      bit.style.cssText=`--x:${Math.round(Math.random()*100)}%;--dx:${Math.round((Math.random()-.5)*170)}px;--delay:${(Math.random()*.35).toFixed(2)}s;--dur:${(1.1+Math.random()*.9).toFixed(2)}s;--rot:${Math.round(Math.random()*720-360)}deg;--c:${CONFETTI_COLORS[i%CONFETTI_COLORS.length]}`;
      layer.append(bit);
    }
    host.append(layer);
    setTimeout(()=>layer.remove(),reduced?900:2400);
  }

  function pdfTransaction(mode,value) {
    return new Promise((resolve,reject)=>{
      const request=indexedDB.open('kid_reader_achievement_v1',1);
      request.onupgradeneeded=()=>request.result.createObjectStore('files');
      request.onerror=()=>reject(request.error);
      request.onsuccess=()=>{
        const db=request.result;
        const tx=db.transaction('files',mode==='read'?'readonly':'readwrite');
        const store=tx.objectStore('files');
        const query=mode==='read'?store.get('achievement'):mode==='delete'?store.delete('achievement'):store.put(value,'achievement');
        tx.oncomplete=()=>{db.close();resolve(query.result);};
        tx.onabort=()=>{db.close();reject(tx.error);};
      };
    });
  }
  const validPdf=async file=> file instanceof Blob && file.size>=5 && await file.slice(0,5).text()==='%PDF-';
  function releasePdf(){if(pdfURL) URL.revokeObjectURL(pdfURL); pdfURL=null;}
  async function loadAchievement() {
    const target=$('#documentPreview'), token=++documentToken;
    releasePdf();
    const local=await pdfTransaction('read').catch(()=>null);
    let file=null, publicFile=false;
    if(await validPdf(local?.file)) file=local.file;
    else if(location.protocol!=='file:') {
      try {
        const res=await fetch('./achievement-file.pdf',{cache:'no-cache',signal:AbortSignal.timeout(3500)});
        if(res.ok&&!res.headers.get('Content-Type')?.includes('text/html')) {
          const blob=await res.blob(); if(await validPdf(blob)) {file=blob;publicFile=true;}
        }
      } catch { /* Keep the visible empty state if the document is unavailable. */ }
    }
    if(token!==documentToken||!target?.isConnected) return;
    if(!file) {
      target.innerHTML=`<span class="tile-icon tone-sand">${icon('file')}</span><h2>لم يُرفَع ملف الإنجاز بعد</h2><p>سيظهر الملف هنا بعد إرفاق النسخة المعتمدة.</p>${supervisor?btn('إرفاق ملف على هذا الجهاز','admin-file','','btn btn-secondary btn-small'):''}`;
      return;
    }
    pdfURL=URL.createObjectURL(new Blob([file],{type:'application/pdf'}));
    target.innerHTML=`<div class="pdf-head"><div><h2>ملف الإنجاز</h2><p>${publicFile?'النسخة المرفقة بالموقع':'نسخة محلية · تظهر على هذا المتصفح فقط'}</p></div><a class="btn btn-primary btn-small" href="${publicFile?'./achievement-file.pdf':pdfURL}" target="_blank" rel="noopener">فتح ملف PDF</a></div>
      <iframe title="عرض ملف الإنجاز (PDF)" src="${pdfURL}"></iframe>`;
  }

  /* Game session: one timed turn per team, the same source deck for every team. */
  function openGame(id) {
    const config=[...state.games,...state.customGames].find(g=>g.id===id);
    if(!config) { if(location.hash!=='#interactive') location.hash='#interactive'; return; }
    const def=GAME_BY_ID[id]||{type:'manual',mood:'gold'};
    game={config:{...config},def,level:0,selectionMode:'all',selected:state.groups.slice(0,Math.min(2,state.groups.length)).map(g=>g.id),phase:'setup',operator:supervisor};
    applyRoom(); renderStage();
  }
  /* صفحة العالم: الخلفية والنبرة تتبع المسابقة المفتوحة. */
  function applyRoom() {
    if(!game) return;
    const stage=$('#stage'), room=roomFor(game.config.id), art=ORIGINAL_ART[game.def.type]?.art||icon(game.def.icon||'star');
    stage.dataset.mood=game.def.mood; stage.dataset.room=room.key; stage.dataset.phase=game.phase||'setup';
    $('#stageTitle').textContent=room.name;
    $('#stageTheme').textContent=game.config.title;
    $('#worldName').textContent=room.name;
    $('#worldKicker').textContent=room.kicker||'';
    $('#worldMotto').textContent=room.motto||'';
    $('#worldLine').textContent=room.line||'';
    $('#worldArt').innerHTML=art;
    const scene=$('#worldScene');
    if(scene.dataset.room!==room.key) { scene.innerHTML=room.scene||''; scene.dataset.room=room.key; }
    const pts=Number(game.config.points)||0, ptsWord=pts===1?'نقطة':pts===2?'نقطتان':pts>=3&&pts<=10?'نقاط':'نقطة';
    $('#worldCount').textContent=`${num(state.groups.length)} مجموعات · ${num(game.config.duration)} ثانية لكل مجموعة · ${num(pts)} ${ptsWord} للجولة`;
    stage.hidden=false;
    document.title=`${room.name} · ${BRAND}`;
  }
  /* عمود جانبي على الشاشات الكبيرة: يملأ الفراغ بمعلومات مفيدة للمشرف. */
  function roomAside(){
    if(!game) return;
    const ordered=[...state.groups].sort((a,b)=>total(b)-total(a));
    const facts=[['الوقت',`${num(game.duration||effectiveDuration())} ثانية`],['نقاط الجولة',num(game.config.points)],['بنك الأسئلة',`${num(bankEntries().length)} جولة`]];
    const steps=game.def.type==='manual'
      ? ['حدّد المجموعات المشاركة.','ابدأ الدور وسجّل الدرجة.','انتقل إلى المجموعة التالية.']
      : ['اختر مستوى التحدي المناسب.','حدّد المجموعات المشاركة.','اضغط «ابدأ الآن» واقرأ السؤال.'];
    const standings=ordered.slice(0,4).map((g,i)=>`<li><span class="aside-rank">${num(i+1)}</span><span class="aside-name">${esc(g.name)}</span><strong>${num(total(g))}</strong></li>`).join('');
    const match=game.teams?`<section class="aside-card"><h3>تقدّم هذا التحدّي</h3><ul class="aside-standings">${game.teams.map((t,i)=>`<li><span class="aside-rank">${num(i+1)}</span><span class="aside-name">${esc(group(t.id)?.name||'')}</span><strong>${num(t.earned+t.manual)}</strong></li>`).join('')}</ul></section>`:'';
    const short=s=>{const raw=String(s||'').trim();const cut=clean(raw,64);return raw.length>64?cut.replace(/\s+\S*$/,'')+'…':cut;};
    const sample=bankEntries().slice(0,3).map(e=>short(e.text||e.word||'')).filter(Boolean).map(s=>`<li>${esc(s)}</li>`).join('');
    $('#worldAside').innerHTML=`
      <section class="aside-card"><h3>كيف تُلعب</h3><ol class="aside-steps">${steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></section>
      ${match}
      <section class="aside-card"><h3>قوانين الجولة</h3><ul class="aside-facts">${facts.map(([k,v])=>`<li><span>${esc(k)}</span><strong>${v}</strong></li>`).join('')}</ul></section>
      ${sample?`<section class="aside-card"><h3>من بنك المسابقة</h3><ul class="aside-samples">${sample}</ul><p class="aside-note">نموذج من الأسئلة، وتتغيّر كل جولة.</p></section>`:''}
      <section class="aside-card"><h3>ترتيب المجموعات</h3><ul class="aside-standings">${standings}</ul></section>`;
  }
  function stageContent(markup,focus=null) {
    const el=$('#stageContent'); el.innerHTML=markup;
    if(typeof fitWorldCanvas==='function') requestAnimationFrame(()=>{try{fitWorldCanvas();}catch(e){}});
    if(focus) { window.scrollTo(0,0); el.querySelector(focus)?.focus({preventScroll:true}); }
  }
  function effectiveDuration() {
    return Math.max(1,Math.round(game.config.duration*(state.strategy==='time'?state.times[game.level]/100:1)));
  }
  function bankEntries() {
    if(game.def.type==='manual') return [null];
    const entries=state[game.def.bank];
    return state.strategy==='difficulty'?entries.filter(r=>r.level===OLD_LEVELS[game.level]):entries;
  }
  function itemBudget() {return game.def.type==='manual'?1:state.strategy==='count'?state.counts[game.level]:1;}
  function stageSetup() {
    const n=game.selectionMode==='all'?state.groups.length:game.selected.length;
    const enough=game.selectionMode==='all'?n>0:n>=2&&n<=4;
    const options=bankEntries();
    return `<div class="stage-stack"><p class="stage-description">${esc(game.config.desc)}</p>
      <fieldset class="game-field"><legend>مستوى التحدي</legend><div class="stage-levels">${LEVELS.map((name,i)=>`<label><input type="radio" name="match-level" value="${i}" ${i===game.level?'checked':''}><span><strong>${name}</strong><small>${levelDescription(i)}</small></span></label>`).join('')}</div></fieldset>
      <fieldset class="game-field"><legend>المجموعات المشاركة</legend><div class="mode-row">
        <label><input type="radio" name="selection-mode" value="all" ${game.selectionMode==='all'?'checked':''}> جميع المجموعات (${num(state.groups.length)})</label>
        <label><input type="radio" name="selection-mode" value="custom" ${game.selectionMode==='custom'?'checked':''}> اختيار مجموعتين إلى أربع</label></div>
        ${game.selectionMode==='custom'?`<div class="group-picks">${state.groups.map(g=>`<label><input type="checkbox" name="match-team" value="${esc(g.id)}" ${game.selected.includes(g.id)?'checked':game.selected.length>=4?'disabled':''}> ${esc(g.name)}</label>`).join('')}</div>`:''}
      </fieldset>
      <div class="match-brief"><span>${icon('timer')} ${num(effectiveDuration())} ثانية لكل مجموعة</span><span>${icon('cards')} ${num(itemBudget())} ${itemBudget()===1?'جولة':'جولات'} مختلفة لكل مجموعة</span><span>${icon('star')} ${num(game.config.points)} درجة متاحة لكل جولة</span></div>
      ${!game.operator?'<p class="practice-note">وضع التدريب: لن تُسجّل الدرجات. لتسجيلها، ادخل إلى لوحة التحكم قبل بدء المسابقة.</p>':''}
      ${options.length<itemBudget()?`<p class="practice-note">بنك المسابقة فيه ${num(options.length)} من الجولات المطلوبة. يضيف المشرف المزيد أو يختار مستوى آخر.</p>`:''}
      ${!enough?'<p class="practice-note">حدّد مجموعتين على الأقل، أو اختر جميع المجموعات.</p>':''}
      <div class="button-row">${btn('متابعة','prepare-match',(!enough||options.length<itemBudget())?'disabled':'','btn btn-primary')}</div></div>`;
  }
  /* كل مجموعة تحصل على أسئلة مختلفة: نوزّع البنك بالتناوب بين المجموعات بلا تكرار. */
  function dealDecks(entries,count,teams){
    let pool=shuffled(entries), cursor=0;
    const decks=Array.from({length:teams},()=>[]);
    const next=()=>{
      if(cursor>=pool.length){
        const last=pool[pool.length-1];
        const fresh=shuffled(entries);
        if(fresh.length>1&&last&&fresh[0].id===last.id) fresh.push(fresh.shift());
        pool=fresh; cursor=0;
      }
      return pool[cursor++];
    };
    for(let round=0;round<count;round++) for(let t=0;t<teams;t++) decks[t].push(next());
    return decks;
  }
  function startMatch() {
    const groupIds=game.selectionMode==='all'?state.groups.map(g=>g.id):game.selected.filter(id=>group(id));
    const entries=bankEntries(), count=itemBudget();
    if(!groupIds.length||entries.length<count||(game.selectionMode!=='all'&&(groupIds.length<2||groupIds.length>4))) return;
    const decks=dealDecks(entries,count,groupIds.length);
    game.teams=groupIds.map((id,i)=>({id,earned:0,manual:0,completed:0,errors:0,hints:0,elapsed:0,deck:decks[i]}));
    game.deck=game.teams[0].deck; game.itemIndex=0; game.celebratedStamp='';
    game.duration=effectiveDuration(); game.teamIndex=0; game.phase='ready'; game.message='';
    renderStage('#currentTurn');
  }
  function renderStage(focus=null) {
    if(!game) return;
    $('#stage').dataset.phase=game.phase;
    let content='';
    if(game.phase==='setup') content=stageSetup();
    else if(game.phase==='ready') {
      const team=game.teams[game.teamIndex];
      content=`<section class="turn-ready"><span class="tile-icon">${icon('timer')}</span><p class="eyebrow">المجموعة ${num(game.teamIndex+1)} من ${num(game.teams.length)}</p><h3 tabindex="-1" id="currentTurn">دور ${esc(group(team.id)?.name)}</h3>
        <p>الوقت ${num(game.duration)} ثانية. يبدأ العدّ عند الضغط على «ابدأ الآن».</p>${btn('ابدأ الآن','begin-turn','','btn btn-primary')}</section>`;
    } else if(game.phase==='playing') content=renderPlay();
    else if(game.phase==='turnEnd') {
      const team=game.teams[game.teamIndex];
      content=`<section class="turn-ready"><span class="tile-icon">${icon('trophy')}</span><p class="eyebrow">${game.expired?'انتهى الوقت':'انتهى دور المجموعة'}</p><h3 tabindex="-1" id="currentTurn">${esc(group(team.id)?.name)}</h3>
        <p>${num(team.completed)} من ${num(game.deck.length)} جولات مكتملة، و${num(team.earned+team.manual)} درجة في هذه المسابقة.</p>
        ${btn(game.teamIndex+1<game.teams.length?'المجموعة التالية':'عرض نتيجة المسابقة','next-turn','','btn btn-primary')}</section>`;
    } else content=renderGameFinish();
    stageContent(content,focus); roomAside(); if(game.phase==='playing') updateClock();
  }
  const currentTeam=()=>game.teams[game.teamIndex];
  function beginTurn() {
    if(game.phase!=='ready') return;
    game.deck=currentTeam().deck; game.itemIndex=0; game.celebratedStamp='';
    game.phase='playing'; game.message=''; game.expired=false;
    game.awardNote='';
    game.turnStarts=performance.now(); game.deadline=game.turnStarts+game.duration*1000;
    prepareItem(); renderStage('#roundTitle');
    clearInterval(clock); clock=setInterval(updateClock,125);
  }
  function prepareItem() {
    const entry=game.deck[game.itemIndex], type=game.def.type;
    const rd={entry,available:game.config.points,selected:[],fixed:[],shown:[],matched:[],mismatch:false,locked:false,feedback:'',positive:false};
    if(type==='sentence'||type==='word-order') {
      rd.answer=type==='sentence'?words(entry.text):letters(entry.word);
      const indices=rd.answer.map((_,i)=>i); rd.pool=shuffled(indices);
      if(rd.pool.every((x,i)=>rd.answer[x]===rd.answer[i])) {
        const different=rd.pool.findIndex(i=>rd.answer[i]!==rd.answer[rd.pool[0]]);
        if(different>0) [rd.pool[0],rd.pool[different]]=[rd.pool[different],rd.pool[0]];
      }
    } else if(type==='letter-catch') {
      rd.answer=letters(entry.word);
      const missing=Math.min(rd.answer.length-1,3,Math.max(1,Math.floor(rd.answer.length/2)));
      rd.blanks=shuffled(rd.answer.map((_,i)=>i)).slice(0,missing).sort((a,b)=>a-b);
      rd.revealed=new Set();
      const required=[...new Set(rd.blanks.map(i=>rd.answer[i]))];
      const decoys=shuffled([...new Set(letters('ابتثجحخدذرزسشصضطظعغفقكلمنهويءأإآؤئةى'))].filter(ch=>!required.includes(ch)));
      rd.pool=shuffled([...required,...decoys.slice(0,10-required.length)]);
    } else if(type==='memory') {
      const pairs=csv(entry.text); rd.answer=pairs;
      rd.pool=shuffled(pairs.flatMap((w,i)=>[{w,i},{w,i}]));
    } else if(type==='synonyms') {
      rd.pool=shuffled([entry.answer,...shuffled(csv(entry.choices).filter(w=>w!==entry.answer)).slice(0,3)]);
      rd.eliminated=new Set();
    }
    rd.starts=performance.now(); game.rd=rd;
  }
  /* ===== مشهد كل عالم: رسم خفيف يعطي عمق المكان خلف القطع ===== */
  function playScene(type) {
    const art = {
      sentence: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="600" height="700" fill="#2C1B0E"/>
        <ellipse cx="300" cy="210" rx="340" ry="290" fill="#4A3120" opacity=".55"/>
        <g stroke="#6B4A28" stroke-width="2" opacity=".4"><path d="M0 150h600M0 320h600M0 500h600M0 650h600"/></g>
        <g fill="#E3B45F" opacity=".16"><circle cx="80" cy="90" r="3"/><circle cx="180" cy="60" r="2"/><circle cx="470" cy="300" r="2.5"/><circle cx="110" cy="600" r="2"/><circle cx="520" cy="520" r="3"/></g>
      </svg>`,
      'word-order': `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="600" height="700" fill="#B7D49B"/>
        <ellipse cx="300" cy="140" rx="300" ry="180" fill="#EAF4D8" opacity=".75"/>
        <g fill="#9DBF7E" opacity=".7"><path d="M0 700c0-150 90-230 240-244-12 150-100 230-240 244Z"/><path d="M600 0c0 150-90 230-240 244 12-150 100-230 240-244Z"/></g>
        <g fill="#87A96B" opacity=".5"><circle cx="70" cy="560" r="26"/><circle cx="540" cy="180" r="20"/></g>
        <g fill="#FFF6C9" opacity=".9"><circle cx="120" cy="240" r="4"/><circle cx="470" cy="420" r="4"/><circle cx="300" cy="620" r="3"/></g>
      </svg>`,
      'letter-catch': `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="600" height="700" fill="#5FB0CC"/>
        <ellipse cx="120" cy="110" rx="200" ry="120" fill="#BFE6F0" opacity=".6"/>
        <ellipse cx="470" cy="520" rx="220" ry="130" fill="#BFE6F0" opacity=".45"/>
        <g fill="#FFFFFF" opacity=".65"><ellipse cx="180" cy="200" rx="90" ry="30"/><ellipse cx="450" cy="120" rx="70" ry="24"/><ellipse cx="380" cy="600" rx="110" ry="30"/></g>
        <circle cx="520" cy="70" r="46" fill="#FFF3C4" opacity=".9"/>
      </svg>`,
      memory: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="600" height="700" fill="#241708"/>
        <ellipse cx="300" cy="200" rx="330" ry="270" fill="#4A3120" opacity=".55"/>
        <g stroke="#6B4A28" stroke-width="2" opacity=".45"><path d="M0 120h600M0 240h600M0 360h600M0 480h600M0 600h600"/></g>
        <g fill="#E8B563" opacity=".2"><circle cx="300" cy="60" r="60"/><circle cx="300" cy="60" r="26"/></g>
        <g fill="#E8B563" opacity=".18"><circle cx="90" cy="330" r="3"/><circle cx="500" cy="260" r="2.5"/><circle cx="150" cy="600" r="2"/></g>
      </svg>`,
      synonyms: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="600" height="700" fill="#B06A45"/>
        <ellipse cx="300" cy="120" rx="340" ry="200" fill="#E0A277" opacity=".55"/>
        <g fill="#8C4A2C" opacity=".45"><path d="M0 700c60-90 120-120 220-126v126Z"/><path d="M600 700c-60-90-120-120-220-126v126Z"/></g>
        <g stroke="#FFE3C6" stroke-width="2" opacity=".25"><path d="M0 300h600M0 460h600"/></g>
        <g fill="#FFE3C6" opacity=".3"><circle cx="120" cy="180" r="3"/><circle cx="470" cy="240" r="2.5"/><circle cx="300" cy="640" r="3"/></g>
      </svg>`,
      clock: `<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="600" height="700" fill="#123039"/>
        <path d="M60 330a240 240 0 0 1 480 0v370H60Z" fill="#0F2A33" opacity=".7"/>
        <ellipse cx="300" cy="240" rx="300" ry="240" fill="#FFD79A" opacity=".1"/>
        <g fill="none" stroke="#2A5A66" stroke-width="2" opacity=".55"><circle cx="70" cy="560" r="42" stroke-dasharray="7 8"/><circle cx="530" cy="520" r="30" stroke-dasharray="6 7"/></g>
        <g fill="#E3B45F" opacity=".2"><circle cx="300" cy="90" r="3"/><circle cx="140" cy="200" r="2"/><circle cx="470" cy="180" r="2.5"/></g>
      </svg>`
    };
    return `<div class="wplay-scene">${art[type] || ''}</div>`;
  }
  /* شاشة العالم من النموذج المعتمد: الرسم نفسه والقطع الحية فوقه.
     مطفأة حتى تُضبط مواضع القطع وأغطيتها وتطابق النموذج. */
  const USE_MOCKUP_STAGE = true;
  function mkStage(type, room, solved) {
    if (!USE_MOCKUP_STAGE || !window.MK || !window.MK[room]) return '';
    const rd = game.rd;
    const st = {
      solved,
      feedback: [rd.feedback, game.rd && (game.config.points - rd.available) ? `(${num(game.config.points - rd.available)} خصم)` : ''].filter(Boolean).join(' '),
      counter: game.def.type === 'sentence' ? `${num(rd.pool.length - [...rd.fixed, ...rd.selected].length)} قطعة` : '',
      remaining: Math.max(0, Math.ceil(((game.deadline || performance.now()) - performance.now()) / 1000)),
      total: game.duration || 60,
      points: game.config.points,
      team: group(currentTeam().id)?.name || '',
      round: (game.itemIndex || 0) + 1,
      rounds: (game.deck || []).length || 1,
      wide: wideStage()
    };
    try { return window.MK[room](rd, st); } catch (e) { console.warn('MKFAIL', room, e && e.message); return ''; }
  }
  /* على الشاشات العريضة تُرسم العوالم بلوحة عريضة 1440×844 بدل لوحة الجوال،
     فتمتلئ الشاشة بالعالم بدل شريط ضيق في الوسط. */
  const WIDE_MIN = 900, WIDE_W = 1440, WIDE_H = 844;
  function wideStage() { return window.innerWidth >= WIDE_MIN; }
  function fitWorldCanvas() {
    document.querySelectorAll('.mkstage').forEach(stage => {
      const ph = stage.querySelector('.phone');
      if (!ph) return;
      const r = stage.getBoundingClientRect();
      if (!r.width) return;
      const vw = window.innerWidth, vh = window.innerHeight;
      const barEl = document.querySelector('.wactions, .solved-actions');
      const reserve = barEl ? Math.ceil(barEl.getBoundingClientRect().height) : 0;
      const wide = ph.dataset.wide === '1';
      if (wide) {
        ph.style.width = WIDE_W + 'px';
        ph.style.height = WIDE_H + 'px';
        const kk = Math.max(0.3, Math.min(2.2, Math.min((vw - 24) / WIDE_W, (vh - (reserve ? reserve + 20 : 12)) / WIDE_H)));
        document.documentElement.style.setProperty('--phw', Math.round(WIDE_W * kk) + 'px');
        document.documentElement.style.setProperty('--edge', '0px');
        ph.style.transform = '';
        ph.style.transformOrigin = '';
        ph.style.zoom = String(kk);
        stage.style.height = (WIDE_H * kk) + 'px';
      } else if (vw >= 700) {
        const kk = Math.max(0.45, Math.min(2.2, (vh - (reserve ? reserve + 12 : 8)) / 844));
        const phw = Math.round(390 * kk);
        const edge = Math.max(8, Math.round((vw - (598 + phw)) / 2));
        document.documentElement.style.setProperty('--phw', phw + 'px');
        document.documentElement.style.setProperty('--edge', edge + 'px');
        ph.style.zoom = '1';
        ph.style.transform = `scale(${kk})`;
        ph.style.transformOrigin = 'center top';
        stage.style.height = (844 * kk) + 'px';
      } else {
        const useReserve = reserve ? reserve + 8 : 0;
        const k = Math.max(0.35, Math.min(2.2, Math.min(vw / 390, (vh - useReserve) / 844)));
        ph.style.transform = '';
        ph.style.zoom = String(k);
        stage.style.height = (844 * k) + 'px';
      }
    });
  }
  let lastWideMode = wideStage();
  window.addEventListener('resize', () => {
    const w = wideStage();
    if (w !== lastWideMode) {
      lastWideMode = w;
      if (game && (game.phase === 'playing' || game.phase === 'solved')) { paintPlay(); return; }
    }
    fitWorldCanvas();
  });
  function renderPlay(solved = false) {
    const {rd,config,def}=game;
    const team=currentTeam();
    const type=def.type;
    const room=roomFor(game.config.id).key;
    const spent=Math.max(0,config.points-rd.available);
    const rem=Math.max(0,Math.ceil(((game.deadline||performance.now())-performance.now())/1000));
    const pct=Math.max(0,Math.min(100,Math.round((rem/Math.max(1,game.duration||1))*100)));
    const lock=solved||rd.locked;
    const pick=(value,action,i,extra='')=>btn(value,action,`${attr('index',i)} ${extra}`,'wpiece');
    const instructions={'sentence':'رتّب الكلمات على مسطرة الطبع ثم اسحب المقبض.','word-order':'رتّب الحروف في حفر الطريق ثم تحقّق.','letter-catch':'اختر الطائر الذي يحمل الحرف الناقص.','memory':'اقلب بطاقتين واعثر على كل زوج.','synonyms':'اختر الحجر الذي يقارب معنى الكلمة.','speed':'يقرأ المتسابق بصوت مسموع، ويوقف المشرف القراءة عند آخر كلمة.','manual':'أنهِ الجولة عند اكتمال المهمة.'};
    let body='', mainActions='';
    if(type==='letter-catch'){
      const next=rd.blanks.find(i=>!rd.revealed.has(i));
      body=`<div class="balloon"><div class="wslots" aria-label="كلمة الجولة">${rd.answer.map((char,i)=>{
        const missing=rd.blanks.includes(i)&&!rd.revealed.has(i);
        return `<span class="wslot ${i===next?'active':''} ${missing?'empty':''}" aria-label="${missing?'حرف ناقص':esc(char)}">${missing?'·':esc(char)}</span>`;}).join('')}</div></div>
        ${rd.entry.clue?`<p class="wclue">${esc(rd.entry.clue)}</p>`:''}
        <div class="birds" aria-label="الحروف الطائرة">${rd.pool.map((char,i)=>pick(esc(char),'pick',i,`aria-label="الحرف ${esc(char)}" ${lock?'disabled':''}`)).join('')}</div>`;
    } else if(type==='memory'){
      const pairs=rd.answer.length, lit=Math.round(rd.matched.length/2);
      body=`<div class="lanterns" aria-hidden="true">${Array.from({length:pairs},(_,i)=>`<i class="${i<lit?'lit':''}"></i>`).join('')}</div>
        <div class="shelf" aria-label="بطاقات الحكايات">${rd.pool.map((card,i)=>{
          const matched=rd.matched.includes(i), shown=matched||rd.shown.includes(i);
          return `<button type="button" class="bookcard ${shown?'':'face-down'} ${matched?'matched':''}" data-do="pick" data-index="${i}" ${shown||rd.mismatch||lock?'disabled':''} aria-label="${shown?esc(card.w)+(matched?'، مطابقة':''):`البطاقة ${num(i+1)}`}">${shown?esc(card.w):'؟'}</button>`;
        }).join('')}</div>`;
    } else if(type==='synonyms'){
      body=`<div class="scale" data-tilt="${solved?'level':'right'}">
          <div class="scale-post"></div><div class="scale-beam"></div>
          <div class="scale-pan is-empty" aria-label="كفة المعنى"><span class="pan-answer">${esc(rd.entry.answer)}</span></div>
          <div class="scale-pan" aria-label="الكفة الموزونة"><span class="game-keyword">${esc(rd.entry.word)}</span></div>
        </div>
        ${solved?'<span class="stamp">أحسنتم</span>':''}
        <div class="stones" aria-label="حجارة المعاني">${rd.pool.map((choice,i)=>pick(esc(choice),'pick',i,rd.eliminated.has(i)||lock?'disabled':'')).join('')}</div>`;
    } else if(type==='sentence'||type==='word-order'){
      const selected=[...rd.fixed,...rd.selected];
      const isPress=type==='sentence';
      const slots=`<div class="wslots" aria-label="الترتيب الحالي">${rd.answer.map((_,i)=>`<span class="wslot ${i===selected.length&&!lock?'active':''} ${selected[i]==null?'empty':''}" ${selected[i]==null?'aria-label="خانة فارغة"':''}>${selected[i]==null?'·':esc(rd.answer[selected[i]])}</span>`).join('')}</div>`;
      const pool=`<div class="${isPress?'type-tray':'pebbles'}" aria-label="${isPress?'حروف الطبع':'حروف الحصى'}">${rd.pool.map(i=>{
        const used=selected.includes(i);
        return pick(esc(rd.answer[i]),'pick',i,`${used||selected.length>=rd.answer.length||lock?'disabled':''} ${used?'used':''}`.trim());
      }).join('')}</div>`;
      if(isPress){
        body=`<div class="press">
          <div class="press-frame">
            <div class="press-bed">${slots}</div>
            <div class="press-lever">${btn('اسحب','check-order',selected.length!==rd.answer.length||lock?'disabled':'','btn btn-check')}${btn('تراجع','undo-pick',rd.selected.length&&!lock?'':'disabled','btn btn-undo')}</div>
          </div>
          ${pool}
        </div>`;
      } else {
        body=`${rd.entry.clue?`<div class="trellis"><span>${esc(rd.entry.clue)}</span></div>`:''}
          <div class="garden-path">${slots}</div>
          ${pool}`;
        mainActions=`${btn('تحقّق','check-order',selected.length!==rd.answer.length||lock?'disabled':'','btn btn-check')}${btn('تراجع','undo-pick',rd.selected.length&&!lock?'':'disabled','btn btn-undo')}`;
      }
    } else if(type==='speed'){
      body=`<div class="dial${rem<=8?' urgent':''}" style="--p:${pct}" aria-hidden="true"><div class="dial-face"><b id="dialClock">${num(rem)}</b><small>ثانية</small></div></div>
        <div class="lectern"><p class="reading-passage">${esc(rd.entry.text)}</p></div>
        <div class="supervisor-row">${btn('أنهت المجموعة القراءة','speed-done',lock?'disabled':'','btn btn-done')}${btn('خطأ في القراءة −1','mark-error',lock?'disabled':'','btn btn-error')}</div>
        <div class="errors-line">أخطاء هذه الجولة <b>${num(team.errors)}</b></div>`;
    } else {
      body=`<p class="wclue">يدير المشرف هذه المسابقة خارج الشاشة.</p>
        <div class="supervisor-row">${btn('إكمال الجولة','speed-done',lock?'disabled':'','btn btn-done')}${btn('تسجيل خطأ −1','mark-error',lock?'disabled':'','btn btn-error')}</div>`;
    }
    const manual=game.operator&&!solved?`<section class="manual-award"><div><h4>إضافة مباشرة للمجموعة</h4><p role="status">${game.awardNote||'اختر من 1 إلى 10 لإضافة الدرجة فورًا.'}</p></div><div class="award-chips" aria-label="إضافة درجات للمجموعة">${Array.from({length:10},(_,i)=>btn(`+${num(i+1)}`,'award',`${attr('value',i+1)} aria-label="إضافة ${num(i+1)}"`,'chip')).join('')}</div></section>`:'';
    const solvedBar=solved?`<div class="solved-actions"><strong>${esc(game.completedItem.summary)} ${num(game.completedItem.earned)} درجة</strong>${btn(game.itemIndex+1>=game.deck.length?'إنهاء دور المجموعة':'الجولة التالية','advance','','btn btn-primary')}</div>`:'';
    const mk = mkStage(type, room, solved);
    if (mk) {
      return `<div class="stage-stack playing wplay" data-room="${room}"${solved?' data-solved="1"':''}>
        <div class="mkstage"${solved?' inert':''}>${mk}</div>
        <div class="wactions">${mainActions}${btn('تلميح −1','hint',(lock||rd.mismatch)?'disabled':'','btn btn-quiet btn-small')}${btn('تخطي الجولة','skip',solved?'disabled':'','btn btn-quiet btn-small')}</div>
        ${solvedBar}${manual}
      </div>`;
    }
    return `<div class="stage-stack playing wplay" data-room="${room}"${solved?' data-solved="1"':''}>
      <div class="whud">
        <span class="whud-turn">دور <b>${esc(group(team.id)?.name||'')}</b></span>
        <span class="whud-timer${rem<=8?' urgent':''}"><b id="gameClock" role="timer">${num(rem)}</b><i>ث</i></span>
        <span class="whud-round"><b id="roundScore" data-score="${rd.available}">${num(rd.available)}</b><i>من ${num(config.points)}</i></span>
        <span class="whud-total"><b id="teamScore" data-score="${team.earned+team.manual}">${num(team.earned+team.manual)}</b><i>مجموع</i></span>
      </div>
      <section class="wplay-room" data-room="${room}">
        ${playScene(type)}
        <div class="wfloor" aria-hidden="true"></div>
        <div class="wplay-body">
          <p class="wprompt" id="roundTitle" tabindex="-1">${instructions[def.type]}</p>
          <div class="wboard"${solved?' inert':''}>${body}</div>
          <p class="wfeedback ${rd.positive?'positive':''}" role="status">${esc(rd.feedback)}${spent?` <span>(${num(spent)} خصم)</span>`:''}</p>
          <div class="wactions">${mainActions}${btn('تلميح −1','hint',(lock||rd.mismatch)?'disabled':'','btn btn-quiet btn-small')}${btn('تخطي الجولة','skip',solved?'disabled':'','btn btn-quiet btn-small')}</div>
        </div>
      </section>
      ${solvedBar}${manual}
    </div>`;
  }
  function renderGameFinish() {
    const speed=game.def.type==='speed';
    const order=[...game.teams].sort((a,b)=>speed?b.completed-a.completed||a.errors-b.errors||a.elapsed-b.elapsed||a.hints-b.hints:(b.earned+b.manual)-(a.earned+a.manual));
    return `<div class="stage-stack"><div class="turn-ready compact"><span class="tile-icon">${icon('trophy')}</span><p class="eyebrow">نهاية التحدّي</p><h3 tabindex="-1" id="currentTurn">نتيجة المسابقة</h3>
      <p>${speed?'الترتيب حسب عدد النصوص المكتملة، ثم أقل الأخطاء، ثم الزمن الأقصر.':game.operator?'أضيفت درجات المجموعات إلى نتائج المسابقات التفاعلية.':'انتهى التدريب دون تغيير درجات المجموعات.'}</p></div>
      <div class="finish-list">${order.map(t=>`<div class="finish-row"><strong>${esc(group(t.id)?.name)}</strong>${speed?`<span>${num(t.completed)} نص · ${num(t.errors)} خطأ · ${num(Math.round(t.elapsed/100)/10)} ثانية</span>`:''}<b>${num(t.earned+t.manual)} درجة</b></div>`).join('')}</div>
      <div class="button-row">${btn('إغلاق المسابقة','exit-game','data-href="#interactive"','btn btn-primary')}${game.operator?'<a class="btn btn-secondary" href="#results">كل النتائج</a>':''}</div></div>`;
  }
  function updateClock() {
    if(game?.phase!=='playing') return;
    const rem=Math.max(0,Math.ceil((game.deadline-performance.now())/1000));
    const clockNode=$('#gameClock');
    if(clockNode) {clockNode.textContent=`${num(rem)} ث`;clockNode.parentElement.classList.toggle('urgent',rem<=8);}
    const dial=$('.dial');
    if(dial) {dial.style.setProperty('--p',String(Math.round((rem/Math.max(1,game.duration))*100)));dial.classList.toggle('urgent',rem<=8);}
    const dialClock=$('#dialClock'); if(dialClock) dialClock.textContent=num(rem);
    if(rem===0) endTurn(true);
  }
  function endTurn(expired=false) {
    if(game?.phase!=='playing') return;
    clearInterval(clock); clock=null;
    if(game.def.type==='speed' || game.def.type==='manual') {
      const rd=game.rd;
      if(!rd.locked) currentTeam().elapsed+=Math.max(0,Math.min(performance.now(),game.deadline)-rd.starts);
    }
    game.expired=expired; game.phase='turnEnd'; renderStage('#currentTurn');
  }
  function nextTurn() {
    if(game.phase!=='turnEnd') return;
    game.teamIndex++; game.phase=game.teamIndex>=game.teams.length?'finish':'ready'; renderStage('#currentTurn');
    if(game.phase==='finish') celebrate(null,'');
  }
  function paintPlay(focusSel=null) {
    if(game?.phase!=='playing') return;
    const active=document.activeElement;
    const selector=focusSel || (active?.dataset.do && active.closest('#stageContent')?`[data-do="${active.dataset.do}"]${active.dataset.index!=null?`[data-index="${active.dataset.index}"]`:active.dataset.value!=null?`[data-value="${active.dataset.value}"]`:''}`:null);
    renderStage();
    if(game?.phase!=='playing') return;
    const target=selector&&$('#stageContent').querySelector(selector);
    if(target&&!target.disabled) target.focus({preventScroll:true});
    else if(selector) ($('#stageContent .wpiece:not(:disabled), #stageContent .bookcard:not(:disabled)')||$('#roundTitle'))?.focus({preventScroll:true});
  }
  function penalty(reason,hint=false) {
    const {rd}=game;
    rd.available=Math.max(0,rd.available-1); rd.feedback=reason; rd.positive=false;
    if(hint) currentTeam().hints++; else currentTeam().errors++;
  }
  function solve(summary='إجابة صحيحة!') {
    const {rd}=game; if(rd.locked) return;
    rd.locked=true; rd.feedback=summary; rd.positive=true;
    const t=currentTeam(); t.completed++;
    const earned=game.operator?changeScore(t.id,'interactive',rd.available,game.config.title):rd.available;
    t.earned+=earned;
    if(game.def.type==='speed'||game.def.type==='manual') t.elapsed+=Math.max(0,performance.now()-rd.starts);
    clearInterval(clock); clock=null;
    game.remaining=Math.max(0,game.deadline-performance.now());
    game.phase='solved';
    game.completedItem={summary,earned}; paintSolved('[data-do="advance"]');
  }
  function paintSolved(focus=null) {
    const {earned}=game.completedItem;
    stageContent(renderPlay(true),focus);
    const clockNode=$('#gameClock'); if(clockNode) clockNode.textContent=`${num(Math.ceil(game.remaining/1000))} ث`;
    const stamp=`${game.teamIndex}:${game.itemIndex}`;
    const mockStage=Boolean($('#stageContent .mkstage'));
    if(!mockStage&&game.celebratedStamp!==stamp){game.celebratedStamp=stamp;celebrate(earned,group(currentTeam().id)?.name);}
  }
  function awardDirect(points) {
    if(!game.operator||!supervisor||!Number.isInteger(points)||points<1||points>10)return;
    const team=currentTeam();
    const amount=changeScore(team.id,'interactive',points,`${game.config.title} · إضافة مباشرة`);
    team.manual+=amount;
    game.awardNote=amount?`أُضيفت ${num(amount)} درجة إلى المجموعة.`:'بلغ رصيد هذه المجموعة الحد الأعلى.';
  }
  function advance(skipping=false) {
    if(!(skipping?game.phase==='playing':game.phase==='solved')) return;
    if(skipping && (game.def.type==='speed'||game.def.type==='manual')) {
      currentTeam().elapsed+=Math.max(0,performance.now()-game.rd.starts);game.rd.locked=true;
    }
    if(game.itemIndex+1>=game.deck.length) {
      if(!skipping) game.phase='playing'; endTurn(false); return;
    }
    if(!skipping) {game.phase='playing';game.deadline=performance.now()+game.remaining;}
    game.itemIndex++; prepareItem(); renderStage('#roundTitle');
    if(!clock&&game.phase==='playing') clock=setInterval(updateClock,125);
  }
  function checkOrder() {
    const rd=game.rd; const combined=[...rd.fixed,...rd.selected];
    if(combined.length!==rd.answer.length) return;
    if(combined.every((x,i)=>rd.answer[x]===rd.answer[i])) solve();
    else {penalty('الترتيب غير صحيح. جرّب من جديد.');rd.selected=[];paintPlay();}
  }
  function choose(i) {
    const {rd,def}=game;
    if(!Number.isInteger(i)||i<0||i>=rd.pool.length||rd.locked) return;
    if(def.type==='letter-catch') {
      const blank=rd.blanks.find(j=>!rd.revealed.has(j));
      if(rd.pool[i]!==rd.answer[blank]) penalty('الحرف لا يناسب المربع. جرّب مرة أخرى.');
      else {
        rd.revealed.add(blank); rd.feedback='اختيار صحيح!';rd.positive=true;
        if(rd.revealed.size===rd.blanks.length) {solve('اكتملت الكلمة!');return;}
      }
    } else if(def.type==='synonyms') {
      if(rd.eliminated.has(i)) return;
      if(rd.pool[i]===rd.entry.answer) {solve();return;}
      rd.eliminated.add(i);penalty('هذه الكلمة ليست المرادف الصحيح.');
    } else if(def.type==='memory') {
      if(rd.mismatch||rd.matched.includes(i)||rd.shown.includes(i)) return;
      rd.shown.push(i); rd.feedback='';
      if(rd.shown.length===2) {
        const [a,b]=rd.shown;
        if(rd.pool[a].i===rd.pool[b].i) {
          rd.matched.push(a,b);rd.shown=[];rd.feedback='وجدتم زوجًا متطابقًا!';rd.positive=true;
          if(rd.matched.length===rd.pool.length){solve('وجدتم جميع الأزواج!');return;}
        } else {
          penalty('البطاقتان غير متطابقتين.'); rd.mismatch=true;
          setTimeout(()=>{if(game?.phase==='playing'&&game.rd===rd){rd.shown=[];rd.mismatch=false;paintPlay();}},700);
        }
      }
    } else {
      if(!rd.pool.includes(i)||[...rd.fixed,...rd.selected].includes(i)||rd.fixed.length+rd.selected.length>=rd.answer.length) return;
      rd.selected.push(i);
    }
    paintPlay();
  }
  function hint() {
    const {rd,def}=game; if(rd.mismatch||rd.locked)return;
    if(def.type==='letter-catch') {
      const blank=rd.blanks.find(i=>!rd.revealed.has(i));
      penalty(`الحرف التالي: ${rd.answer[blank]}.`,true);
    } else if(def.type==='sentence'||def.type==='word-order') {
      const expected=rd.answer[rd.fixed.length];
      if(expected==null) return;
      rd.selected=[]; const i=rd.pool.find(i=>rd.answer[i]===expected&&!rd.fixed.includes(i));
      rd.fixed.push(i);penalty('أُضيف العنصر التالي في موضعه الصحيح.',true);
      if(rd.fixed.length===rd.answer.length){solve('اكتملت الجولة بالتلميح.');return;}
    } else if(def.type==='synonyms') {
      const wrong=rd.pool.findIndex((w,i)=>w!==rd.entry.answer&&!rd.eliminated.has(i));
      if(wrong>=0) {rd.eliminated.add(wrong);penalty('استبعدنا خيارًا غير صحيح.',true);}
      else {penalty(`المرادف الصحيح: ${rd.entry.answer}.`,true);}
    } else if(def.type==='memory') {
      const a=rd.shown[0]??rd.pool.findIndex((_,i)=>!rd.matched.includes(i));
      if(a<0) return;
      const b=rd.pool.findIndex((c,i)=>i!==a&&c.i===rd.pool[a].i);
      rd.shown=[a,b];rd.mismatch=true;penalty('انظر إلى البطاقتين المتطابقتين قبل إخفائهما.',true);
      setTimeout(()=>{if(game?.phase==='playing'&&game.rd===rd){rd.shown=[];rd.mismatch=false;paintPlay();}},850);
    } else {
      penalty(def.type==='speed'?'اقرأ كل جملة حتى نهايتها، وخذ نفسًا عند علامة الوقف.':'يمكن للمشرف توضيح المهمة للمجموعة.',true);
    }
    paintPlay();
  }

  /* ربط الموقع بسكربت Google Apps Script: البيانات تُقرأ من الشيت، والنتائج يمكن رفعها إليه. */
  function remoteEndpoint(action){
    const base=clean(remote.url,600);
    if(!base) return '';
    return base+(base.includes('?')?'&':'?')+'action='+encodeURIComponent(action);
  }
  function remoteLevel(value){
    const t=clean(value,20).toLowerCase();
    if(['1','١','easy','الأول','اول','سهل','مبتدئ'].includes(t)) return 'easy';
    if(['2','٢','medium','الثاني','ثاني','متوسط'].includes(t)) return 'medium';
    if(['3','٣','hard','الثالث','ثالث','صعب','متقدم'].includes(t)) return 'hard';
    return 'easy';
  }
  /* بنك الأسئلة في الشيت: السكربت يعلن دعمه للحفظ عبر capabilities، وإن لم يدعمه يبقى الحفظ المحلي كما هو. */
  let remoteCaps = [];
  function bankRowPayload(kind, entry){
    const b = BANKS[kind]; if (!b) return null;
    const row = {}; b.fields.forEach(([f]) => { row[f] = String(entry[f] == null ? '' : entry[f]); });
    row.level = entry.level || 'easy';
    return row;
  }
  async function pushBank(kind, op, entry){
    if (!remote.url || !remoteCaps.includes('bank')) return false;
    const row = op === 'delete' ? null : bankRowPayload(kind, entry);
    if (op !== 'delete' && !row) return false;
    try{
      const res = await fetch(remoteEndpoint('saveBank'), {method:'POST', cache:'no-store', headers:{'Content-Type':'text/plain;charset=utf-8'},
        body: JSON.stringify({action:'saveBank', token:token(), kind, op, id:entry && entry.id || '', row})});
      const out = await res.json();
      if (out && out.ok){
        if (out.row && out.row.id && entry && op !== 'delete') entry.id = out.row.id;
        notify(op === 'delete' ? 'حُذف السؤال من الشيت.' : 'حُفظ السؤال في الشيت.');
        return true;
      }
      notify(out && out.error === 'auth' ? 'انتهت جلسة المشرف. سجّل الدخول من جديد.' : 'لم يحفظ السكربت السؤال. بقي محفوظًا على هذا الجهاز.');
    }catch{ notify('تعذّر الوصول إلى السكربت. بقي السؤال محفوظًا على هذا الجهاز.'); }
    return false;
  }
  function applyRemoteData(data){
    if(!data||typeof data!=='object'||data.ok===false) return false;
    remoteCaps = Array.isArray(data.capabilities) ? data.capabilities.map(String) : [];
    let applied=false;
    Object.entries(BANKS).forEach(([k,b])=>{
      const rows=data[k];
      if(!Array.isArray(rows)||!rows.length) return;
      const list=[];
      rows.forEach((v,i)=>{
        if(v==null) return;
        const item={id:`${k}-r${i+1}`,level:remoteLevel(v.level),...Object.fromEntries(b.fields.map(([f])=>[f,clean(typeof v==='string'?v:v[f],f==='text'?4000:250)]))};
        if(validBank(k,item)) list.push(item);
      });
      if(list.length) {state[k]=list.slice(0,600);applied=true;}
    });
    if(typeof data.story==='string'&&data.story.trim()) {state.story=clean(data.story,12000);applied=true;}
    if(Array.isArray(data.questions)){
      const list=data.questions.map(t=>clean(t,500)).filter(Boolean).slice(0,400);
      if(list.length) {state.questions=list.map((text,i)=>({id:`q-${i+1}`,text}));applied=true;}
    }
    if(applied) {save();render();}
    return applied;
  }
  async function syncRemote(manual=false){
    const url=remoteEndpoint('data');
    if(!url) {if(manual) notify('أضف رابط السكربت أولًا.');return false;}
    if(manual) notify('يجري جلب البيانات من الشيت…');
    try{
      const res=await fetch(url,{cache:'no-store'});
      if(!res.ok) throw new Error('HTTP '+res.status);
      const data=await res.json();
      const ok=applyRemoteData(data);
      remote={...remote,lastSync:Date.now(),lastOk:ok,message:ok?'تم تحديث بيانات الموقع من الشيت.':'وصل رد السكربت لكنه لم يحمل محتوى.'};
    }catch(err){
      remote={...remote,lastOk:false,message:'تعذّر الاتصال بالسكربت. الموقع يعمل ببياناته المحفوظة.'};
    }
    setStored(REMOTE_KEY,JSON.stringify(remote));
    if(manual) notify(remote.message);
    if($('#admin').open&&supervisor) renderAdmin();
    return remote.lastOk;
  }
  async function pushScores(){
    const url=remoteEndpoint('scores');
    if(!url) return notify('أضف رابط السكربت أولًا.');
    if(!state.groups.length) return notify('لا توجد مجموعات لرفعها.');
    const payload={action:'scores',program:BRAND,at:new Date().toISOString(),groups:state.groups.map(g=>({name:g.name,interactive:g.scores.interactive,reading:readingTotal(g),individual:g.scores.individual,achievement:g.scores.achievement,total:total(g)}))};
    notify('يجري رفع النتائج إلى الشيت…');
    try{
      const res=await fetch(`${url}&token=${encodeURIComponent(token())}&payload=${encodeURIComponent(JSON.stringify(payload))}`,{cache:'no-store'});
      const out=await res.json();
      notify(out&&out.ok?`رُفعت نتائج ${num(out.saved||state.groups.length)} مجموعة إلى الشيت.`:'لم يسجّل السكربت النتائج.');
    }catch{notify('تعذّر رفع النتائج. تحقق من الرابط والاتصال.');}
  }

  /* ===== الإشراف المشترك: الدرجات والإعدادات تتزامن بين أجهزة المشرفين عبر السكربت ===== */
  const token=()=>session?.token||'';
  let syncState={at:0,ok:false,message:'',busy:false};
  let pushTimer=null, pollTimer=null;

  function touchSettings(){state.settingsUpdatedAt=Date.now();}
  function touchGroup(id){const g=group(id); if(g) g.updatedAt=Date.now();}
  const sharedGroups=()=>state.groups.map(g=>({id:g.id,name:g.name,scores:{...g.scores},updatedAt:Number(g.updatedAt)||0}));
  const sharedSettings=()=>({games:state.games,days:state.days,currentDay:state.currentDay,strategy:state.strategy,times:state.times,counts:state.counts,customGames:state.customGames,order:state.groups.map(g=>g.id),updatedAt:Number(state.settingsUpdatedAt)||0});
  const syncLabel=()=>{
    if(!remote.url) return 'حفظ محلي على هذا الجهاز';
    if(syncState.busy) return 'يجري التزامن…';
    if(syncState.ok) return `مشترك بين الأجهزة · آخر تزامن ${new Date(syncState.at).toLocaleTimeString('ar-SA-u-nu-latn',{hour:'2-digit',minute:'2-digit'})}`;
    return syncState.at?'مشترك، وآخر محاولة لم تنجح':'مشترك، بانتظار أول تزامن';
  };

  /* دمج حالة السكربت مع حالة هذا الجهاز: الأحدث يفوز لكل مجموعة، والحذف يتبع ترتيب المجموعات في الإعدادات. */
  function applyShared(shared){
    if(!shared||typeof shared!=='object') return false;
    const srvSettings=shared.settings&&typeof shared.settings==='object'?shared.settings:null;
    const order=Array.isArray(srvSettings?.order)?srvSettings.order.filter(x=>typeof x==='string'):null;
    let changed=false;
    (Array.isArray(shared.groups)?shared.groups:[]).forEach(rec=>{
      if(!rec||typeof rec.id!=='string') return;
      const stamp=Number(rec.updatedAt)||0;
      const local=group(rec.id);
      if(!local){
        if(order&&!order.includes(rec.id)) return;
        if(state.groups.length>=60) return;
        const scores=blankScores();
        POINT_KEYS.forEach(k=>{scores[k]=clamp(rec.scores?.[k],0,999999,0);});
        state.groups.push({id:clean(rec.id),name:clean(rec.name,80)||'مجموعة',members:[],scores,updatedAt:stamp});
        changed=true; return;
      }
      if(stamp>(Number(local.updatedAt)||0)){
        const name=clean(rec.name,80);
        if(name&&name!==local.name){local.name=name;changed=true;}
        POINT_KEYS.forEach(k=>{const v=clamp(rec.scores?.[k],0,999999,local.scores[k]); if(v!==local.scores[k]){local.scores[k]=v;changed=true;}});
        local.updatedAt=stamp;
      }
    });
    if(srvSettings && (Number(srvSettings.updatedAt)||0)>(Number(state.settingsUpdatedAt)||0)){
      if(order){const keep=new Set(order);const before=state.groups.length;state.groups=state.groups.filter(g=>keep.has(g.id)||Number(g.updatedAt)>0);if(state.groups.length!==before)changed=true;}
      if(Array.isArray(srvSettings.games)&&srvSettings.games.length){
        state.games=state.games.map(g=>{const r=srvSettings.games.find(x=>x?.id===g.id);return r?{...g,title:clean(r.title)||g.title,desc:clean(r.desc,250),duration:clamp(r.duration,1,1800,g.duration),points:clamp(r.points,0,100,g.points)}:g;});
      }
      if(srvSettings.days&&typeof srvSettings.days==='object'){
        for(let i=1;i<=DAYS;i++){const d=srvSettings.days[i];if(d&&d.title)state.days[i]={title:clean(d.title)||state.days[i].title,note:clean(d.note,400)};}
      }
      if(Array.isArray(srvSettings.customGames)) state.customGames=srvSettings.customGames.slice(0,30).filter(g=>g?.id).map(g=>({id:clean(g.id),title:clean(g.title)||'مسابقة مضافة',desc:clean(g.desc,250),duration:clamp(g.duration,1,1800,60),points:clamp(g.points,0,100,5)}));
      if(Object.hasOwn(STRATEGIES,srvSettings.strategy)) state.strategy=srvSettings.strategy;
      if(Array.isArray(srvSettings.times)) state.times=state.times.map((v,i)=>clamp(srvSettings.times[i],25,300,v));
      if(Array.isArray(srvSettings.counts)) state.counts=state.counts.map((v,i)=>clamp(srvSettings.counts[i],1,12,v));
      const day=clamp(srvSettings.currentDay,1,DAYS,state.currentDay);
      if(day!==state.currentDay){state.currentDay=day;activeDay=day;changed=true;}
      state.settingsUpdatedAt=Number(srvSettings.updatedAt)||state.settingsUpdatedAt;
      changed=true;
    }
    if(changed){save(false);render();if($('#admin').open&&supervisor)renderAdmin();}
    return changed;
  }

  function schedulePush(){
    if(!remote.url) return;
    clearTimeout(pushTimer);
    pushTimer=setTimeout(()=>{pushShared(false);},1400);
  }

  async function pushShared(manual=false){
    const url=remoteEndpoint('saveState');
    if(!url) return false;
    if(syncState.busy) return false;
    syncState.busy=true;
    const body=JSON.stringify({groups:sharedGroups(),settings:sharedSettings()});
    const auth=encodeURIComponent(token());
    const read=async res=>{
      if(!res.ok) throw new Error('HTTP '+res.status);
      return res.json();
    };
    try{
      let payload;
      try{
        const res=await fetch(url,{method:'POST',cache:'no-store',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'saveState',token:token(),payload:JSON.parse(body)})});
        payload=await read(res);
      }catch{
        const res=await fetch(`${url}&token=${auth}&payload=${encodeURIComponent(body)}`,{cache:'no-store'});
        payload=await read(res);
      }
      if(payload&&payload.ok){
        syncState={at:Date.now(),ok:true,message:'حُفظت حالة المشرفين في الشيت.',busy:false};
        if(payload.state) applyShared(payload.state);
      } else if(payload&&payload.error==='auth'){
        dropSession();
        syncState={at:Date.now(),ok:false,message:'انتهت جلسة المشرف. سجّل الدخول من جديد بالاسم والرمز.',busy:false};
      } else {
        syncState={at:Date.now(),ok:false,message:'لم يحفظ السكربت حالة المشرفين.',busy:false};
      }
    }catch{
      syncState={at:Date.now(),ok:false,message:'تعذّر رفع حالة المشرفين إلى السكربت.',busy:false};
    }
    if(manual) notify(syncState.message);
    if($('#admin').open&&supervisor) renderAdmin();
    return syncState.ok;
  }

  async function pullShared(manual=false){
    const url=remoteEndpoint('state');
    if(!url){if(manual) notify('أضف رابط السكربت أولًا.');return false;}
    if(syncState.busy) return false;
    syncState.busy=true;
    try{
      const res=await fetch(`${url}&token=${encodeURIComponent(token())}`,{cache:'no-store'});
      if(!res.ok) throw new Error('HTTP '+res.status);
      const out=await res.json();
      if(out&&out.ok){
        const changed=applyShared(out.state);
        syncState={at:Date.now(),ok:true,message:changed?'وصلت تحديثات من مشرف آخر.':'الحالة المشتركة محدّثة.',busy:false};
      } else {
        syncState={at:Date.now(),ok:false,message:'وصل رد السكربت بدون حالة مشتركة.',busy:false};
      }
    }catch{
      syncState={at:Date.now(),ok:false,message:'تعذّر جلب الحالة المشتركة من السكربت.',busy:false};
    }
    if(manual) notify(syncState.message);
    if($('#admin').open&&supervisor) renderAdmin();
    return syncState.ok;
  }

  function dropSession(){
    session=null; supervisor=false; setStored(SESSION_KEY,'');
    if(game) game.operator=false;
    render(); if($('#admin').open) renderAdmin();
  }
  async function signIn(form, fd){
    const display=form.querySelector('.form-status'), submit=form.querySelector('[type=submit]');
    const name=clean(fd.get('name'),80), pass=String(fd.get('code')||'').trim();
    if(!name||!pass){display.textContent='اكتب الاسم والرمز.';return;}
    if(!remote.url){display.textContent='اربط الموقع بالسكربت أولًا من تبويب الربط.';return;}
    submit.disabled=true; display.textContent='يجري التحقق…';
    try{
      const res=await fetch(`${remoteEndpoint('login')}&name=${encodeURIComponent(name)}&code=${encodeURIComponent(pass)}`,{cache:'no-store'});
      const out=await res.json();
      if(out&&out.ok&&out.token){
        session={name:clean(out.name)||name,token:out.token,at:Date.now()};
        setStored(SESSION_KEY,JSON.stringify(session));
        supervisor=true; render(); renderAdmin(); notify(`أهلًا ${session.name}.`);
        pullShared(false);
        return;
      }
      const messages={noUser:'لا يوجد مشرف بهذا الاسم في تبويب «المشرفون».',badCode:'الرمز غير صحيح.',suspended:'هذا الحساب موقوف. راجع مدير البرنامج.',name:'اكتب اسم المشرف.'};
      display.textContent=messages[out&&out.error]||'تعذّر تسجيل الدخول. راجع مدير البرنامج.';
      submit.disabled=false;
    }catch{
      display.textContent='تعذّر الاتصال بالسكربت. تحقق من الرابط والاتصال.';
      submit.disabled=false;
    }
  }
  async function signOut(){
    const t=token();
    if(t&&remote.url){try{await fetch(`${remoteEndpoint('logout')}&token=${encodeURIComponent(t)}`,{cache:'no-store'});}catch{}}
    dropSession(); notify('خرجت من لوحة المشرفين.');
  }
  function startSharedPolling(){
    clearInterval(pollTimer);
    pollTimer=setInterval(()=>{
      if(!remote.url) return;
      if(document.hidden) return;
      if(!$('#admin').open) return;
      pullShared(false);
    },45000);
  }

  /* لوحة التحكم تعمل على هذا المتصفح، والبيانات المشتركة تُحفظ في الشيت عند ربط السكربت. */
  const ADMIN_TABS={setup:'المجموعات والأيام',settings:'المسابقات والمستويات',bank:'بنك الأسئلة',scores:'الدرجات',connect:'الربط بالسكربت',data:'ملف الإنجاز والحفظ'};
  function openAdmin(which) {
    if(which && Object.hasOwn(ADMIN_TABS,which)) tab=which;
    if(!supervisor) lockVerifier=parse(getStored(LOCK));
    renderAdmin(); const d=$('#admin'); if(!d.open)d.showModal();
  }
  async function passVerifier(value,salt) {
    const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(value),'PBKDF2',false,['deriveBits']);
    const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',salt:Uint8Array.from(salt),iterations:600000,hash:'SHA-256'},key,256);
    return Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
  }
  function renderAdmin(focus=null) {
    const el=$('#adminContent');
    if(!supervisor) {
      el.innerHTML=remote.url?`<div class="access-panel"><span class="tile-icon tone-leaf">${icon('quiz')}</span><h3>دخول المشرفين</h3>
        <p>ادخل باسمك ورمزك. الحسابات يضيفها مدير البرنامج في تبويب «المشرفون» داخل الشيت، ويبقى دخولك محفوظًا على هذا الجهاز حتى تخرج بنفسك.</p>
        <form data-form="login" class="access-form"><label>اسم المشرف<input type="text" name="name" class="input" autocomplete="username" maxlength="80" required></label>
          <label>الرمز<input type="password" name="code" class="input" autocomplete="current-password" maxlength="120" required></label>
          <p class="form-status" role="status"></p><button type="submit" class="btn btn-primary">دخول</button></form></div>`
      :`<div class="access-panel"><span class="tile-icon tone-leaf">${icon('quiz')}</span><h3>${lockVerifier?'دخول المشرف':'إعداد المشرف على هذا الجهاز'}</h3>
        <p>الموقع غير مربوط بالشيت بعد، والدرجات محفوظة في هذا المتصفح فقط. اربط السكربت من تبويب الربط ليصبح لكل مشرف اسم ورمز ودخول من أي جهاز.</p>
        ${!globalThis.crypto?.subtle?'<p class="empty">افتح الموقع عبر HTTPS أو على جهاز العرض محليًا لإعداد القفل.</p>':`<form data-form="unlock" class="access-form"><label>كلمة مرور الإشراف<input type="password" name="phrase" class="input" autocomplete="${lockVerifier?'current-password':'new-password'}" minlength="8" maxlength="200" required></label>
          ${lockVerifier?'':'<label>أعد إدخال كلمة المرور<input type="password" name="confirm" class="input" autocomplete="new-password" minlength="8" maxlength="200" required></label>'}
          <p class="form-status" role="status"></p><button type="submit" class="btn btn-primary">${lockVerifier?'دخول':'إعداد وفتح اللوحة'}</button></form>`}</div>`;
    } else {
      const tabs=Object.entries(ADMIN_TABS).map(([key,label])=>btn(label,'admin-tab',`${attr('key',key)} aria-pressed="${tab===key}"`,'admin-tab')).join('');
      el.innerHTML=`<div class="admin-caption"><span class="badge">${session?`المشرف ${esc(session.name)} · `:''}${esc(syncLabel())}</span>${remote.url?btn('مزامنة الآن','sync-now','','btn btn-secondary btn-small'):''}${btn(session?'خروج':'قفل التحرير','lock-admin','','btn btn-secondary btn-small')}</div>
        <nav class="admin-tabs" aria-label="أقسام لوحة التحكم">${tabs}</nav><div class="admin-pane">${({setup:editSetup,settings:editSettings,bank:editBank,scores:editScores,connect:editConnect,data:editData})[tab]()}</div>`;
    }
    if(focus) {el.scrollTop=0;el.querySelector(focus)?.focus({preventScroll:true});}
  }
  function field(label,name,value,attrs='',type='text') {
    return `<label class="edit-field"><span>${label}</span><input class="input" name="${name}" type="${type}" value="${esc(value)}" ${attrs}></label>`;
  }
  function area(label,name,value,attrs='') {
    return `<label class="edit-field"><span>${label}</span><textarea class="input" name="${name}" ${attrs}>${esc(value)}</textarea></label>`;
  }
  function adminBox(title,description,content) {
    return `<section class="admin-box"><h3>${title}</h3>${description?`<p class="subtext">${description}</p>`:''}${content}</section>`;
  }
  const submitBtn=(label='حفظ')=>`<button type="submit" class="btn btn-primary btn-small">${label}</button>`;
  function editSetup() {
    return adminBox('المجموعات','تظهر أسماء المجموعات ودرجاتها في الصفحات. احتفظ بأسماء المشاركين في ملفك المحلي، ولا تنشر النسخة الاحتياطية.',
      `<div class="admin-records">${state.groups.map(g=>`<form data-form="edit-group" ${attr('id',g.id)} class="record">${field('اسم المجموعة','name',g.name,'maxlength="80" required')}${area('أسماء المشاركين (اختياري، اسم في كل سطر)','members',g.members.join('\n'),'rows="2" maxlength="8100"')}
        <div class="button-row">${submitBtn()}${btn('حذف المجموعة','delete-group',attr('id',g.id),'btn btn-danger btn-small')}</div></form>`).join('')}</div>
      <form data-form="add-group" class="inline-form">${field('مجموعة جديدة','name','','maxlength="80" required')}${submitBtn('إضافة مجموعة')}</form>`)+
      adminBox('أيام البرنامج','يمكن تعديل عناوين الأيام وملاحظاتها.',`<form data-form="current-day" class="inline-form"><label class="edit-field">اليوم الحالي<select class="input" name="day">${Object.entries(state.days).map(([d])=>`<option value="${d}" ${Number(d)===state.currentDay?'selected':''}>اليوم ${num(d)}</option>`).join('')}</select></label>${submitBtn('تعيين اليوم الحالي')}</form>
      <div class="admin-records">${Object.entries(state.days).map(([d,info])=>`<form data-form="edit-day" ${attr('id',d)} class="record">${field(`عنوان اليوم ${num(d)}`,'title',info.title,'maxlength="100" required')}${field('ملاحظة اليوم','note',info.note,'maxlength="400"')}${submitBtn()}</form>`).join('')}</div>`);
  }
  function editSettings() {
    return adminBox('طريقة التفريق بين المستويات','تطبّق الطريقة المختارة على المسابقات التفاعلية كلها. عند اختيار الصعوبة أو المدة، يستخدم كل دور جولة واحدة.',
      `<form data-form="levels" class="record"><label class="edit-field">الفرق بين المستويات<select name="strategy" class="input">${Object.entries(STRATEGIES).map(([key,title])=>`<option value="${key}" ${key===state.strategy?'selected':''}>${title}</option>`).join('')}</select></label>
      <div class="settings-grid">${LEVELS.map((name,i)=>`<fieldset><legend>المستوى ${name}</legend>${field('المدة (٪ من الأساسي)','time'+i,state.times[i],'min="25" max="300" required','number')}${field('عدد الأسئلة أو الجولات','count'+i,state.counts[i],'min="1" max="12" required','number')}</fieldset>`).join('')}</div><p class="subtext">تُضبط صعوبة النصوص والكلمات بتصنيفها في بنك الأسئلة. المسابقات اليدوية تتكوّن من جولة واحدة.</p>${submitBtn('حفظ المستويات')}</form>`)+
      adminBox('إعدادات كل مسابقة','الوقت الأساسي لكل مجموعة. درجة الجولة تُمنح عند إكمالها، بعد خصم الأخطاء والتلميحات.',
      `<div class="admin-records">${[...state.games,...state.customGames].map(g=>`<form data-form="edit-game" ${attr('id',g.id)} class="record"><h4>${esc(GAME_BY_ID[g.id]?.title||'مسابقة مضافة')}</h4><div class="edit-grid">${field('الاسم','title',g.title,'maxlength="100" required')}${field('الوصف','desc',g.desc,'maxlength="250"')}${field('الوقت بالثواني','duration',g.duration,'min="1" max="1800" step="1" required','number')}${field('درجة الجولة','points',g.points,'min="0" max="100" step="1" required','number')}</div>
      <div class="button-row">${submitBtn()}${GAME_BY_ID[g.id]?'':btn('حذف المسابقة','delete-game',attr('id',g.id),'btn btn-danger btn-small')}</div></form>`).join('')}</div>
      <form data-form="add-game" class="record"><h4>إضافة مسابقة يديرها المشرف</h4><div class="edit-grid">${field('عنوان المسابقة','title','','maxlength="100" required')}${field('الوصف','desc','','maxlength="250"')}${field('الوقت بالثواني','duration',60,'min="1" max="1800" required','number')}${field('درجة الجولة','points',5,'min="0" max="100" required','number')}</div>${submitBtn('إضافة المسابقة')}</form>`);
  }
  function editBank() {
    if(selectedBank==='reading') return bankPicker()+adminBox('القصة وأسئلة المسابقة القرائية','تُعرض القصة في الخطوة الأولى والأسئلة في الخطوة الثانية.',
      `<form data-form="story" class="record">${area('نص القصة','story',state.story,'rows="6" maxlength="12000"')}${submitBtn('حفظ القصة')}</form>
      <div class="admin-records">${state.questions.map(q=>`<form data-form="edit-question" ${attr('id',q.id)} class="record">${field('السؤال','question',q.text,'required maxlength="500"')}<div class="button-row">${submitBtn()}${btn('حذف السؤال','delete-question',attr('id',q.id),'btn btn-danger btn-small')}</div></form>`).join('')}</div>
      <form data-form="add-question" class="inline-form">${field('سؤال جديد','question','','required maxlength="500"')}${submitBtn('إضافة سؤال')}</form>`);
    const bank=BANKS[selectedBank];
    const row=(item,create=false)=>`<form data-form="${create?'add-item':'edit-item'}" ${create?'':attr('id',item.id)} class="record"><div class="edit-grid">${bank.fields.map(([key,label])=>(selectedBank==='passages'?area(label,key,item[key],'rows="3" maxlength="4000" required'):field(label,key,item[key],`maxlength="${key==='text'?4000:250}" ${key==='clue'?'':'required'}`))).join('')}
      <label class="edit-field">مستوى المحتوى<select class="input" name="level">${LEVELS.map((n,i)=>`<option value="${OLD_LEVELS[i]}" ${item.level===OLD_LEVELS[i]?'selected':''}>${n}</option>`).join('')}</select></label></div>
      <div class="button-row">${submitBtn(create?'إضافة إلى البنك':'حفظ')}${create?'':btn('حذف','delete-item',attr('id',item.id),'btn btn-danger btn-small')}</div></form>`;
    return bankPicker()+adminBox(bank.name,`عدد المدخلات: ${num(state[selectedBank].length)}. لتطبيق مستوى الصعوبة، صنّف محتوى البنك حسب المستويات.`,
      `<div class="admin-records">${state[selectedBank].map(item=>row(item)).join('')}</div>${row({level:'easy'},true)}`);
  }
  function bankPicker(){return `<nav class="bank-tabs" aria-label="بنوك الأسئلة">${Object.entries({...Object.fromEntries(Object.entries(BANKS).map(([k,v])=>[k,v.name])),reading:'القصة والأسئلة القرائية'}).map(([k,name])=>btn(name,'bank-tab',`${attr('key',k)} aria-pressed="${selectedBank===k}"`,'admin-tab')).join('')}</nav>`;}
  const scoreName=k=>READING.find(s=>s.key===k)?.name||SECTIONS[k];
  function editScores() {
    return adminBox('درجات كل مجموعة','يمكن تعديل الدرجات حسب كل قسم. المسابقة القرائية تجمع درجات خطواتها الثلاث.',state.groups.length?
      `<div class="admin-records">${state.groups.map(g=>`<form data-form="admin-score" ${attr('id',g.id)} class="record"><h4>${esc(g.name)} <span class="badge">المجموع ${num(total(g))}</span></h4><div class="edit-grid">${POINT_KEYS.map(k=>field(scoreName(k),k,g.scores[k],'min="0" max="999999" step="1" inputmode="numeric" required','number')).join('')}</div>${submitBtn('حفظ الدرجات')}</form>`).join('')}</div>`:'<p class="empty">لا توجد مجموعات.</p>')+
      adminBox('آخر تعديلات الدرجات','يمكن التراجع عن آخر تعديل في كل قسم لكل مجموعة.',
      `<div class="history-list">${state.history.filter(h=>group(h.groupId)).slice(0,35).map(h=>{
        const latest=state.history.find(v=>v.groupId===h.groupId&&v.key===h.key);
        return `<div><span><strong>${esc(group(h.groupId)?.name)}</strong> · ${esc(h.reason)}</span><span class="delta">${h.delta>0?'+':'−'}${num(Math.abs(h.delta))}</span>${latest===h?btn('تراجع','undo-score',attr('id',h.id),'btn btn-secondary btn-small'):''}</div>`;
      }).join('')||'<p class="empty">لا توجد تعديلات درجات بعد.</p>'}</div>${btn('تصفير كل الدرجات','clear-scores','','btn btn-danger btn-small')}`);
  }
  function editConnect() {
    const status=remote.url?(remote.lastOk?'مربوط ويجلب البيانات':'مربوط، وآخر محاولة لم تنجح'):'غير مربوط بعد';
    const shared=remote.url?syncLabel():'يتزامن تلقائيًا بعد ربط السكربت.';
    return adminBox('ربط الموقع بسكربت Google Apps Script','الصق رابط النشر (Web app) بعد نشر السكربت. يجلب الموقع من الشيت: الجمل، الكلمات، الذاكرة، المرادفات، النصوص، القصة وأسئلتها.',
      `<form data-form="connect" class="record"><label class="edit-field"><span>رابط السكربت</span><input class="input" name="url" type="url" value="${esc(remote.url)}" placeholder="https://script.google.com/macros/s/…/exec" maxlength="600" dir="ltr"></label>
      <div class="button-row">${submitBtn('حفظ الرابط')}${btn('مزامنة الآن','sync-now','','btn btn-secondary btn-small')}${btn('اختبار وجلب البيانات','sync-remote','','btn btn-secondary btn-small')}${btn('رفع النتائج إلى الشيت','push-scores','','btn btn-secondary btn-small')}</div>
      <p class="subtext">الحالة: ${esc(status)}${remote.lastSync?` · آخر تحديث ${esc(new Date(remote.lastSync).toLocaleString('ar-SA-u-nu-latn'))}`:''}</p>
      <p class="subtext">الإشراف المشترك: ${esc(shared)}</p>
      <p class="subtext">تبويبات الشيت: الجمل (النص، المستوى) · الكلمات (الكلمة، اللغز، المستوى) · الذاكرة (الكلمات، المستوى) · المرادفات (الكلمة، المرادف، البدائل، المستوى) · النصوص (النص، المستوى) · القصة (النص) · أسئلة القصة (السؤال). المستوى: الأول أو الثاني أو الثالث.</p>
      ${remote.message?`<p class="subtext">${esc(remote.message)}</p>`:''}</form>`)+
      adminBox('الإشراف من أكثر من جهاز','عند ربط السكربت تُحفظ الدرجات والإعدادات في تبويب «الحالة» داخل الشيت، فيراها كل مشرف على جهازه. المشرفون يُضافون في تبويب «المشرفون» بالاسم والرمز، ويبقى دخول كل مشرف محفوظًا على جهازه حتى يخرج بنفسه.',
      `<div class="admin-records"><div class="record-line"><strong>المجموعات المشتركة</strong><span>${num(state.groups.length)}</span></div><div class="record-line"><strong>آخر تزامن</strong><span>${syncState.at?esc(new Date(syncState.at).toLocaleString('ar-SA-u-nu-latn')):'—'}</span></div><div class="record-line"><strong>الرسالة</strong><span>${esc(syncState.message||'لا رسالة بعد')}</span></div></div>
      <p class="subtext">أسماء المشاركين تبقى على جهاز المشرف ولا تُرفع إلى الشيت.</p>`)+
      adminBox('المحتوى الحالي','ما يعرضه الموقع الآن. عند ربط السكربت يصبح الشيت هو المصدر.',
      `<div class="admin-records">${Object.entries(BANKS).map(([k,b])=>`<div class="record-line"><strong>${b.name}</strong><span>${num(state[k].length)}</span></div>`).join('')}<div class="record-line"><strong>أسئلة القصة</strong><span>${num(state.questions.length)}</span></div></div>`);
  }
  function editData() {
    return adminBox('ملف الإنجاز','إرفاق PDF هنا يعرضه على جهاز العرض الحالي فقط. للعرض على كل الأجهزة، أضف النسخة المعتمدة باسم achievement-file.pdf إلى ملفات الموقع.',
      `<form data-form="pdf" class="inline-form"><label class="edit-field">ملف PDF (حتى 20 م.ب)<input class="input" name="file" type="file" accept=".pdf,application/pdf" required></label>${submitBtn('حفظ نسخة العرض المحلية')}</form>
      ${btn('إزالة نسخة العرض المحلية','remove-pdf','','btn btn-secondary btn-small')}`)+
      adminBox('النسخ الاحتياطي','ملف JSON يتضمن إعدادات النادي ودرجاته وأسماء المشاركين المضافة. لا يشمل كلمة المرور أو ملف PDF المحلي. احفظه في مكان خاص.',
      `<div class="button-row">${btn('تنزيل نسخة احتياطية','backup','','btn btn-primary btn-small')}${btn('تنزيل HTML خاص','export-html','','btn btn-secondary btn-small')}${btn('ربط ملف JSON محليًا','link-backup','','btn btn-secondary btn-small')}</div><p class="subtext">نسخة HTML الخاصة تعمل بجانب ملفات الموقع ولا تشمل PDF. لا ترفعها إلى مستودع أو رابط مشترك.</p>
      <form data-form="import" class="inline-form"><label class="edit-field">استعادة نسخة JSON<input class="input" name="file" type="file" accept=".json,application/json" required></label>${submitBtn('استعادة البيانات')}</form>`);
  }
  function downloadBackup() {
    const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='فرسان-القراءة.json';document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  const confirmLocal=text=>window.confirm(text);
  function afterEdit(text='حُفظ التعديل.',rerender=true) {
    touchSettings(); save(); render(); if(rerender)renderAdmin(); notify(text);
  }
  async function unlock(form, fd) {
    const display=form.querySelector('.form-status'), submit=form.querySelector('[type=submit]');
    const phrase=String(fd.get('phrase')||'');
    if(phrase.length<8) {display.textContent='استخدم ثمانية أحرف أو أكثر.';return;}
    if(!lockVerifier&&phrase!==fd.get('confirm')) {display.textContent='كلمتا المرور غير متطابقتين.';return;}
    submit.disabled=true;display.textContent='يجري التحقق…';
    try {
      const creating=!lockVerifier;
      const salt=creating?Array.from(crypto.getRandomValues(new Uint8Array(16))):lockVerifier.salt;
      const hash=await passVerifier(phrase,salt);
      if(!creating&&hash!==lockVerifier.hash){display.textContent='كلمة المرور غير صحيحة.';return;}
      if(creating) {
        const next={salt,hash};
        if(!setStored(LOCK,JSON.stringify(next))) {display.textContent='تعذّر حفظ القفل في هذا المتصفح.';return;}
        lockVerifier=next;
      }
      if(!$('#admin').open) return;
      supervisor=true; render();renderAdmin('.admin-tab[aria-pressed="true"]');
    } catch {display.textContent='تعذّر إعداد الإشراف. جرّب متصفحًا حديثًا.';}
    finally {submit.disabled=false;}
  }
  document.addEventListener('submit',async e=>{
    const f=e.target, name=f.dataset.form;
    if(!name) return;
    e.preventDefault();const data=new FormData(f),id=f.dataset.id;
    if(name==='unlock') {await unlock(f,data);return;}
    if(name==='login') {await signIn(f,data);return;}
    if(!supervisor) return;
    const val=(key,max=100)=>clean(data.get(key),max);
    const int=(key,min,max,df)=>clamp(data.get(key),min,max,df);
    if(name==='section-score') {
      const k=val('key'); if(!FIXED.includes(k))return;
      f.querySelectorAll('input[name="score"]').forEach(el=>{const g=group(el.dataset.id);if(g)changeScore(g.id,k,clamp(el.value,0,999999,g.scores[k])-g.scores[k],scoreName(k));});
      notify('حُفظت الدرجات.');return;
    }
    if(name==='edit-group'||name==='add-group') {
      const n=val('name',80); if(!n)return;
      if(name==='edit-group') {const g=group(id);if(!g)return;g.name=n;g.updatedAt=Date.now();g.members=val('members',8100).split(/\r?\n/u).map(x=>clean(x,80)).filter(Boolean).slice(0,100);}
      else {if(state.groups.length>=60)return notify('وصلت إلى الحد الأقصى للمجموعات.');state.groups.push({id:uid(),name:n,members:[],scores:blankScores(),updatedAt:Date.now()});}
    } else if(name==='current-day') {state.currentDay=int('day',1,DAYS,1); activeDay=state.currentDay;}
    else if(name==='edit-day') {if(!state.days[id]||!val('title'))return;state.days[id]={title:val('title'),note:val('note',400)};}
    else if(name==='levels') {
      if(!Object.hasOwn(STRATEGIES,val('strategy'))) return;
      state.strategy=val('strategy');state.times=state.times.map((x,i)=>int('time'+i,25,300,x));state.counts=state.counts.map((x,i)=>int('count'+i,1,12,x));
    } else if(name==='edit-game'||name==='add-game') {
      if(!val('title')) return;
      const fields={title:val('title'),desc:val('desc',250),duration:int('duration',1,1800,60),points:int('points',0,100,5)};
      if(name==='add-game') {if(state.customGames.length>=30)return notify('وصلت إلى الحد الأقصى للمسابقات المضافة.');state.customGames.push({id:uid(),...fields});}
      else {const r=[...state.games,...state.customGames].find(g=>g.id===id);if(!r)return;Object.assign(r,fields);}
    } else if(name==='edit-item'||name==='add-item') {
      const b=BANKS[selectedBank]; if(!b)return;
      const entry={id:name==='add-item'?uid():id,level:val('level'),...Object.fromEntries(b.fields.map(([k])=>[k,val(k,k==='text'?4000:250)]))};
      if(!validBank(selectedBank,entry)||!OLD_LEVELS.includes(entry.level))return notify('تحقق من حقول السؤال ومن تعليمات بنك الأسئلة.');
      if(name==='edit-item') state[selectedBank]=state[selectedBank].map(v=>v.id===id?entry:v);
      else {if(state[selectedBank].length>=200)return notify('وصلت إلى الحد الأقصى لهذا البنك.');state[selectedBank].push(entry);}
      pushBank(selectedBank, name==='add-item'?'add':'edit', entry);
    } else if(name==='connect') {
      const url=val('url',600);
      if(url&&!/^https:\/\/script\.google\.com\//u.test(url)) return notify('الصق رابط script.google.com كما يظهر بعد النشر.');
      remote={...remote,url,message:url?'حُفظ الرابط. اضغط «اختبار وجلب البيانات».':'أُزيل الربط بالسكربت.',lastOk:url?remote.lastOk:false};
      setStored(REMOTE_KEY,JSON.stringify(remote));
      if(url) pullShared(false);
    } else if(name==='story') state.story=val('story',12000);
    else if(name==='edit-question'||name==='add-question') {
      const text=val('question',500);if(!text)return;
      if(name==='edit-question') {const q=state.questions.find(q=>q.id===id);if(!q)return;q.text=text;}
      else {if(state.questions.length>=100)return notify('وصلت إلى الحد الأقصى للأسئلة.');state.questions.push({id:uid(),text});}
    } else if(name==='admin-score') {
      const g=group(id);if(!g)return;
      POINT_KEYS.forEach(k=>changeScore(id,k,int(k,0,999999,g.scores[k])-g.scores[k],`تعديل ${scoreName(k)}`));
    } else if(name==='pdf') {
      const file=data.get('file');
      if(!file||file.size>20*1024*1024||!(await validPdf(file)))return notify('اختر ملف PDF صالحًا لا يتجاوز 20 م.ب.');
      try {await pdfTransaction('write',{file}); f.reset(); render();notify('حُفظ ملف العرض على هذا المتصفح.');} catch {notify('تعذّر حفظ الملف محليًا.');}
      return;
    } else if(name==='import') {
      const file=data.get('file');if(!file?.size||file.size>4*1024*1024)return notify('اختر نسخة JSON يقل حجمها عن 4 م.ب.');
      const raw=parse(await file.text());if(!raw||!Array.isArray(raw.groups)||![1,2].includes(raw.version))return notify('هذه ليست نسخة احتياطية صالحة للنادي.');
      if(!confirmLocal('استعادة النسخة ستستبدل درجات هذا الجهاز وإعداداته. متابعة؟'))return;
      state=normalize(raw);activeDay=state.currentDay;
    } else return;
    afterEdit();
  });

  function closeGame(ask=false) {
    if(!game)return;
    if(ask&&['playing','solved','turnEnd'].includes(game.phase)&&!confirmLocal('هل تريد الخروج؟ تبقى الدرجات المسجّلة، لكن لا يمكن متابعة هذا الدور.'))return;
    clearInterval(clock);clock=null;game=null;
    const stage=$('#stage'); stage.hidden=true; delete stage.dataset.phase;
    document.title='فرسان القراءة | برنامج قرائي لأبطال المرحلة الابتدائية';
  }
  function leaveGame(href='#interactive') {
    if(game&&['playing','solved','turnEnd'].includes(game.phase)&&!confirmLocal('هل تريد الخروج؟ تبقى الدرجات المسجّلة، لكن لا يمكن متابعة هذا الدور.'))return;
    if(location.hash===href) { closeGame(); render(); return; }
    location.hash=href;
  }
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>{const n=d.querySelector('#notice');if(n){n.classList.remove('visible');document.body.append(n);}}));
  $('#openAdminBtn').addEventListener('click',()=>openAdmin());
  document.addEventListener('click',async e=>{
    const button=e.target.closest('[data-do]'); if(!button||button.disabled)return;
    const {do:action,id,key,index,value}=button.dataset;
    switch(action) {
      case 'day': activeDay=clamp(index,1,DAYS,1);render();$(`[data-do="day"][data-index="${activeDay}"]`)?.focus({preventScroll:true});break;
      case 'reading-step': if(READING.some(x=>x.key===key)) {readingKey=key;render();$(`[data-do="reading-step"][data-key="${key}"]`)?.focus({preventScroll:true});}break;
      case 'achievement-scores': showAchievementScores=!showAchievementScores;render();$('[data-do="achievement-scores"]')?.focus({preventScroll:true});break;
      case 'admin': openAdmin('scores');break;
      case 'admin-file': openAdmin('data');break;
      case 'open-room': if(button.dataset.href) location.hash=button.dataset.href;break;
      case 'exit-game': e.preventDefault();leaveGame(button.dataset.href||'#interactive');break;
      case 'prepare-match': if(game?.phase==='setup')startMatch();break;
      case 'begin-turn': if(game?.phase==='ready')beginTurn();break;
      case 'next-turn': if(game?.phase==='turnEnd')nextTurn();break;
      case 'advance': if(game?.phase==='solved')advance();break;
      default:
        if(game&&!$('#stage').hidden) {
          if(game.phase==='solved'&&action==='award') {awardDirect(Number(value));paintSolved(`[data-do="award"][data-value="${Number(value)}"]`);return;}
          if(game.phase!=='playing') return;
          if(performance.now()>=game.deadline) {endTurn(true);return;}
          if(action==='pick')choose(Number(index));
          else if(action==='check-order')checkOrder();
          else if(action==='undo-pick') {game.rd.selected.pop();paintPlay();}
          else if(action==='skip')advance(true);
          else if(action==='hint')hint();
          else if(action==='speed-done')solve(game.def.type==='speed'?'سُجّل وقت القراءة.':'اكتملت الجولة.');
          else if(action==='mark-error') {penalty('سُجّل خطأ.');paintPlay();}
          else if(action==='award') {awardDirect(Number(value));paintPlay();}
          return;
        }
        if(!supervisor||!$('#admin').open) return;
        if(action==='admin-tab'&&Object.hasOwn(ADMIN_TABS,key)) {tab=key;renderAdmin('.admin-tab[aria-pressed="true"]');return;}
        if(action==='bank-tab'&&(['reading',...Object.keys(BANKS)].includes(key))) {selectedBank=key;renderAdmin('.bank-tabs .admin-tab[aria-pressed="true"]');return;}
        if(action==='lock-admin') {if(session){await signOut();return;}supervisor=false;render();renderAdmin();return;}
        if(action==='sync-remote') {await syncRemote(true);return;}
        if(action==='sync-now') {await pullShared(true);await pushShared(false);return;}
        if(action==='push-scores') {await pushScores();return;}
        if(action==='backup') {downloadBackup();return;}
        if(action==='export-html') {downloadPermanent();return;}
        if(action==='link-backup') {await linkBackup();return;}
        if(action==='remove-pdf') {
          if(!confirmLocal('إزالة نسخة PDF المحفوظة في هذا المتصفح؟'))return;
          try {await pdfTransaction('delete');render();notify('أُزيلت نسخة العرض المحلية.');}catch{notify('تعذّرت إزالة الملف.');}return;
        }
        if(action==='delete-group') {
          const g=group(id);if(!g||!confirmLocal(`حذف «${g.name}» ودرجاتها من هذا الجهاز؟`))return;
          state.groups=state.groups.filter(g=>g.id!==id);state.history=state.history.filter(h=>h.groupId!==id);
        } else if(action==='delete-game') {if(!confirmLocal('حذف المسابقة المضافة؟ ستبقى الدرجات المسجلة.'))return;state.customGames=state.customGames.filter(g=>g.id!==id);}
        else if(action==='delete-item'&&Object.hasOwn(BANKS,selectedBank)) {if(!confirmLocal('حذف هذا المدخل من بنك الأسئلة؟'))return;state[selectedBank]=state[selectedBank].filter(item=>item.id!==id);pushBank(selectedBank,'delete',{id});}
        else if(action==='delete-question') {if(!confirmLocal('حذف سؤال القصة؟'))return;state.questions=state.questions.filter(q=>q.id!==id);}
        else if(action==='clear-scores') {
          if(!confirmLocal('تصفير درجات جميع المجموعات من دون حذف أسمائها؟ لا يمكن التراجع عن التصفير.'))return;
          state.groups.forEach(g=>{g.scores=blankScores();});state.history=[];
        } else if(action==='undo-score') {
          const h=state.history.find(v=>v.id===id),g=h&&group(h.groupId);
          if(!g||state.history.find(v=>v.groupId===h.groupId&&v.key===h.key)!==h)return;
          g.scores[h.key]=clamp(g.scores[h.key]-h.delta,0,999999,0);state.history=state.history.filter(v=>v.id!==id);
        } else return;
        afterEdit();
    }
  });
  $('#stageContent').addEventListener('change',e=>{
    const el=e.target;
    if(game?.phase!=='setup')return;
    if(el.name==='match-level')game.level=clamp(el.value,0,2,0);
    else if(el.name==='selection-mode')game.selectionMode=el.value==='custom'?'custom':'all';
    else if(el.name==='match-team'){
      if(el.checked&&game.selected.length<4&&!game.selected.includes(el.value))game.selected.push(el.value);
      if(!el.checked)game.selected=game.selected.filter(x=>x!==el.value);
    } else return;
    const name=el.name,value=el.value;renderStage();
    [...$('#stageContent').querySelectorAll('input')].find(input=>input.name===name&&input.value===value)?.focus({preventScroll:true});
  });
  window.addEventListener('hashchange',()=>render(true));
  window.addEventListener('storage',e=>{
    if(e.key===LOCK) {supervisor=false;lockVerifier=parse(e.newValue);if(game)game.operator=false; if($('#admin').open)renderAdmin();}
    if(e.key===STORAGE&&!game&&!$('#admin').open) {state=normalize(parse(e.newValue));activeDay=state.currentDay;render();}
  });

  function downloadPermanent() {
    const copy=document.documentElement.cloneNode(true);
    ['screen','adminContent','stageContent','notice'].forEach(id=>copy.querySelector(`#${id}`).textContent='');
    copy.querySelector('#welcome').hidden=false;
    ['#stage'].forEach(s=>copy.querySelector(s).hidden=true);
    ['.topbar','.footer','#main-content'].forEach(s=>copy.querySelector(s)?.removeAttribute('hidden'));
    copy.querySelectorAll('dialog').forEach(d=>d.removeAttribute('open'));
    copy.querySelector('#club-embedded-data')?.remove();
    const tag=document.createElement('script');tag.type='application/json';tag.id='club-embedded-data';
    tag.textContent=JSON.stringify(state).replaceAll('<','\\u003c');copy.querySelector('body').append(tag);
    const href=URL.createObjectURL(new Blob(['<!DOCTYPE html>\n'+copy.outerHTML],{type:'text/html;charset=utf-8'}));
    const a=document.createElement('a');a.href=href;a.download='فرسان-القراءة-نسخة-خاصة.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1000);
  }
  let linkedFile=null, linkedWrite=Promise.resolve();
  function writeLinked() {
    if(!linkedFile)return;
    const handle=linkedFile, payload=JSON.stringify(state,null,2);
    linkedWrite=linkedWrite.catch(()=>{}).then(async()=>{const writer=await handle.createWritable();await writer.write(payload);await writer.close();}).catch(()=>{linkedFile=null;notify('توقّف الحفظ في الملف المرتبط. لم تتغير بيانات المتصفح.');});
  }
  async function linkBackup() {
    if(!window.showSaveFilePicker)return notify('الربط غير متاح في هذا المتصفح. استخدم تنزيل نسخة JSON.');
    try {
      linkedFile=await window.showSaveFilePicker({suggestedName:'فرسان-القراءة.json',types:[{description:'JSON',accept:{'application/json':['.json']}}]});
      writeLinked();notify('يرتبط الملف بالنسخ الاحتياطية حتى تغلق هذه الصفحة.');
    } catch(e) {if(e.name!=='AbortError')notify('تعذّر ربط ملف النسخ الاحتياطي.');}
  }

  if(remote.url) {syncRemote(false);pullShared(false);}
  startSharedPolling();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&remote.url)pullShared(false);});
  render();
})();

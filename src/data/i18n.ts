import type { LangCode } from '../types';

export interface LangMeta {
  code: LangCode;
  label: string;
  nativeName: string;
  flag: string;
}

export const LANGUAGES: LangMeta[] = [
  { code: 'ru', label: 'RU', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'uz', label: 'UZ', nativeName: "O'zbek", flag: '🇺🇿' },
  { code: 'tj', label: 'TJ', nativeName: 'Тоҷикӣ', flag: '🇹🇯' },
  { code: 'kg', label: 'KG', nativeName: 'Кыргызча', flag: '🇰🇬' },
  { code: 'kz', label: 'KZ', nativeName: 'Қазақша', flag: '🇰🇿' },
];

export interface TranslationDict {
  topbarStatus: string;
  topbarBoundary: string;
  hubLink: string;
  modeDriver: string;
  modeFleet: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaDriver: string;
  heroCtaFleet: string;
  stat1Val: string;
  stat1Lbl: string;
  stat2Val: string;
  stat2Lbl: string;
  stat3Val: string;
  stat3Lbl: string;
  stat4Val: string;
  stat4Lbl: string;
  filterCityAll: string;
  filterClassAll: string;
  filterDepositAll: string;
  classEconomy: string;
  classComfort: string;
  classComfortPlus: string;
  classBusiness: string;
  depositNone: string;
  depositNominal: string;
  depositFleet: string;
  perDay: string;
  schedule: string;
  callViaGate: string;
  directUnlocked: string;
  idleTag: string;
  seatsLeft: string;
  modalTitle: string;
  modalSubtitle: string;
  modalMaskedLabel: string;
  modalStep1: string;
  modalStep2: string;
  modalStep3: string;
  modalSimulateCall: string;
  modalCalling: string;
  modalQualified: string;
  modalDirectPhone: string;
  modalClose: string;
  calcTitle: string;
  calcSubtitle: string;
  footerNote: string;
}

export const I18N: Record<LangCode, TranslationDict> = {
  ru: {
    topbarStatus: 'MVP v1 · Москва · 40 парков в журнале · 152-ФЗ РФ',
    topbarBoundary: 'Витрина водителей на стоящие машины. Заказы пассажиров не распределяем.',
    hubLink: 'Инвест-Хаб & План',
    modeDriver: 'Витрина для водителя',
    modeFleet: 'Кабинет парка & Калькулятор',
    heroEyebrow: 'GATE · ШЛЮЗ ТАКСИ · 5 ЯЗЫКОВ ИНТЕРФЕЙСА',
    heroTitle: 'Водитель на стоящую машину за 5 дней вместо 14',
    heroSubtitle:
      'Автопарк публикует свободный автомобиль. Водитель откликается на родном языке — русском, узбекском, таджикском, кыргызском или казахском. Звонок идёт через подменный номер с проверкой квалификации.',
    heroCtaDriver: 'Выбрать машину на смену',
    heroCtaFleet: 'Посчитать простой парка',
    stat1Val: '5 языков',
    stat1Lbl: 'RU · UZ · TJ · KG · KZ',
    stat2Val: '5 дней',
    stat2Lbl: 'посадка вместо 14 дней',
    stat3Val: '0 ₽',
    stat3Lbl: 'если нет квалиф. заявок',
    stat4Val: '100%',
    stat4Lbl: 'залог водителя на счёте банка',
    filterCityAll: 'Все города',
    filterClassAll: 'Все классы',
    filterDepositAll: 'Любой залог',
    classEconomy: 'Эконом',
    classComfort: 'Комфорт',
    classComfortPlus: 'Комфорт+',
    classBusiness: 'Бизнес',
    depositNone: 'Без залога',
    depositNominal: 'Номинальный счёт банка',
    depositFleet: 'Залог в парке',
    perDay: '₽/сутки',
    schedule: 'График',
    callViaGate: 'Позвонить через номер GATE',
    directUnlocked: 'Прямой номер открыт',
    idleTag: 'Простой',
    seatsLeft: 'Свободно мест',
    modalTitle: 'Звонок через подменный номер GATE',
    modalSubtitle: 'Прямой телефон парка открывается автоматически после квалифицированного разговора (>25 сек).',
    modalMaskedLabel: 'Подменный номер шлюза:',
    modalStep1: '1. Вы набираете подменный номер GATE — парк видит источник заявки.',
    modalStep2: '2. Система проверяет язык, наличие ВУ и готовность выйти на смену.',
    modalStep3: '3. После квалификации открывается прямой контакт колонного.',
    modalSimulateCall: 'Начать звонок и пройти квалификацию',
    modalCalling: 'Идёт разговор и проверка квалификации...',
    modalQualified: 'Разговор квалифицирован! Заявка засчитана парку.',
    modalDirectPhone: 'Прямой номер парка:',
    modalClose: 'Закрыть',
    calcTitle: 'Калькулятор простоя автопарка (экономика подписки GATE)',
    calcSubtitle: 'Подписка 25 000 / 45 000 / 80 000 ₽/мес считается от возврата простоя ваших машин.',
    footerNote: 'GATE (ШЛЮЗ ТАКСИ) — B2B-витрина и колл-трекинг для автопарков. Поездки пассажиров не распределяются.',
  },
  uz: {
    topbarStatus: 'MVP v1 · Moskva · 40 ta avtopark · 5 tilda interfeys',
    topbarBoundary: "Bo'sh turgan mashinalar uchun haydovchilar vitrinasi. Yo'lovchi buyurtmalari taqsimlanmaydi.",
    hubLink: 'Invest-Xab & Reja',
    modeDriver: 'Haydovchi vitrinasi',
    modeFleet: 'Park kabineti & Kalkulyator',
    heroEyebrow: "GATE · TAKSI SHLYUZI · O'ZBEK TILIDA",
    heroTitle: "Bo'sh turgan mashinaga 14 kun o'rniga 5 kunda haydovchi",
    heroSubtitle:
      "Avtopark bo'sh mashinani e'lon qiladi. Haydovchi o'z ona tilida — o'zbek, rus, tojik, qirg'iz yoki qozoq tilida javob beradi. Qo'ng'iroq GATE himoyalangan raqami orqali o'tadi.",
    heroCtaDriver: 'Smenaga mashina tanlash',
    heroCtaFleet: 'Park zararini hisoblash',
    stat1Val: '5 til',
    stat1Lbl: 'RU · UZ · TJ · KG · KZ',
    stat2Val: '5 kun',
    stat2Lbl: "14 kun o'rniga ishga chiqish",
    stat3Val: '0 ₽',
    stat3Lbl: "sifatli murojaat bo'lmasa",
    stat4Val: '100%',
    stat4Lbl: 'garov puli bank hisobida',
    filterCityAll: 'Barcha shaharlar',
    filterClassAll: 'Barcha klasslar',
    filterDepositAll: 'Har qanday garov',
    classEconomy: 'Ekonom',
    classComfort: 'Komfort',
    classComfortPlus: 'Komfort+',
    classBusiness: 'Biznes',
    depositNone: 'Garovsiz',
    depositNominal: 'Bank nominal hisobi',
    depositFleet: 'Park garovi',
    perDay: '₽/kun',
    schedule: 'Grafik',
    callViaGate: "GATE raqami orqali qo'ng'iroq qilish",
    directUnlocked: "To'g'ridan-to'g'ri raqam ochildi",
    idleTag: "Bo'sh turibdi",
    seatsLeft: "Bo'sh o'rinlar",
    modalTitle: "GATE himoyalangan raqami orqali qo'ng'iroq",
    modalSubtitle: "Sifatli suhbatdan so'ng (>25 soniya) parkning to'g'ridan-to'g'ri raqami avtomatik ochiladi.",
    modalMaskedLabel: 'Shlyuzning vaqtincha raqami:',
    modalStep1: "1. Siz GATE raqamiga qo'ng'iroq qilasiz — park murojaat manbasini ko'radi.",
    modalStep2: '2. Tizim til, haydovchilik guvohnomasi va smenaga chiqishga tayyorligini tekshiradi.',
    modalStep3: "3. Tasdiqlangandan so'ng mexanik/kolonna boshlig'ining raqami ochiladi.",
    modalSimulateCall: "Qo'ng'iroqni boshlash va tasdiqlash",
    modalCalling: 'Suhbat va tekshiruv ketmoqda...',
    modalQualified: 'Murojaat tasdiqlandi! Parkka yozildi.',
    modalDirectPhone: "Parkning to'g'ri raqami:",
    modalClose: 'Yopish',
    calcTitle: 'Avtopark bekor turish kalkulyatori (GATE obuna iqtisodiyoti)',
    calcSubtitle: "25 000 / 45 000 / 80 000 ₽/oylik obuna bekor turgan mashinalar daromadidan qoplanadi.",
    footerNote: 'GATE (SHLYUZ TAKSI) — avtoparklar uchun B2B vitrina. Yo‘lovchi tashish xizmati emas.',
  },
  tj: {
    topbarStatus: 'MVP v1 · Москва · 40 автопарк · 5 забон',
    topbarBoundary: 'Витринаи ронандагон барои мошинҳои хоб. Фармоиши мусофирон тақсим намешавад.',
    hubLink: 'Инвест-Ҳаб & Нақша',
    modeDriver: 'Витринаи ронанда',
    modeFleet: 'Кабинети парк & Ҳисобкунак',
    heroEyebrow: 'GATE · ШЛЮЗИ ТАКСИ · БО ЗАБОНИ ТОҶИКӢ',
    heroTitle: 'Ронанда ба мошини хоб дар 5 рӯз ба ҷои 14 рӯз',
    heroSubtitle:
      'Автопарк мошини озодро нашр мекунад. Ронанда бо забони модарии худ — тоҷикӣ, русӣ, ӯзбекӣ, қирғизӣ ё қазоқӣ посух медиҳад. Занг тавассути рақами махсуси GATE мегузарад.',
    heroCtaDriver: 'Интихоби мошин барои смена',
    heroCtaFleet: 'Ҳисоби бекористии парк',
    stat1Val: '5 забон',
    stat1Lbl: 'RU · UZ · TJ · KG · KZ',
    stat2Val: '5 рӯз',
    stat2Lbl: 'ба ҷои 14 рӯз',
    stat3Val: '0 ₽',
    stat3Lbl: 'агар дархост набошад',
    stat4Val: '100%',
    stat4Lbl: 'гарав дар суратҳисоби бонк',
    filterCityAll: 'Ҳамаи шаҳрҳо',
    filterClassAll: 'Ҳамаи классҳо',
    filterDepositAll: 'Ҳар гуна гарав',
    classEconomy: 'Эконом',
    classComfort: 'Комфорт',
    classComfortPlus: 'Комфорт+',
    classBusiness: 'Бизнес',
    depositNone: 'Бе гарав',
    depositNominal: 'Суратҳисоби бонкӣ',
    depositFleet: 'Гарав дар парк',
    perDay: '₽/рӯз',
    schedule: 'Реҷа',
    callViaGate: 'Занг тавассути рақами GATE',
    directUnlocked: 'Рақами мустақим кушода шуд',
    idleTag: 'Хобидааст',
    seatsLeft: 'Ҷойҳои озод',
    modalTitle: 'Занг тавассути рақами муваққатии GATE',
    modalSubtitle: 'Пас аз сӯҳбати босифат (>25 сония) рақами мустақими парк ба таври худкор кушода мешавад.',
    modalMaskedLabel: 'Рақами муваққатии шлюз:',
    modalStep1: '1. Шумо ба рақами GATE занг мезанед — парк манбаи дархостро мебинад.',
    modalStep2: '2. Низом забон, шаҳодатномаи ронандагӣ ва омодагиро месанҷад.',
    modalStep3: '3. Пас аз тасдиқ, рақами мустақими масъули парк кушода мешавад.',
    modalSimulateCall: 'Оғози занг ва санҷиш',
    modalCalling: 'Сӯҳбат ва санҷиш идома дорад...',
    modalQualified: 'Дархост тасдиқ шуд!',
    modalDirectPhone: 'Рақами мустақими парк:',
    modalClose: 'Пӯшидан',
    calcTitle: 'Ҳисобкунаки бекористии автопарк',
    calcSubtitle: 'Обунаи 25 000 / 45 000 / 80 000 ₽/моҳ аз ҳисоби коҳиши бекористӣ пардохт мешавад.',
    footerNote: 'GATE (ШЛЮЗ ТАКСИ) — витринаи B2B барои автопаркҳо.',
  },
  kg: {
    topbarStatus: 'MVP v1 · Москва · 40 автопарк · 5 тил',
    topbarBoundary: 'Бош турган унааларга айдоочулар витринасы. Жүргүнчү буйрутмалары бөлүштүрүлбөйт.',
    hubLink: 'Инвест-Хаб & План',
    modeDriver: 'Айдоочу витринасы',
    modeFleet: 'Парк кабинети & Эсептегич',
    heroEyebrow: 'GATE · ТАКСИ ШЛЮЗУ · КЫРГЫЗ ТИЛИНДЕ',
    heroTitle: 'Бош турган унаага 14 күндүн ордуна 5 күндө айдоочу',
    heroSubtitle:
      'Автопарк бош унааны жарыялайт. Айдоочу өз эне тилинде — кыргыз, орус, өзбек, тажик же казак тилинде жооп берет. Чалуу GATE корголгон номери аркылуу өтөт.',
    heroCtaDriver: 'Сменага унаа тандоо',
    heroCtaFleet: 'Парктын токтоп туруусун эсептөө',
    stat1Val: '5 тил',
    stat1Lbl: 'RU · UZ · TJ · KG · KZ',
    stat2Val: '5 күн',
    stat2Lbl: '14 күндүн ордуна',
    stat3Val: '0 ₽',
    stat3Lbl: 'сапаттуу чалуу болбосо',
    stat4Val: '100%',
    stat4Lbl: 'күрөө банк эсебинде',
    filterCityAll: 'Бардык шаарлар',
    filterClassAll: 'Бардык класстар',
    filterDepositAll: 'Ар кандай күрөө',
    classEconomy: 'Эконом',
    classComfort: 'Комфорт',
    classComfortPlus: 'Комфорт+',
    classBusiness: 'Бизнес',
    depositNone: 'Күрөөсүз',
    depositNominal: 'Банк номиналдык эсеби',
    depositFleet: 'Парк күрөөсү',
    perDay: '₽/күн',
    schedule: 'График',
    callViaGate: 'GATE номери аркылуу чалуу',
    directUnlocked: 'Түз номер ачылды',
    idleTag: 'Токтоп турат',
    seatsLeft: 'Бош орун',
    modalTitle: 'GATE корголгон номери аркылуу чалуу',
    modalSubtitle: 'Сапаттуу сүйлөшүүдөн кийин (>25 сек) парктын түз номери автоматтык түрдө ачылат.',
    modalMaskedLabel: 'Шлюздун убактылуу номери:',
    modalStep1: '1. Сиз GATE номерине чаласыз — парк өтүнмөнүн булагын көрөт.',
    modalStep2: '2. Система тилди, айдоочулук күбөлүктү жана даярдыкты текшерет.',
    modalStep3: '3. Текшерүүдөн кийин колонна башчысынын түз номери ачылат.',
    modalSimulateCall: 'Чалууну баштоо жана текшерүү',
    modalCalling: 'Сүйлөшүү жана текшерүү жүрүп жатат...',
    modalQualified: 'Өтүнмө тастыкталды!',
    modalDirectPhone: 'Парктын түз номери:',
    modalClose: 'Жабуу',
    calcTitle: 'Автопарктын токтоп туруу эсептегичи',
    calcSubtitle: '25 000 / 45 000 / 80 000 ₽/ай жазылуу унаалардын токтоп калуусун азайтуудан жабылат.',
    footerNote: 'GATE (ШЛЮЗ ТАКСИ) — автопарктар үчүн B2B витрина.',
  },
  kz: {
    topbarStatus: 'MVP v1 · Мәскеу · 40 автопарк · 5 тіл',
    topbarBoundary: 'Бос тұрған көліктерге жүргізушілер витринасы. Жолаушы тапсырыстары бөлінбейді.',
    hubLink: 'Инвест-Хаб & Жоспар',
    modeDriver: 'Жүргізуші витринасы',
    modeFleet: 'Парк кабинеті & Калькулятор',
    heroEyebrow: 'GATE · ТАКСИ ШЛЮЗІ · ҚАЗАҚ ТІЛІНДЕ',
    heroTitle: 'Бос тұрған көлікке 14 күннің орнына 5 күнде жүргізуші',
    heroSubtitle:
      'Автопарк бос көлікті жариялайды. Жүргізуші өз ана тілінде — қазақ, орыс, өзбек, тәжік немесе қырғыз тілінде жауап береді. Қоңырау GATE қорғалған нөмірі арқылы өтеді.',
    heroCtaDriver: 'Ауысымға көлік таңдау',
    heroCtaFleet: 'Парктің бос тұруын есептеу',
    stat1Val: '5 тіл',
    stat1Lbl: 'RU · UZ · TJ · KG · KZ',
    stat2Val: '5 күн',
    stat2Lbl: '14 күннің орнына',
    stat3Val: '0 ₽',
    stat3Lbl: 'сапалы өтінім болмаса',
    stat4Val: '100%',
    stat4Lbl: 'кепілпұл банк шотында',
    filterCityAll: 'Барлық қалалар',
    filterClassAll: 'Барлық кластар',
    filterDepositAll: 'Кез келген кепілпұл',
    classEconomy: 'Эконом',
    classComfort: 'Комфорт',
    classComfortPlus: 'Комфорт+',
    classBusiness: 'Бизнес',
    depositNone: 'Кепілпұлсыз',
    depositNominal: 'Банк номиналды шоты',
    depositFleet: 'Парк кепілпұлы',
    perDay: '₽/тәулік',
    schedule: 'Кесте',
    callViaGate: 'GATE нөмірі арқылы қоңырау шалу',
    directUnlocked: 'Тікелей нөмір ашылды',
    idleTag: 'Бос тұр',
    seatsLeft: 'Бос орын',
    modalTitle: 'GATE қорғалған нөмірі арқылы қоңырау',
    modalSubtitle: 'Сапалы сөйлесуден кейін (>25 сек) парктің тікелей нөмірі автоматты түрде ашылады.',
    modalMaskedLabel: 'Шлюздің уақытша нөмірі:',
    modalStep1: '1. Сіз GATE нөміріне қоңырау шаласыз — парк өтінім көзін көреді.',
    modalStep2: '2. Жүйе тілді, жүргізуші куәлігін және дайындықты тексереді.',
    modalStep3: '3. Расталғаннан кейін колонна басшысының тікелей нөмірі ашылады.',
    modalSimulateCall: 'Қоңырауды бастау және тексеру',
    modalCalling: 'Сөйлесу және тексеру жүріп жатыр...',
    modalQualified: 'Өтінім расталды!',
    modalDirectPhone: 'Парктің тікелей нөмірі:',
    modalClose: 'Жабу',
    calcTitle: 'Автопарктің бос тұру калькуляторы',
    calcSubtitle: '25 000 / 45 000 / 80 000 ₽/ай жазылым бос тұрған көліктерді іске қосудан өтеледі.',
    footerNote: 'GATE (ШЛЮЗ ТАКСИ) — автопарктерге арналған B2B витрина.',
  },
};

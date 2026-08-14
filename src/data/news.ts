export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Qurilish" | "Investitsiya" | "Tadbir" | "Infratuzilma";
  date: string;
  views: number;
  trending: boolean;
};

export const news: NewsItem[] = [
  {
    slug: "tower-72-foiz",
    title: "Yangi O'zbekiston Tower qurilishi 72 foizga yetdi",
    excerpt:
      "54 qavatli minoraning karkas ishlari yakunlandi, fasad shisha panellarini o'rnatish boshlandi.",
    category: "Qurilish",
    date: "2026-07-24",
    views: 12480,
    trending: true,
  },
  {
    slug: "investitsiya-forumi",
    title: "Hududda xalqaro investitsiya forumi o'tkaziladi",
    excerpt:
      "Grand Expo markazida 30 dan ortiq davlatdan investorlar ishtirokida forum tashkil etiladi.",
    category: "Investitsiya",
    date: "2026-07-18",
    views: 9310,
    trending: true,
  },
  {
    slug: "metro-yangi-liniya",
    title: "Metroning yangi liniyasi loyihasi tasdiqlandi",
    excerpt: "Yangi liniya hududni shahar markazi bilan 14 daqiqada bog'laydi.",
    category: "Infratuzilma",
    date: "2026-07-11",
    views: 7620,
    trending: false,
  },
  {
    slug: "sayr-kochasi-festival",
    title: "Sayr ko'chasida yozgi festival boshlandi",
    excerpt:
      "Bir oy davom etadigan festivalda konsertlar, gastro-bozor va ko'cha teatri kutilmoqda.",
    category: "Tadbir",
    date: "2026-07-04",
    views: 15240,
    trending: true,
  },
  {
    slug: "villalar-birinchi-navbat",
    title: "Ko'l bo'yi villalarining birinchi navbati topshirildi",
    excerpt: "28 ta villa egalariga topshirildi, qolgan uylar 2028-yilgacha yakunlanadi.",
    category: "Qurilish",
    date: "2026-06-26",
    views: 6180,
    trending: false,
  },
  {
    slug: "yashil-hudud-kengaytiriladi",
    title: "Yashil hududlar maydoni 30 foizga kengaytiriladi",
    excerpt: "Kelgusi ikki yilda 120 000 dan ortiq daraxt ekilishi rejalashtirilgan.",
    category: "Infratuzilma",
    date: "2026-06-15",
    views: 8450,
    trending: false,
  },
];

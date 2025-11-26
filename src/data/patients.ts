// src/data/patients.ts

export type StatusCategory =
  | "planning"    // Планирующие беременность
  | "pregnant"    // Беременные
  | "chronic"     // Хронические состояния
  | "cycle"       // Цикл / нарушения
  | "forty_plus"; // 40+ (пред/климакс, климакс)

export type LabValue = {
  name: string;
  value: number | string;
  unit?: string;
  ref?: string;
};

export type ChatMessage = {
  id: string;
  from: "doctor" | "patient";
  text: string;
  createdAt: string;
};

export type ReferralStatus = "planned" | "completed";

export type Referral = {
  id: string;
  title: string;
  templateKey: string | null;
  tests: string[];
  plannedDate: string; // YYYY-MM-DD
  status: ReferralStatus;
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  statusCategory: StatusCategory;
  pregnancyWeek?: number;

  // оценка здоровья 1–5
  healthScore: number;

  // финансы по пациентке (сумма направленных услуг, в тенге)
  totalServicesAmount: number;

  generalProfile: LabValue[];
  hemostasisProfile: LabValue[];
  thyroidProfile: LabValue[];
  infectionsProfile: LabValue[];
  tumorMarkersProfile: LabValue[];
  screeningProfile: LabValue[];

  chat: ChatMessage[];

  referrals: Referral[];
};

export const patients: Patient[] = [
  {
    id: "1",
    name: "Иванова Анна",
    age: 29,
    statusCategory: "planning",
    pregnancyWeek: undefined,
    healthScore: 3,
    totalServicesAmount: 120000,
    generalProfile: [
      { name: "Гемоглобин", value: 110, unit: "г/л", ref: "120–150" },
      { name: "Ферритин", value: 8, unit: "нг/мл", ref: "15–150" },
      { name: "Витамин D", value: 18, unit: "нг/мл", ref: "30–100" },
    ],
    hemostasisProfile: [
      { name: "D-димер", value: 250, unit: "нг/мл", ref: "< 500" },
    ],
    thyroidProfile: [
      { name: "ТТГ", value: 4.5, unit: "мЕд/л", ref: "0.4–4.0" },
      { name: "FT4", value: 11.5, unit: "пмоль/л", ref: "10–22" },
      { name: "Анти-ТПО", value: 80, unit: "МЕ/мл", ref: "< 35" },
    ],
    infectionsProfile: [
      { name: "Краснуха IgG", value: "отрицат.", ref: "положит." },
      { name: "Краснуха IgM", value: "отрицат." },
      { name: "ВПЧ 16/18", value: "не обнаружено" },
      { name: "PAP-тест", value: "NILM", ref: "норма" },
    ],
    tumorMarkersProfile: [
      { name: "CA 125", value: 18, unit: "Ед/мл", ref: "< 35" },
      { name: "HE4", value: 42, unit: "пмоль/л", ref: "< 70" },
    ],
    screeningProfile: [
      { name: "Бета-ХГЧ (II триместр)", value: "-", ref: "" },
    ],
    chat: [
      {
        id: "c1",
        from: "patient",
        text: "Доктор, я сдала анализы, посмотрите, пожалуйста.",
        createdAt: "2025-01-10T09:15:00Z",
      },
      {
        id: "c2",
        from: "doctor",
        text: "Анна, вижу анализы, позже сегодня пришлю комментарий.",
        createdAt: "2025-01-10T10:05:00Z",
      },
    ],
    referrals: [
      {
        id: "r1",
        title: "Подготовка к беременности — базовый скрининг",
        templateKey: "preg_planning",
        tests: [
          "ОАК",
          "ОАМ",
          "Витамин D",
          "Ферритин",
          "ТТГ, FT4, анти-ТПО",
          "TORCH (краснуха, ЦМВ, токсоплазмоз)",
        ],
        plannedDate: "2025-01-15",
        status: "planned",
      },
    ],
  },
  {
    id: "2",
    name: "Серикова Айгуль",
    age: 32,
    statusCategory: "pregnant",
    pregnancyWeek: 20,
    healthScore: 4,
    totalServicesAmount: 250000,
    generalProfile: [
      { name: "Гемоглобин", value: 118, unit: "г/л", ref: "110–150 (бер.)" },
      { name: "Ферритин", value: 15, unit: "нг/мл", ref: "15–150" },
    ],
    hemostasisProfile: [
      { name: "D-димер", value: 750, unit: "нг/мл", ref: "до 1000 (бер.)" },
      { name: "Фибриноген", value: 4.2, unit: "г/л", ref: "2–4" },
    ],
    thyroidProfile: [
      { name: "ТТГ", value: 2.1, unit: "мЕд/л", ref: "0.1–2.5 (I триместр)" },
    ],
    infectionsProfile: [
      { name: "Токсоплазмоз IgG", value: "положит.", ref: "перенесена" },
      { name: "Токсоплазмоз IgM", value: "отрицат." },
      { name: "ЦМВ IgG", value: "положит." },
      { name: "ЦМВ IgM", value: "отрицат." },
    ],
    tumorMarkersProfile: [],
    screeningProfile: [
      { name: "Пренатальный скрининг II триместр", value: "низкий риск" },
    ],
    chat: [
      {
        id: "c3",
        from: "doctor",
        text: "Айгуль, по скринингу всё спокойно, продолжаем наблюдение по плану.",
        createdAt: "2025-01-08T14:00:00Z",
      },
    ],
    referrals: [
      {
        id: "r2",
        title: "Обязательные анализы 20–21 неделя",
        templateKey: "preg_week20",
        tests: ["ОАК", "ОАМ", "Глюкоза", "Коагулограмма", "УЗИ плода"],
        plannedDate: "2025-01-20",
        status: "planned",
      },
    ],
  },
  {
    id: "3",
    name: "Ахметова Жанар",
    age: 41,
    statusCategory: "forty_plus",
    pregnancyWeek: undefined,
    healthScore: 3,
    totalServicesAmount: 90000,
    generalProfile: [
      { name: "Гемоглобин", value: 130, unit: "г/л", ref: "120–150" },
      { name: "Холестерин общий", value: 6.2, unit: "ммоль/л", ref: "< 5.0" },
    ],
    hemostasisProfile: [],
    thyroidProfile: [
      { name: "ТТГ", value: 3.8, unit: "мЕд/л", ref: "0.4–4.0" },
    ],
    infectionsProfile: [],
    tumorMarkersProfile: [
      { name: "CA 125", value: 24, unit: "Ед/мл", ref: "< 35" },
    ],
    screeningProfile: [],
    chat: [],
    referrals: [],
  },
  {
    id: "4",
    name: "Муратова Дина",
    age: 25,
    statusCategory: "cycle",
    pregnancyWeek: undefined,
    healthScore: 2,
    totalServicesAmount: 60000,
    generalProfile: [
      { name: "Гемоглобин", value: 123, unit: "г/л", ref: "120–150" },
    ],
    hemostasisProfile: [],
    thyroidProfile: [
      { name: "ТТГ", value: 4.8, unit: "мЕд/л", ref: "0.4–4.0" },
      { name: "Анти-ТПО", value: 120, unit: "МЕ/мл", ref: "< 35" },
    ],
    infectionsProfile: [
      { name: "ВПЧ 16/18", value: "обнаружено" },
      { name: "PAP-тест", value: "ASC-US" },
    ],
    tumorMarkersProfile: [],
    screeningProfile: [],
    chat: [
      {
        id: "c4",
        from: "patient",
        text: "Мне страшно из-за ВПЧ, это очень опасно?",
        createdAt: "2025-01-11T18:20:00Z",
      },
    ],
    referrals: [
      {
        id: "r3",
        title: "Углублённое обследование шейки матки",
        templateKey: "hpv_cervix",
        tests: [
          "Кольпоскопия",
          "ПАП-тест (пересмотр)",
          "ВПЧ количественный",
        ],
        plannedDate: "2025-01-18",
        status: "planned",
      },
    ],
  },
];

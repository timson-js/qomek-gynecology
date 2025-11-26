// src/data/analytics.ts
import type { StatusCategory } from "./patients";

export type DailyStats = {
  date: string; // '2025-01-01'
  totalPatients: number;
  totalAmount: number; // общая сумма направлений, ₸
  doctorRevenue?: number; // можно не хранить, а считать 10%
  byCategory: {
    [key in StatusCategory]?: {
      patients: number;
      amount: number;
    };
  };
};

export const dailyStatsMock: DailyStats[] = [
  {
    date: "2025-01-01",
    totalPatients: 8,
    totalAmount: 180000,
    byCategory: {
      planning: { patients: 2, amount: 40000 },
      pregnant: { patients: 3, amount: 80000 },
      chronic: { patients: 1, amount: 20000 },
      cycle: { patients: 1, amount: 25000 },
      forty_plus: { patients: 1, amount: 15000 },
    },
  },
  {
    date: "2025-01-02",
    totalPatients: 7,
    totalAmount: 150000,
    byCategory: {
      planning: { patients: 1, amount: 20000 },
      pregnant: { patients: 3, amount: 70000 },
      chronic: { patients: 1, amount: 30000 },
      cycle: { patients: 1, amount: 15000 },
      forty_plus: { patients: 1, amount: 15000 },
    },
  },
  {
    date: "2025-01-03",
    totalPatients: 10,
    totalAmount: 220000,
    byCategory: {
      planning: { patients: 3, amount: 60000 },
      pregnant: { patients: 4, amount: 100000 },
      chronic: { patients: 1, amount: 30000 },
      cycle: { patients: 1, amount: 20000 },
      forty_plus: { patients: 1, amount: 10000 },
    },
  },
  {
    date: "2025-01-04",
    totalPatients: 12,
    totalAmount: 280000,
    byCategory: {
      planning: { patients: 4, amount: 80000 },
      pregnant: { patients: 5, amount: 120000 },
      chronic: { patients: 1, amount: 40000 },
      cycle: { patients: 1, amount: 25000 },
      forty_plus: { patients: 1, amount: 15000 },
    },
  },
  {
    date: "2025-01-05",
    totalPatients: 9,
    totalAmount: 200000,
    byCategory: {
      planning: { patients: 2, amount: 50000 },
      pregnant: { patients: 4, amount: 90000 },
      chronic: { patients: 1, amount: 30000 },
      cycle: { patients: 1, amount: 20000 },
      forty_plus: { patients: 1, amount: 10000 },
    },
  },
  {
    date: "2025-01-06",
    totalPatients: 11,
    totalAmount: 240000,
    byCategory: {
      planning: { patients: 3, amount: 70000 },
      pregnant: { patients: 5, amount: 110000 },
      chronic: { patients: 1, amount: 35000 },
      cycle: { patients: 1, amount: 15000 },
      forty_plus: { patients: 1, amount: 10000 },
    },
  },
  {
    date: "2025-01-07",
    totalPatients: 6,
    totalAmount: 130000,
    byCategory: {
      planning: { patients: 1, amount: 30000 },
      pregnant: { patients: 3, amount: 60000 },
      chronic: { patients: 1, amount: 20000 },
      cycle: { patients: 1, amount: 15000 },
      forty_plus: { patients: 0, amount: 5000 },
    },
  },
  {
    date: "2025-01-08",
    totalPatients: 13,
    totalAmount: 300000,
    byCategory: {
      planning: { patients: 4, amount: 90000 },
      pregnant: { patients: 6, amount: 140000 },
      chronic: { patients: 1, amount: 40000 },
      cycle: { patients: 1, amount: 20000 },
      forty_plus: { patients: 1, amount: 10000 },
    },
  },
  {
    date: "2025-01-09",
    totalPatients: 10,
    totalAmount: 230000,
    byCategory: {
      planning: { patients: 3, amount: 70000 },
      pregnant: { patients: 4, amount: 100000 },
      chronic: { patients: 1, amount: 35000 },
      cycle: { patients: 1, amount: 20000 },
      forty_plus: { patients: 1, amount: 5000 },
    },
  },
  {
    date: "2025-01-10",
    totalPatients: 14,
    totalAmount: 320000,
    byCategory: {
      planning: { patients: 5, amount: 120000 },
      pregnant: { patients: 6, amount: 140000 },
      chronic: { patients: 1, amount: 30000 },
      cycle: { patients: 1, amount: 20000 },
      forty_plus: { patients: 1, amount: 10000 },
    },
  },
];

// src/components/Dashboard.tsx
import { useMemo, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { patients } from "../data/patients";
import type { StatusCategory } from "../data/patients";
import { dailyStatsMock } from "../data/analytics";

const STATUS_LABELS: Record<StatusCategory, string> = {
  planning: "Планирующие беременность",
  pregnant: "Беременные",
  chronic: "Хронич. состояния",
  cycle: "Цикл / нарушения",
  forty_plus: "40+ (пред/климакс)",
};

const STATUS_COLORS: Record<StatusCategory, string> = {
  planning: "#FD385B",
  pregnant: "#FF8A65",
  chronic: "#4DB6AC",
  cycle: "#9575CD",
  forty_plus: "#FFCA28",
};

type DashboardMode = "patients" | "amount";

function getGreeting(name: string) {
  const hour = new Date().getHours();
  let phrase: string;
  if (hour < 5) phrase = "Доброй ночи";
  else if (hour < 12) phrase = "Доброе утро";
  else if (hour < 18) phrase = "Добрый день";
  else phrase = "Добрый вечер";
  return `${phrase}, ${name}!`;
}

export function Dashboard() {
  const doctorName = "Тэранэ Айдыновна";
  const [activeCategory, setActiveCategory] = useState<StatusCategory | "all">("all");
  const [mode, setMode] = useState<DashboardMode>("patients");

  const greeting = getGreeting(doctorName);

  // агрегаты по пациентам
  const { totalAmount, doctorRevenue, totalPatients, pieData } = useMemo(() => {
    let totalAmount = 0;
    const counts: Record<StatusCategory, number> = {
      planning: 0,
      pregnant: 0,
      chronic: 0,
      cycle: 0,
      forty_plus: 0,
    };
    const amounts: Record<StatusCategory, number> = {
      planning: 0,
      pregnant: 0,
      chronic: 0,
      cycle: 0,
      forty_plus: 0,
    };

    patients.forEach((p) => {
      totalAmount += p.totalServicesAmount;
      counts[p.statusCategory] += 1;
      amounts[p.statusCategory] += p.totalServicesAmount;
    });

    const pieData = (Object.keys(counts) as StatusCategory[]).map((key) => ({
      name: STATUS_LABELS[key],
      code: key,
      count: counts[key],
      amount: amounts[key],
      value: mode === "patients" ? counts[key] : amounts[key],
    }));

    const doctorRevenue = totalAmount * 0.1; // 10% для врача

    return {
      totalAmount,
      doctorRevenue,
      totalPatients: patients.length,
      pieData,
    };
  }, [mode]);

  // данные для линейного графика
  const lineData = useMemo(() => {
    return dailyStatsMock.map((d) => {
      let value: number;
      if (mode === "patients") {
        value =
          activeCategory === "all"
            ? d.totalPatients
            : d.byCategory[activeCategory]?.patients ?? 0;
      } else {
        value =
          activeCategory === "all"
            ? d.totalAmount
            : d.byCategory[activeCategory]?.amount ?? 0;
      }

      return {
        date: d.date.slice(5), // MM-DD
        value,
      };
    });
  }, [activeCategory, mode]);

  const lineYAxisLabel = mode === "patients" ? "Пациентки" : "Сумма, ₸";

  // Итоги дня (для вечернего сценария)
  const todayStats = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    const todayData = dailyStatsMock.find((d) => d.date === today);
    if (todayData) {
      return todayData;
    }
    // Если нет данных на сегодня, берем последний день
    return dailyStatsMock[dailyStatsMock.length - 1];
  }, []);

  return (
    <div className="space-y-3">
      {/* Приветствие + короткий обзор */}
      <div className="bg-gradient-to-r from-[#FD385B]/10 to-[#FD385B]/5 rounded-xl border-2 border-[#FD385B]/30 shadow-sm p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-[#FD385B] uppercase tracking-wide mb-1">
              Ваш рабочий день
            </div>
            <h2 className="text-2xl font-bold text-[#FD385B] mt-1">{greeting}</h2>
          </div>
          <span className="text-xs text-slate-500">
            {new Date().toLocaleDateString("ru-RU")}
          </span>
        </div>
        <p className="text-xs text-slate-600">
          В системе <span className="font-semibold">{totalPatients}</span>{" "}
          пациенток. Назначено на{" "}
          <span className="font-semibold">{totalAmount.toLocaleString()} ₸</span>,{" "}
          доход (10%) —{" "}
          <span className="font-semibold text-[#FD385B]">
            {doctorRevenue.toLocaleString()} ₸
          </span>
        </p>

        {/* Переключатель режима аналитики */}
        <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-xs">
          <button
            onClick={() => setMode("patients")}
            className={`px-2 py-0.5 rounded-full transition-colors ${
              mode === "patients"
                ? "bg-white text-[#FD385B] shadow-sm font-medium"
                : "text-slate-600"
            }`}
          >
            По пациенткам
          </button>
          <button
            onClick={() => setMode("amount")}
            className={`px-2 py-0.5 rounded-full transition-colors ${
              mode === "amount"
                ? "bg-white text-[#FD385B] shadow-sm font-medium"
                : "text-slate-600"
            }`}
          >
            По сумме
          </button>
        </div>
      </div>

      {/* Карточки-метрики */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <MetricCard title="Всего пациенток" value={totalPatients.toString()} />
        <MetricCard
          title="Сумма направлений"
          value={totalAmount.toLocaleString() + " ₸"}
        />
        <MetricCard
          title="Доход врача (10%)"
          value={doctorRevenue.toLocaleString() + " ₸"}
          accent
        />
      </div>

      {/* Диаграммы */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Pie chart */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-3">
          <div className="flex justify-between items-center mb-1">
            <h3 className="text-sm font-semibold">
              Структура по статусам
            </h3>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={70}
                  onClick={(data: any) => {
                    setActiveCategory(data.payload.code as StatusCategory);
                  }}
                >
                  {pieData.map((entry, index) => {
                    const cat = entry.code as StatusCategory;
                    return (
                      <Cell key={`cell-${index}`} fill={STATUS_COLORS[cat]} />
                    );
                  })}
                </Pie>
                <Tooltip
                  formatter={(value: any) =>
                    mode === "patients"
                      ? [`${value} пациенток`, "Количество"]
                      : [`${Number(value).toLocaleString()} ₸`, "Сумма"]
                  }
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-1.5 text-[10px]">
            {(Object.keys(STATUS_LABELS) as StatusCategory[]).map((key) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-1.5 py-0.5 rounded-full border transition-colors ${
                  activeCategory === key
                    ? "border-[#FD385B] text-[#FD385B] bg-[#FD385B]/5"
                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                {STATUS_LABELS[key]}
              </button>
            ))}
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-1.5 py-0.5 rounded-full border transition-colors ${
                activeCategory === "all"
                  ? "border-[#FD385B] text-[#FD385B] bg-[#FD385B]/5"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              Все
            </button>
          </div>
        </div>

        {/* Line chart – детализация по дням/месяцам */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-3">
          <div className="flex justify-between items-center mb-1">
            <h3 className="text-sm font-semibold">
              Динамика{" "}
              {mode === "patients" ? "пациенток" : "суммы"}{" "}
              {activeCategory === "all"
                ? "(все)"
                : `(${STATUS_LABELS[activeCategory]})`}
            </h3>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#64748b" />
                <YAxis
                  allowDecimals={false}
                  stroke="#64748b"
                  label={{
                    value: lineYAxisLabel,
                    angle: -90,
                    position: "insideLeft",
                  }}
                />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  name={mode === "patients" ? "Пациенток" : "Сумма, ₸"}
                  stroke="#FD385B"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#FD385B" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Итоги дня — акцентная карточка */}
      <div className="rounded-xl border border-[#FD385B]/30 bg-[#FD385B]/5 p-3 shadow-sm">
        <h2 className="text-base font-semibold mb-1 text-[#FD385B]">
          Итоги дня для {doctorName}
        </h2>
        <div className="text-xs text-slate-700 space-y-1.5 mt-2">
          <p>
            Сегодня было просмотрено{" "}
            <span className="font-semibold text-[#FD385B]">
              {todayStats.totalPatients} пациенток
            </span>
            . Назначено услуг на сумму{" "}
            <span className="font-semibold text-[#FD385B]">
              {todayStats.totalAmount.toLocaleString()} ₸
            </span>
            , ваш доход составил{" "}
            <span className="font-semibold text-[#FD385B]">
              {(todayStats.totalAmount * 0.1).toLocaleString()} ₸
            </span>
            .
          </p>
          <p>
            По категориям: планирующие —{" "}
            {todayStats.byCategory.planning?.patients || 0} (
            {todayStats.byCategory.planning?.amount.toLocaleString() || 0} ₸),
            беременные — {todayStats.byCategory.pregnant?.patients || 0} (
            {todayStats.byCategory.pregnant?.amount.toLocaleString() || 0} ₸),
            хронические — {todayStats.byCategory.chronic?.patients || 0} (
            {todayStats.byCategory.chronic?.amount.toLocaleString() || 0} ₸),
            нарушения цикла — {todayStats.byCategory.cycle?.patients || 0} (
            {todayStats.byCategory.cycle?.amount.toLocaleString() || 0} ₸), 40+ —{" "}
            {todayStats.byCategory.forty_plus?.patients || 0} (
            {todayStats.byCategory.forty_plus?.amount.toLocaleString() || 0} ₸).
          </p>
          <p className="text-[10px] text-slate-500 mt-2">
            В этой версии MVP можно вывести, сколько пациенток вы сегодня
            просмотрели, по скольким анализам дали комментарий и с кем стоит
            связаться завтра. Позже сюда можно добавить реальную статистику из
            системы и отдельную кнопку, чтобы "закрыть день".
          </p>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  accent,
}: {
  title: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-3">
      <div className="text-[10px] text-slate-500 mb-0.5">{title}</div>
      <div
        className={`text-lg font-semibold ${
          accent ? "text-[#FD385B]" : "text-slate-900"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

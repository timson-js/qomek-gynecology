// src/App.tsx
import { useMemo, useState } from "react";
import {
  patients as initialPatients,
  type Patient,
  type ChatMessage,
  type LabValue,
  type Referral,
} from "./data/patients";
import { Dashboard } from "./components/Dashboard";
import { getGeneralProfileSummary } from "./ai/generalProfileSummary";
import { getHemostasisSummary } from "./ai/hemostasisSummary";
import { getThyroidSummary } from "./ai/thyroidSummary";
import { getInfectionsSummary } from "./ai/infectionsSummary";
import { getTumorMarkersSummary } from "./ai/tumorMarkersSummary";

type View = "dashboard" | "patients";
type Tab = "general" | "hemostasis" | "thyroid" | "infect" | "tumor" | "chat";

// Шаблоны направлений (подсказки)
const REFERRAL_TEMPLATES: {
  key: string;
  label: string;
  tests: string[];
}[] = [
  {
    key: "preg_planning",
    label: "Подготовка к беременности",
    tests: [
      "ОАК",
      "ОАМ",
      "Витамин D",
      "Ферритин",
      "ТТГ, FT4, анти-ТПО",
      "TORCH (краснуха, ЦМВ, токсоплазмоз)",
      "Сифилис, ВИЧ, гепатиты",
    ],
  },
  {
    key: "preg_week20",
    label: "Беременность 20–21 неделя",
    tests: [
      "ОАК",
      "ОАМ",
      "Глюкоза",
      "Коагулограмма",
      "УЗИ плода",
      "Оценка шейки матки",
    ],
  },
  {
    key: "anemia_control",
    label: "Контроль анемии",
    tests: ["ОАК", "Ферритин", "Витамин B12", "Фолиевая кислота"],
  },
  {
    key: "thyroid",
    label: "Щитовидная железа и репродукция",
    tests: [
      "ТТГ",
      "FT4",
      "FT3",
      "Анти-ТПО",
      "Ферритин",
      "Витамин D",
    ],
  },
  {
    key: "hpv_cervix",
    label: "HPV + шейка матки",
    tests: ["ПАП-тест", "Кольпоскопия", "ВПЧ количественный"],
  },
];

function App() {
  const [activeView, setActiveView] = useState<View>("dashboard");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(
    initialPatients[0] ?? null
  );
  const [activeTab, setActiveTab] = useState<Tab>("general");

  // локальное состояние чата
  const initialChat = useMemo(() => {
    const byId: Record<string, ChatMessage[]> = {};
    initialPatients.forEach((p) => {
      byId[p.id] = p.chat ?? [];
    });
    return byId;
  }, []);
  const [chatByPatient, setChatByPatient] =
    useState<Record<string, ChatMessage[]>>(initialChat);

  // локальное состояние направлений
  const initialReferrals = useMemo(() => {
    const byId: Record<string, Referral[]> = {};
    initialPatients.forEach((p) => {
      byId[p.id] = p.referrals ?? [];
    });
    return byId;
  }, []);
  const [referralsByPatient, setReferralsByPatient] =
    useState<Record<string, Referral[]>>(initialReferrals);

  const [isReferralPanelOpen, setReferralPanelOpen] = useState(false);

  const patients = initialPatients;

  const handleSendMessage = (patientId: string, text: string) => {
    setChatByPatient((prev) => {
      const existing = prev[patientId] ?? [];
      const msg: ChatMessage = {
        id: Date.now().toString(),
        from: "doctor",
        text,
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        [patientId]: [...existing, msg],
      };
    });
  };

  const handleCreateReferral = (
    patientId: string,
    referral: Omit<Referral, "id" | "status">
  ) => {
    setReferralsByPatient((prev) => {
      const existing = prev[patientId] ?? [];
      const newReferral: Referral = {
        ...referral,
        id: Date.now().toString(),
        status: "planned",
      };
      return {
        ...prev,
        [patientId]: [...existing, newReferral],
      };
    });
  };

  const handleDownloadResults = (p: Patient) => {
    // пока заглушка для MVP
    alert(`Скачивание результатов для ${p.name} будет реализовано позднее.`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Sidebar */}
      <aside className="w-72 border-r bg-white p-4 flex flex-col gap-4">
        <div>
          <div className="text-xs text-slate-500">Кабинет врача</div>
          <h1 className="text-xl font-semibold">Гинекология · MVP</h1>
          <div className="mt-1 text-xs text-slate-500">
            Врач: <span className="font-medium">Тэранэ Айдыновна</span>
          </div>
        </div>

        {/* Переключатель вида */}
        <div className="mb-2 flex gap-2">
          <button
            onClick={() => setActiveView("dashboard")}
            className={`flex-1 px-3 py-2 rounded-lg text-sm border ${
              activeView === "dashboard"
                ? "bg-[#FD385B] text-white border-[#FD385B]"
                : "bg-white text-slate-700 border-slate-200"
            }`}
          >
            Дашборд
          </button>
          <button
            onClick={() => setActiveView("patients")}
            className={`flex-1 px-3 py-2 rounded-lg text-sm border ${
              activeView === "patients"
                ? "bg-[#FD385B] text-white border-[#FD385B]"
                : "bg-white text-slate-700 border-slate-200"
            }`}
          >
            Пациентки
          </button>
        </div>

        {/* Список пациенток */}
        <div>
          <div className="text-xs text-slate-500 mb-1">Список пациенток</div>
          <div className="flex-1 overflow-y-auto flex flex-col gap-2 max-h-[70vh]">
            {patients.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedPatient(p);
                  setActiveView("patients");
                  setActiveTab("general");
                }}
                className={`w-full text-left px-3 py-2 rounded-lg border text-sm hover:bg-slate-100 ${
                  selectedPatient?.id === p.id
                    ? "border-[#FD385B] bg-[#FD385B]/5"
                    : "border-slate-200"
                }`}
              >
                <div className="font-medium flex justify-between items-center">
                  <span>{p.name}</span>
                  <HealthScoreBadge small score={p.healthScore} />
                </div>
                <div className="text-xs text-slate-500">
                  {p.age} лет · {renderStatusCategory(p)}
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 overflow-y-auto">
        {activeView === "dashboard" && <Dashboard />}

        {activeView === "patients" && selectedPatient && (
          <div className="max-w-6xl mx-auto flex flex-col gap-4">
            {/* Header пациента */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold">
                  {selectedPatient.name}
                </h2>
                <div className="text-sm text-slate-500 flex items-center gap-2">
                  <span>
                    {selectedPatient.age} лет ·{" "}
                    {renderStatusCategory(selectedPatient)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="text-xs text-slate-400 uppercase">
                      Здоровье
                    </span>
                    <HealthScoreBadge score={selectedPatient.healthScore} />
                  </span>
                </div>
              </div>

              {/* Кнопки действий */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownloadResults(selectedPatient)}
                  className="px-3 py-2 rounded-lg text-sm border border-slate-200 bg-white hover:bg-slate-50"
                >
                  Скачать результаты
                </button>
                <button
                  onClick={() => setReferralPanelOpen(true)}
                  className="px-3 py-2 rounded-lg text-sm bg-[#FD385B] text-white hover:bg-[#e43150]"
                >
                  Создать направление
                </button>
              </div>
            </div>

            {/* Плашка напоминаний по анализам */}
            <DueReferralsBanner
              referrals={referralsByPatient[selectedPatient.id] ?? []}
            />

            {/* Панель создания направления */}
            {isReferralPanelOpen && (
              <ReferralPanel
                onClose={() => setReferralPanelOpen(false)}
                onCreate={(data) => {
                  handleCreateReferral(selectedPatient.id, data);
                  setReferralPanelOpen(false);
                }}
              />
            )}

            {/* Табы */}
            <div className="border-b flex gap-4 mt-2 text-sm">
              <TabButton
                label="Общий профиль"
                value="general"
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
              <TabButton
                label="Гемостаз"
                value="hemostasis"
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
              <TabButton
                label="Щитовидка и гормоны"
                value="thyroid"
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
              <TabButton
                label="Инфекции / TORCH / ИППП"
                value="infect"
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
              <TabButton
                label="Онкомаркеры / скрининг"
                value="tumor"
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
              <TabButton
                label="Чат"
                value="chat"
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
            </div>

            {/* Контент по табам */}
            {activeTab !== "chat" && (
              <>
                <div className="mt-4 grid grid-cols-3 gap-6">
                  {/* Таблица анализов */}
                  <div className="col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    {activeTab === "general" && (
                      <>
                        <h3 className="font-semibold mb-3">Общий профиль</h3>
                        <LabTable labs={selectedPatient.generalProfile} />
                      </>
                    )}

                    {activeTab === "hemostasis" && (
                      <>
                        <h3 className="font-semibold mb-3">Гемостаз</h3>
                        <LabTable labs={selectedPatient.hemostasisProfile} />
                      </>
                    )}

                    {activeTab === "thyroid" && (
                      <>
                        <h3 className="font-semibold mb-3">
                          Щитовидка и гормоны
                        </h3>
                        <LabTable labs={selectedPatient.thyroidProfile} />
                      </>
                    )}

                    {activeTab === "infect" && (
                      <>
                        <h3 className="font-semibold mb-3">
                          Инфекции / TORCH / ИППП
                        </h3>
                        <LabTable labs={selectedPatient.infectionsProfile} />
                      </>
                    )}

                    {activeTab === "tumor" && (
                      <>
                        <h3 className="font-semibold mb-3">
                          Онкомаркеры / скрининг
                        </h3>
                        <LabTable
                          labs={[
                            ...selectedPatient.tumorMarkersProfile,
                            ...selectedPatient.screeningProfile,
                          ]}
                        />
                      </>
                    )}
                  </div>

                  {/* AI-резюме */}
                  <div className="col-span-1 bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col gap-3">
                    <h3 className="font-semibold">AI-резюме для врача</h3>
                    <p className="text-xs text-slate-500 mb-1">
                      Черновик подсказок по данным анализам. Не заменяет
                      клиническое мышление.
                    </p>

                    {activeTab === "general" && (
                      <ul className="text-sm space-y-2">
                        {getGeneralProfileSummary(
                          selectedPatient.generalProfile
                        ).map((line, idx) => (
                          <li
                            key={idx}
                            className="bg-[#FD385B]/5 border border-[#FD385B]/20 rounded-lg px-3 py-2"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeTab === "hemostasis" && (
                      <ul className="text-sm space-y-2">
                        {getHemostasisSummary(
                          selectedPatient.hemostasisProfile
                        ).map((line, idx) => (
                          <li
                            key={idx}
                            className="bg-[#FD385B]/5 border border-[#FD385B]/20 rounded-lg px-3 py-2"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeTab === "thyroid" && (
                      <ul className="text-sm space-y-2">
                        {getThyroidSummary(
                          selectedPatient.thyroidProfile
                        ).map((line, idx) => (
                          <li
                            key={idx}
                            className="bg-[#FD385B]/5 border border-[#FD385B]/20 rounded-lg px-3 py-2"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeTab === "infect" && (
                      <ul className="text-sm space-y-2">
                        {getInfectionsSummary(
                          selectedPatient.infectionsProfile
                        ).map((line, idx) => (
                          <li
                            key={idx}
                            className="bg-[#FD385B]/5 border border-[#FD385B]/20 rounded-lg px-3 py-2"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeTab === "tumor" && (
                      <ul className="text-sm space-y-2">
                        {getTumorMarkersSummary([
                          ...selectedPatient.tumorMarkersProfile,
                          ...selectedPatient.screeningProfile,
                        ]).map((line, idx) => (
                          <li
                            key={idx}
                            className="bg-[#FD385B]/5 border border-[#FD385B]/20 rounded-lg px-3 py-2"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Блок направлений для конкретной пациентки */}
                <div className="mt-2 bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                  <h3 className="font-semibold mb-2">
                    Направления на анализы и обследования
                  </h3>
                  <PatientReferralsList
                    referrals={referralsByPatient[selectedPatient.id] ?? []}
                    onReassign={(referral) => {
                      handleCreateReferral(selectedPatient.id, {
                        title: referral.title,
                        templateKey: referral.templateKey,
                        tests: referral.tests,
                        plannedDate: new Date().toISOString().split('T')[0], // сегодняшняя дата
                      });
                    }}
                  />
                </div>
              </>
            )}

            {activeTab === "chat" && (
              <div className="mt-4 bg-white rounded-xl shadow-sm border border-slate-200 p-4 h-[480px] flex flex-col">
                <h3 className="font-semibold mb-3">
                  Чат с пациенткой {selectedPatient.name}
                </h3>
                <ChatTab
                  messages={chatByPatient[selectedPatient.id] ?? []}
                  onSend={(text) => handleSendMessage(selectedPatient.id, text)}
                />
              </div>
            )}
          </div>
        )}

        {activeView === "patients" && !selectedPatient && (
          <div>Выберите пациентку слева.</div>
        )}
      </main>
    </div>
  );
}

/* Вспомогательные компоненты */

function renderStatusCategory(p: Patient) {
  switch (p.statusCategory) {
    case "planning":
      return "Планирует беременность";
    case "pregnant":
      return `Беременность ${
        p.pregnancyWeek ? `${p.pregnancyWeek} нед.` : ""
      }`;
    case "chronic":
      return "Хронич. гинекологическое состояние";
    case "cycle":
      return "Цикл / нарушения";
    case "forty_plus":
      return "40+ (пред/климакс)";
    default:
      return "";
  }
}

function TabButton(props: {
  label: string;
  value: Tab;
  activeTab: Tab;
  setActiveTab: (t: Tab) => void;
}) {
  const { label, value, activeTab, setActiveTab } = props;
  const active = activeTab === value;
  return (
    <button
      onClick={() => setActiveTab(value)}
      className={`px-3 py-2 -mb-px border-b-2 text-sm ${
        active
          ? "border-[#FD385B] text-[#FD385B] font-medium"
          : "border-transparent text-slate-500 hover:text-slate-700"
      }`}
    >
      {label}
    </button>
  );
}

type HealthScoreBadgeProps = { score: number; small?: boolean };

function HealthScoreBadge({ score, small }: HealthScoreBadgeProps) {
  const clamped = Math.max(1, Math.min(5, score));
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full ${
        small ? "px-1.5 py-0.5 text-xs" : "px-2 py-1 text-sm"
      } bg-[#FD385B]/10 text-[#FD385B] font-semibold`}
    >
      {clamped}
    </div>
  );
}

function LabTable({ labs }: { labs: LabValue[] }) {
  if (!labs || labs.length === 0) {
    return (
      <div className="text-sm text-slate-500">
        Для этого профиля пока нет данных.
      </div>
    );
  }

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-xs text-slate-500 border-b">
          <th className="py-1 pr-2">Показатель</th>
          <th className="py-1 pr-2">Значение</th>
          <th className="py-1 pr-2">Референс</th>
        </tr>
      </thead>
      <tbody>
        {labs.map((l, idx) => (
          <tr key={idx} className="border-b last:border-0">
            <td className="py-1 pr-2">{l.name}</td>
            <td className="py-1 pr-2">
              {l.value}{" "}
              {l.unit && (
                <span className="text-xs text-slate-500">{l.unit}</span>
              )}
            </td>
            <td className="py-1 pr-2 text-xs text-slate-500">{l.ref}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ChatTab({
  messages,
  onSend,
}: {
  messages: ChatMessage[];
  onSend: (text: string) => void;
}) {
  const [text, setText] = useState("");

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-2 mb-3 pr-1">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${
              m.from === "doctor"
                ? "ml-auto bg-[#FD385B] text-white rounded-br-sm"
                : "mr-auto bg-slate-100 text-slate-800 rounded-bl-sm"
            }`}
          >
            <div>{m.text}</div>
            <div className="text-[10px] opacity-70 mt-1">
              {new Date(m.createdAt).toLocaleString("ru-RU", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          onSend(text.trim());
          setText("");
        }}
        className="flex gap-2"
      >
        <input
          className="flex-1 border border-slate-200 rounded-full px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FD385B]/40"
          placeholder="Напишите пациентке..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-full text-sm font-medium bg-[#FD385B] text-white hover:bg-[#e43150]"
        >
          Отправить
        </button>
      </form>
    </div>
  );
}

/* Плашка напоминаний: когда подошло время по направлению */

function DueReferralsBanner({ referrals }: { referrals: Referral[] }) {
  const today = new Date().toISOString().slice(0, 10);
  const due = referrals.filter(
    (r) => r.status === "planned" && r.plannedDate <= today
  );

  if (due.length === 0) return null;

  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 flex flex-col gap-1">
      <div className="font-semibold">
        Напоминание: по этой пациентке подошло время контрольных анализов
      </div>
      <ul className="list-disc list-inside">
        {due.map((r) => (
          <li key={r.id}>
            <span className="font-medium">{r.title}</span>{" "}
            <span className="text-xs text-amber-700">
              (плановая дата: {r.plannedDate})
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Список направлений для пациентки */

function PatientReferralsList({ 
  referrals, 
  onReassign 
}: { 
  referrals: Referral[];
  onReassign: (referral: Referral) => void;
}) {
  if (!referrals.length) {
    return (
      <div className="text-sm text-slate-500">
        Пока нет созданных направлений. Используйте кнопку «Создать
        направление», чтобы добавить план обследований.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {referrals.map((r) => (
        <div
          key={r.id}
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm flex flex-col gap-2"
        >
          <div className="flex justify-between items-center">
            <div className="font-medium">{r.title}</div>
            <div className="text-xs text-slate-500">
              Плановая дата:{" "}
              <span className="font-medium">{r.plannedDate}</span>
            </div>
          </div>
          <div className="text-xs text-slate-500">
            Тесты: {r.tests.join(", ")}
          </div>
          <div className="flex justify-between items-center">
            <div className="text-xs">
              Статус:{" "}
              <span
                className={
                  r.status === "planned"
                    ? "text-amber-600"
                    : "text-emerald-600"
                }
              >
                {r.status === "planned" ? "Запланировано" : "Выполнено"}
              </span>
            </div>
            <button
              onClick={() => onReassign(r)}
              className="px-2 py-1 text-xs rounded-lg border border-[#FD385B] text-[#FD385B] hover:bg-[#FD385B]/5 transition-colors"
            >
              Назначить повторно
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* Панель создания направления */

function ReferralPanel({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (
    data: Omit<Referral, "id" | "status">
  ) => void;
}) {
  const [title, setTitle] = useState("");
  const [templateKey, setTemplateKey] = useState<string | "">("");
  const [testsText, setTestsText] = useState("");
  const [date, setDate] = useState("");

  const handleTemplateChange = (value: string) => {
    setTemplateKey(value);
    const tpl = REFERRAL_TEMPLATES.find((t) => t.key === value);
    if (tpl) {
      setTitle(tpl.label);
      setTestsText(tpl.tests.join("\n"));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      alert("Выберите дату сдачи анализов");
      return;
    }
    const tests = testsText
      .split("\n")
      .map((t) => t.trim())
      .filter(Boolean);

    onCreate({
      title: title || "Направление на анализы",
      templateKey: templateKey || null,
      tests,
      plannedDate: date,
    });
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-md p-4 flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-sm">
          Создание направления на анализы
        </h3>
        <button
          onClick={onClose}
          className="text-xs text-slate-500 hover:text-slate-700"
        >
          Закрыть
        </button>
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-3 text-sm">
        <div className="col-span-1 flex flex-col gap-2">
          <label className="flex flex-col gap-1">
            <span className="text-xs text-slate-500">Шаблон направления</span>
            <select
              value={templateKey}
              onChange={(e) => handleTemplateChange(e.target.value)}
              className="border border-slate-200 rounded-lg px-2 py-1 text-sm"
            >
              <option value="">Без шаблона</option>
              {REFERRAL_TEMPLATES.map((tpl) => (
                <option key={tpl.key} value={tpl.key}>
                  {tpl.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs text-slate-500">Название направления</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-slate-200 rounded-lg px-2 py-1 text-sm"
              placeholder="Например: Контроль анемии"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs text-slate-500">
              Дата сдачи анализов
            </span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border border-slate-200 rounded-lg px-2 py-1 text-sm"
            />
          </label>
        </div>

        <div className="col-span-2 flex flex-col gap-2">
          <label className="flex flex-col gap-1 h-full">
            <span className="text-xs text-slate-500">
              Перечень анализов и обследований (по одному в строке)
            </span>
            <textarea
              value={testsText}
              onChange={(e) => setTestsText(e.target.value)}
              className="border border-slate-200 rounded-lg px-2 py-1 text-sm min-h-[120px]"
              placeholder="ОАК&#10;ОАМ&#10;Витамин D&#10;ТТГ, FT4"
            />
          </label>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 rounded-lg text-xs border border-slate-200 bg-white hover:bg-slate-50"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs bg-[#FD385B] text-white hover:bg-[#e43150]"
            >
              Сохранить направление
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default App;

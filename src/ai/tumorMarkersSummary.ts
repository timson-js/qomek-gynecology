// src/ai/tumorMarkersSummary.ts
import type { LabValue } from "../data/patients";

export function getTumorMarkersSummary(labs: LabValue[]): string[] {
  const summary: string[] = [];

  const ca125 = labs.find(l => l.name.toLowerCase().includes("ca 125") || l.name.toLowerCase().includes("са 125"));
  const ca153 = labs.find(l => l.name.toLowerCase().includes("ca 15-3") || l.name.toLowerCase().includes("са 15-3"));
  const he4 = labs.find(l => l.name.toLowerCase().includes("he4"));
  const betaHCG = labs.find(l => l.name.toLowerCase().includes("хгч") || l.name.toLowerCase().includes("hcg"));
  const afp = labs.find(l => l.name.toLowerCase().includes("афп") || l.name.toLowerCase().includes("afp"));
  const pappa = labs.find(l => l.name.toLowerCase().includes("papp"));

  // CA 125
  if (ca125 && typeof ca125.value === "number") {
    if (ca125.value > 35) {
      summary.push(
        "CA 125 повышен. Может быть связан с эндометриозом, воспалительными процессами органов малого таза или другими состояниями. Требуется оценка в контексте клинической картины и при необходимости дообследование."
      );
    } else {
      summary.push(
        "CA 125 в пределах референсных значений."
      );
    }
  }

  // CA 15-3
  if (ca153 && typeof ca153.value === "number") {
    if (ca153.value > 25) {
      summary.push(
        "CA 15-3 повышен. Может быть связан с различными состояниями, не только онкологическими. Требуется оценка в контексте клинической картины."
      );
    } else {
      summary.push(
        "CA 15-3 в пределах референсных значений."
      );
    }
  }

  // HE4
  if (he4 && typeof he4.value === "number") {
    if (he4.value > 70) {
      summary.push(
        "HE4 повышен. В сочетании с другими показателями может быть значим. Требуется оценка в контексте клинической картины и при необходимости дообследование."
      );
    } else {
      summary.push(
        "HE4 в пределах референсных значений."
      );
    }
  }

  // Пренатальный скрининг
  if (betaHCG && typeof betaHCG.value === "number") {
    // Для I триместра
    if (betaHCG.value > 200000) {
      summary.push(
        "Бета-ХГЧ значительно повышен для I триместра. Требуется оценка в контексте срока беременности и при необходимости дообследование."
      );
    } else if (betaHCG.value < 50000 && betaHCG.value > 0) {
      summary.push(
        "Бета-ХГЧ ниже ожидаемых значений для I триместра. Требуется оценка в контексте срока беременности и при необходимости контроль в динамике."
      );
    }
  }

  if (pappa && typeof pappa.value === "number") {
    if (pappa.value > 2.0) {
      summary.push(
        "PAPP-A повышен для I триместра. Требуется оценка в контексте других показателей пренатального скрининга."
      );
    } else if (pappa.value < 0.5) {
      summary.push(
        "PAPP-A снижен для I триместра. Требуется оценка в контексте других показателей пренатального скрининга и при необходимости консультация генетика."
      );
    }
  }

  if (afp && typeof afp.value === "number") {
    // Референсы для II триместра обычно зависят от срока, но для примера
    if (afp.value > 2.5) {
      summary.push(
        "АФП повышен для II триместра. Требуется оценка в контексте других показателей пренатального скрининга и при необходимости консультация генетика."
      );
    } else if (afp.value < 0.5) {
      summary.push(
        "АФП снижен для II триместра. Требуется оценка в контексте других показателей пренатального скрининга и при необходимости консультация генетика."
      );
    }
  }

  if (summary.length === 0) {
    summary.push("Показатели онкомаркеров и пренатального скрининга в пределах референсных значений.");
  }

  return summary;
}


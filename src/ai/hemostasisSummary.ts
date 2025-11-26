// src/ai/hemostasisSummary.ts
import type { LabValue } from "../data/patients";

export function getHemostasisSummary(labs: LabValue[]): string[] {
  const summary: string[] = [];

  const dDimer = labs.find(l => l.name.toLowerCase().includes("d-димер"));
  const fibrinogen = labs.find(l => l.name.toLowerCase().includes("фибриноген"));
  const antithrombin = labs.find(l => l.name.toLowerCase().includes("антитромбин"));
  const rfmk = labs.find(l => l.name.toLowerCase().includes("рфмк"));
  const lupusAnticoagulant = labs.find(l => l.name.toLowerCase().includes("волчаночный"));
  const apttv = labs.find(l => l.name.toLowerCase().includes("ачтв"));
  const inr = labs.find(l => l.name.toLowerCase().includes("мно") || l.name.toLowerCase().includes("протромбин"));

  // D-димер
  if (dDimer && typeof dDimer.value === "number") {
    if (dDimer.value > 500) {
      summary.push(
        "D-димер повышен. При беременности это может быть физиологично, но требует оценки в контексте клинической картины и анамнеза."
      );
    }
  }

  // Фибриноген
  if (fibrinogen && typeof fibrinogen.value === "number") {
    if (fibrinogen.value > 4.0) {
      summary.push(
        "Фибриноген выше референсных значений, что может указывать на активацию системы свертывания или воспалительный процесс."
      );
    } else if (fibrinogen.value < 2.0) {
      summary.push(
        "Фибриноген ниже референсных значений, требуется оценка системы гемостаза."
      );
    }
  }

  // Антитромбин III
  if (antithrombin && typeof antithrombin.value === "number") {
    if (antithrombin.value < 80) {
      summary.push(
        "Антитромбин III снижен, что может увеличивать риск тромбообразования. Требуется оценка в контексте клинической картины."
      );
    } else if (antithrombin.value > 120) {
      summary.push(
        "Антитромбин III повышен, что обычно не является клинически значимым."
      );
    }
  }

  // РФМК
  if (rfmk && typeof rfmk.value === "number") {
    if (rfmk.value > 4.0) {
      summary.push(
        "РФМК повышен, что может указывать на активацию внутрисосудистого свертывания. Требуется оценка в динамике."
      );
    }
  }

  // Волчаночный антикоагулянт
  if (lupusAnticoagulant && typeof lupusAnticoagulant.value === "string") {
    const value = lupusAnticoagulant.value.toLowerCase();
    if (value.includes("положит") || value.includes("обнаруж")) {
      summary.push(
        "Обнаружен волчаночный антикоагулянт, что может быть значимо при планировании беременности и требует консультации гематолога."
      );
    }
  }

  // АЧТВ
  if (apttv && typeof apttv.value === "number") {
    if (apttv.value > 35) {
      summary.push(
        "АЧТВ удлинен, что может указывать на нарушения в системе свертывания. Требуется оценка."
      );
    } else if (apttv.value < 25) {
      summary.push(
        "АЧТВ укорочен, что может указывать на гиперкоагуляцию."
      );
    }
  }

  // МНО
  if (inr && typeof inr.value === "number") {
    if (inr.value > 1.15) {
      summary.push(
        "МНО выше референсных значений, требуется оценка системы свертывания."
      );
    } else if (inr.value < 0.85) {
      summary.push(
        "МНО ниже референсных значений, что может указывать на гиперкоагуляцию."
      );
    }
  }

  if (summary.length === 0) {
    summary.push("Существенных отклонений по показателям гемостаза не выявлено.");
  }

  return summary;
}


// src/ai/generalProfileSummary.ts
import type { LabValue } from "../data/patients";

export function getGeneralProfileSummary(labs: LabValue[]): string[] {
  const summary: string[] = [];

  const hb = labs.find(l => l.name.toLowerCase().includes("гемоглобин"));
  const ferritin = labs.find(l => l.name.toLowerCase().includes("ферритин"));
  const vitD = labs.find(l => l.name.toLowerCase().includes("витамин d"));
  const alt = labs.find(l => l.name.toLowerCase().includes("алт"));
  const ast = labs.find(l => l.name.toLowerCase().includes("аст"));
  const bilirubin = labs.find(l => l.name.toLowerCase().includes("билирубин"));
  const creatinine = labs.find(l => l.name.toLowerCase().includes("креатинин"));
  const skf = labs.find(l => l.name.toLowerCase().includes("скф"));
  const cholesterol = labs.find(l => l.name.toLowerCase().includes("холестерин общий"));
  const ldl = labs.find(l => l.name.toLowerCase().includes("лпнп"));
  const hdl = labs.find(l => l.name.toLowerCase().includes("лпвп"));
  const triglycerides = labs.find(l => l.name.toLowerCase().includes("триглицериды"));
  const esr = labs.find(l => l.name.toLowerCase().includes("соэ"));
  const homocysteine = labs.find(l => l.name.toLowerCase().includes("гомоцистеин"));

  // Анемия
  if (hb && ferritin && typeof hb.value === "number" && typeof ferritin.value === "number") {
    if (hb.value < 120 && ferritin.value < 15) {
      summary.push(
        "Признаки возможной железодефицитной анемии (понижены гемоглобин и ферритин). Рекомендуется учесть это при планировании беременности/наблюдении."
      );
    } else if (hb.value < 120) {
      summary.push(
        "Гемоглобин ниже референсных значений, целесообразно оценить жалобы и питание, при необходимости — наблюдение в динамике."
      );
    } else if (ferritin.value < 15) {
      summary.push(
        "Ферритин снижен, что может указывать на дефицит железа даже при нормальном гемоглобине. Рекомендуется контроль."
      );
    }
  }

  // Витамин D
  if (vitD && typeof vitD.value === "number") {
    if (vitD.value < 30) {
      summary.push(
        "Уровень витамина D ниже целевого диапазона, возможно, потребуется коррекция по решению врача."
      );
    }
  }

  // Печень
  if (alt && ast && typeof alt.value === "number" && typeof ast.value === "number") {
    if (alt.value > 31 || ast.value > 31) {
      summary.push(
        "Повышены показатели печеночных ферментов (АЛТ/АСТ), рекомендуется оценка функции печени и при необходимости дообследование."
      );
    }
  }

  if (bilirubin && typeof bilirubin.value === "number" && bilirubin.value > 20.5) {
    summary.push(
      "Билирубин выше референсных значений, требуется оценка функции печени."
    );
  }

  // Почки
  if (creatinine && typeof creatinine.value === "number" && creatinine.value > 97) {
    summary.push(
      "Креатинин выше референсных значений, рекомендуется оценка функции почек."
    );
  }

  if (skf && typeof skf.value === "number" && skf.value < 90) {
    summary.push(
      "СКФ ниже целевого значения, требуется оценка функции почек и при необходимости консультация нефролога."
    );
  }

  // Липиды
  if (cholesterol && typeof cholesterol.value === "number" && cholesterol.value > 5.2) {
    summary.push(
      "Общий холестерин выше целевого значения, рекомендуется оценка липидного профиля и при необходимости коррекция."
    );
  }

  if (ldl && typeof ldl.value === "number" && ldl.value > 3.0) {
    summary.push(
      "ЛПНП выше целевого значения, что может увеличивать сердечно-сосудистый риск."
    );
  }

  if (hdl && typeof hdl.value === "number" && hdl.value < 1.0) {
    summary.push(
      "ЛПВП ниже целевого значения, рекомендуется оценка липидного профиля."
    );
  }

  if (triglycerides && typeof triglycerides.value === "number" && triglycerides.value > 1.7) {
    summary.push(
      "Триглицериды выше референсных значений, рекомендуется оценка липидного профиля."
    );
  }

  // Воспаление
  if (esr && typeof esr.value === "number" && esr.value > 20) {
    summary.push(
      "СОЭ повышена, что может указывать на воспалительный процесс. Рекомендуется оценка в контексте клинической картины."
    );
  }

  // Гомоцистеин
  if (homocysteine && typeof homocysteine.value === "number" && homocysteine.value > 15) {
    summary.push(
      "Гомоцистеин повышен, что может быть значимо при планировании беременности. Рекомендуется оценка и при необходимости коррекция."
    );
  }

  if (summary.length === 0) {
    summary.push("Существенных отклонений по общему профилю в данный момент не выявлено.");
  }

  return summary;
}


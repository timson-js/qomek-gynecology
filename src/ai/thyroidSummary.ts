// src/ai/thyroidSummary.ts
import type { LabValue } from "../data/patients";

export function getThyroidSummary(labs: LabValue[]): string[] {
  const summary: string[] = [];

  const tsh = labs.find(l => l.name.toLowerCase().includes("ттг"));
  const ft4 = labs.find(l => l.name.toLowerCase().includes("ft4") || l.name.toLowerCase().includes("т4"));
  const antiTPO = labs.find(l => l.name.toLowerCase().includes("анти-тпо") || l.name.toLowerCase().includes("атпо"));
  const fsh = labs.find(l => l.name.toLowerCase().includes("фсг"));
  const lh = labs.find(l => l.name.toLowerCase().includes("лг"));
  const progesterone = labs.find(l => l.name.toLowerCase().includes("прогестерон"));
  const estradiol = labs.find(l => l.name.toLowerCase().includes("эстрадиол"));

  // Тиреоидный профиль
  if (tsh && typeof tsh.value === "number") {
    if (tsh.value > 4.0) {
      if (ft4 && typeof ft4.value === "number" && ft4.value < 10) {
        summary.push(
          "ТТГ повышен, FT4 снижен — возможен гипотиреоз. Особенно значимо при планировании беременности/беременности, требуется консультация эндокринолога."
        );
      } else {
        summary.push(
          "ТТГ выше референсного диапазона, возможен субклинический гипотиреоз. Особенно значимо при планировании беременности/беременности."
        );
      }
    } else if (tsh.value < 0.4) {
      if (ft4 && typeof ft4.value === "number" && ft4.value > 22) {
        summary.push(
          "ТТГ снижен, FT4 повышен — возможен гипертиреоз. Требуется консультация эндокринолога."
        );
      } else {
        summary.push(
          "ТТГ ниже референсного диапазона, возможен субклинический гипертиреоз. Требуется оценка."
        );
      }
    }
  }

  // Анти-ТПО
  if (antiTPO && typeof antiTPO.value === "number") {
    if (antiTPO.value > 35) {
      summary.push(
        "Анти-ТПО повышен, что указывает на возможный аутоиммунный тиреоидит. Особенно значимо при планировании беременности, требуется наблюдение и при необходимости консультация эндокринолога."
      );
    }
  }

  // Репродуктивные гормоны
  if (fsh && typeof fsh.value === "number") {
    if (fsh.value > 12.5) {
      summary.push(
        "ФСГ повышен, что может указывать на снижение овариального резерва. Требуется оценка в контексте возраста и репродуктивных планов."
      );
    } else if (fsh.value < 3.5) {
      summary.push(
        "ФСГ снижен, что может указывать на гипофункцию гипофиза или другие эндокринные нарушения."
      );
    }
  }

  if (lh && typeof lh.value === "number") {
    if (lh.value > 12.6) {
      summary.push(
        "ЛГ повышен, требуется оценка в контексте менструального цикла."
      );
    } else if (lh.value < 2.4) {
      summary.push(
        "ЛГ снижен, что может указывать на гипофункцию гипофиза."
      );
    }
  }

  if (progesterone && typeof progesterone.value === "number") {
    // Для небеременных
    if (progesterone.value < 0.3) {
      summary.push(
        "Прогестерон очень низкий, что может соответствовать ранней фолликулярной фазе или недостаточности лютеиновой фазы."
      );
    } else if (progesterone.value > 2.2 && progesterone.value < 25) {
      // Возможно лютеиновая фаза, но не беременность
      summary.push(
        "Прогестерон в диапазоне лютеиновой фазы, что соответствует нормальному менструальному циклу."
      );
    }
  }

  if (estradiol && typeof estradiol.value === "number") {
    if (estradiol.value < 68) {
      summary.push(
        "Эстрадиол очень низкий, что может соответствовать ранней фолликулярной фазе или гипофункции яичников."
      );
    }
  }

  if (summary.length === 0) {
    summary.push("Показатели тиреоидного и репродуктивного профиля в пределах референсных значений.");
  }

  return summary;
}


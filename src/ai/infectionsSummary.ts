// src/ai/infectionsSummary.ts
import type { LabValue } from "../data/patients";

export function getInfectionsSummary(labs: LabValue[]): string[] {
  const summary: string[] = [];

  const rubellaIgG = labs.find(l => l.name.toLowerCase().includes("краснуха") && l.name.toLowerCase().includes("igg"));
  const rubellaIgM = labs.find(l => l.name.toLowerCase().includes("краснуха") && l.name.toLowerCase().includes("igm"));
  const cmvIgG = labs.find(l => l.name.toLowerCase().includes("цмв") && l.name.toLowerCase().includes("igg"));
  const cmvIgM = labs.find(l => l.name.toLowerCase().includes("цмв") && l.name.toLowerCase().includes("igm"));
  const cmvAvidity = labs.find(l => l.name.toLowerCase().includes("цмв") && l.name.toLowerCase().includes("авидность"));
  const toxoIgG = labs.find(l => l.name.toLowerCase().includes("токсоплазмоз") && l.name.toLowerCase().includes("igg"));
  const toxoIgM = labs.find(l => l.name.toLowerCase().includes("токсоплазмоз") && l.name.toLowerCase().includes("igm"));
  const hsv1IgG = labs.find(l => l.name.toLowerCase().includes("впг-1") && l.name.toLowerCase().includes("igg"));
  const hsv1IgM = labs.find(l => l.name.toLowerCase().includes("впг-1") && l.name.toLowerCase().includes("igm"));
  const hsv2IgG = labs.find(l => l.name.toLowerCase().includes("впг-2") && l.name.toLowerCase().includes("igg"));
  const hsv2IgM = labs.find(l => l.name.toLowerCase().includes("впг-2") && l.name.toLowerCase().includes("igm"));
  const hpv = labs.find(l => l.name.toLowerCase().includes("впч"));
  const chlamydia = labs.find(l => l.name.toLowerCase().includes("хламидии"));
  const mycoplasma = labs.find(l => l.name.toLowerCase().includes("микоплазмы"));
  const trichomonas = labs.find(l => l.name.toLowerCase().includes("трихомонады"));
  const gardnerella = labs.find(l => l.name.toLowerCase().includes("гарднерелла"));
  const candida = labs.find(l => l.name.toLowerCase().includes("кандиды"));
  const pap = labs.find(l => l.name.toLowerCase().includes("pap"));

  // Краснуха
  if (rubellaIgG && typeof rubellaIgG.value === "string") {
    const value = rubellaIgG.value.toLowerCase();
    if (value.includes("отрицат") || value.includes("не обнаруж")) {
      summary.push(
        "Иммунитет к краснухе не сформирован, пациентка восприимчива к инфекции. Важно учитывать при планировании беременности, рекомендуется вакцинация."
      );
    } else if (value.includes("положит")) {
      if (rubellaIgM && typeof rubellaIgM.value === "string" && rubellaIgM.value.toLowerCase().includes("положит")) {
        summary.push(
          "Обнаружены IgG и IgM к краснухе — возможна активная инфекция или недавняя вакцинация. Требуется оценка в контексте клинической картины."
        );
      } else {
        summary.push(
          "Иммунитет к краснухе сформирован, защита от инфекции имеется."
        );
      }
    }
  }

  // ЦМВ
  if (cmvIgG && typeof cmvIgG.value === "string") {
    const value = cmvIgG.value.toLowerCase();
    if (value.includes("отрицат") || value.includes("не обнаруж")) {
      summary.push(
        "Иммунитет к ЦМВ не сформирован, пациентка восприимчива к первичной инфекции. Особенно важно при планировании беременности."
      );
    } else if (value.includes("положит")) {
      if (cmvIgM && typeof cmvIgM.value === "string" && cmvIgM.value.toLowerCase().includes("положит")) {
        if (cmvAvidity && typeof cmvAvidity.value === "string" && cmvAvidity.value.toLowerCase().includes("низкая")) {
          summary.push(
            "Обнаружены IgG и IgM к ЦМВ с низкой авидностью — возможна первичная инфекция. Требуется консультация инфекциониста, особенно при беременности."
          );
        } else {
          summary.push(
            "Обнаружены IgG и IgM к ЦМВ, но авидность высокая — вероятна реактивация или недавняя инфекция. Требуется оценка."
          );
        }
      } else {
        summary.push(
          "Иммунитет к ЦМВ сформирован, защита от инфекции имеется."
        );
      }
    }
  }

  // Токсоплазмоз
  if (toxoIgG && typeof toxoIgG.value === "string") {
    const value = toxoIgG.value.toLowerCase();
    if (value.includes("отрицат") || value.includes("не обнаруж")) {
      summary.push(
        "Иммунитет к токсоплазмозу не сформирован, пациентка восприимчива к инфекции. Важно соблюдать меры профилактики при планировании беременности/беременности."
      );
    } else if (value.includes("положит")) {
      if (toxoIgM && typeof toxoIgM.value === "string" && toxoIgM.value.toLowerCase().includes("положит")) {
        summary.push(
          "Обнаружены IgG и IgM к токсоплазмозу — возможна активная инфекция. Требуется срочная консультация инфекциониста, особенно при беременности."
        );
      } else {
        summary.push(
          "Иммунитет к токсоплазмозу сформирован, защита от инфекции имеется."
        );
      }
    }
  }

  // ВПГ
  if (hsv1IgG && typeof hsv1IgG.value === "string" && hsv1IgG.value.toLowerCase().includes("положит")) {
    if (hsv1IgM && typeof hsv1IgM.value === "string" && hsv1IgM.value.toLowerCase().includes("положит")) {
      summary.push(
        "Обнаружены IgG и IgM к ВПГ-1 — возможна активная инфекция или реактивация. Требуется оценка в контексте клинической картины."
      );
    } else {
      summary.push(
        "Иммунитет к ВПГ-1 сформирован, защита от инфекции имеется."
      );
    }
  }

  if (hsv2IgG && typeof hsv2IgG.value === "string" && hsv2IgG.value.toLowerCase().includes("положит")) {
    if (hsv2IgM && typeof hsv2IgM.value === "string" && hsv2IgM.value.toLowerCase().includes("положит")) {
      summary.push(
        "Обнаружены IgG и IgM к ВПГ-2 — возможна активная инфекция или реактивация. Требуется оценка в контексте клинической картины."
      );
    } else {
      summary.push(
        "Иммунитет к ВПГ-2 сформирован, защита от инфекции имеется."
      );
    }
  }

  // ВПЧ
  if (hpv && typeof hpv.value === "string") {
    const value = hpv.value.toLowerCase();
    if (value.includes("обнаружено") || value.includes("положит")) {
      summary.push(
        "Обнаружен ВПЧ высокого риска. Требуется оценка результатов PAP-теста и при необходимости кольпоскопия. Важно динамическое наблюдение."
      );
    }
  }

  // ИППП
  const stiTests = [
    { test: chlamydia, name: "хламидии" },
    { test: mycoplasma, name: "микоплазмы" },
    { test: trichomonas, name: "трихомонады" },
  ];

  const detectedSTIs: string[] = [];
  stiTests.forEach(({ test, name }) => {
    if (test && typeof test.value === "string" && (test.value.toLowerCase().includes("обнаружено") || test.value.toLowerCase().includes("положит"))) {
      detectedSTIs.push(name);
    }
  });

  if (detectedSTIs.length > 0) {
    summary.push(
      `Обнаружены ИППП: ${detectedSTIs.join(", ")}. Требуется лечение и обследование партнера.`
    );
  }

  // Микрофлора
  if (gardnerella && typeof gardnerella.value === "string" && gardnerella.value.toLowerCase().includes("обнаружено")) {
    summary.push(
      "Обнаружена гарднерелла, что может указывать на бактериальный вагиноз. Требуется оценка в контексте клинической картины."
    );
  }

  if (candida && typeof candida.value === "string" && candida.value.toLowerCase().includes("обнаружено")) {
    summary.push(
      "Обнаружены кандиды, что может указывать на кандидоз. Требуется оценка в контексте клинической картины."
    );
  }

  // PAP-тест
  if (pap && typeof pap.value === "string") {
    const value = pap.value.toUpperCase();
    if (value !== "NILM" && value !== "НОРМА") {
      summary.push(
        `PAP-тест показал отклонения (${pap.value}). Требуется кольпоскопия и при необходимости биопсия. Особенно важно при обнаружении ВПЧ высокого риска.`
      );
    } else {
      summary.push(
        "PAP-тест в норме, цитологическая картина без особенностей."
      );
    }
  }

  if (summary.length === 0) {
    summary.push("Существенных отклонений по инфекционному профилю не выявлено. Иммунитет к основным TORCH-инфекциям сформирован.");
  }

  return summary;
}


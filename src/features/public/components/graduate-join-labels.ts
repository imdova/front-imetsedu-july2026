/**
 * Copy keys of the public graduate join form (`GraduateJoin` namespace in messages/*.json).
 * Read on the server (the route passes the strings down), so the browser bundle needs no i18n scope for it.
 */
export const JOIN_LABEL_KEYS = [
  "title", "intro", "secCard", "photoTitle", "photoHelp", "photoChoose", "photoChange", "photoErr",
  "firstName", "lastName", "firstErr", "lastErr", "nameHelp", "country", "countryChoose", "countryErr",
  "speciality", "specErr", "secContact", "whatsapp", "whatsappHelp", "whatsappErr", "secMore", "optional",
  "job", "workplace", "linkedin", "quote", "secPermission", "ok1", "ok1Err", "ok2", "submit", "sending", "formErr",
  "cardCaption", "cardAlt", "cardPhotoAlt", "closedTitle", "closedText", "doneTitle", "doneIntro",
  "step1", "step1Text", "step2", "step2Text", "seePage",
  "specMedicine", "specDentistry", "specPharmacy", "specNursing", "specLaboratory", "specPhysiotherapy",
  "specQuality", "specAdmin", "specOther",
] as const;

export type JoinLabelKey = (typeof JOIN_LABEL_KEYS)[number];
export type JoinLabels = Record<JoinLabelKey, string>;

/** Speciality values sent to the API (English, stable) → their label key. */
export const SPECIALITIES: { value: string; key: JoinLabelKey }[] = [
  { value: "Medicine", key: "specMedicine" },
  { value: "Dentistry", key: "specDentistry" },
  { value: "Pharmacy", key: "specPharmacy" },
  { value: "Nursing", key: "specNursing" },
  { value: "Laboratory", key: "specLaboratory" },
  { value: "Physiotherapy", key: "specPhysiotherapy" },
  { value: "Healthcare quality", key: "specQuality" },
  { value: "Healthcare administration", key: "specAdmin" },
  { value: "Other", key: "specOther" },
];

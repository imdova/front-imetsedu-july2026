/**
 * Copy keys of the public graduate join form (`GraduateJoin` namespace in messages/*.json).
 * Read on the server (the route passes the strings down), so the browser bundle needs no i18n scope for it.
 */
export const JOIN_LABEL_KEYS = [
  "title", "intro", "secCard", "photoTitle", "photoHelp", "photoChoose", "photoChange", "photoErr",
  "titleLabel", "titleNone", "titleDr", "titleProf", "titleEng", "titleMr", "titleMrs", "titleMs",
  "firstName", "lastName", "firstErr", "lastErr", "nameHelp", "country", "countryChoose", "countryErr",
  "countrySearch", "countryEmpty", "speciality", "specErr", "job", "optional",
  "secContact", "whatsapp", "whatsappHelp", "whatsappErr", "consentNote", "submit", "sending", "formErr",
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

/** Name titles: the value goes on the card and the gallery (English, with the dot), the label is translated. */
export const NAME_TITLES: { value: string; key: JoinLabelKey }[] = [
  { value: "Dr.", key: "titleDr" },
  { value: "Prof.", key: "titleProf" },
  { value: "Eng.", key: "titleEng" },
  { value: "Mr.", key: "titleMr" },
  { value: "Mrs.", key: "titleMrs" },
  { value: "Ms.", key: "titleMs" },
];

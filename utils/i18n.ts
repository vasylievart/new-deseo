import en from "@/locales/en.json";
import es from "@/locales/es.json";
import rus from "@/locales/rus.json";

export const translations = {
    en,
    es,
    rus,
};

export type SupportedLangs = keyof typeof translations;

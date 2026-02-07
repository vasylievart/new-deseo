"use client";

import React, {createContext, useContext, useState} from "react";
import {SupportedLangs, translations} from "@/utils/i18n";
import Cookies from "js-cookie";




const COOKIE_NAME = "lang";


const LanguageContext = createContext<{
    lang: SupportedLangs;
    setLang: (lang: SupportedLangs) => void;
    t: (key: string) => string;
}>({
    lang: "en",
    setLang: () => {},
    t: (key: string) => key,
});

export const LanguageProvider = ({ children, initialLang = "en" }: { children: React.ReactNode, initialLang?: SupportedLangs }) => {
    const [lang, setLangState] = useState<SupportedLangs>(initialLang);

    const setLang = (newLang: SupportedLangs) => {
        setLangState(newLang);
        Cookies.set(COOKIE_NAME, newLang, {expires: 365});
    };


    const t = (key: string): string => {
        const parts = key.split(".");
        let result: any = translations[lang];
        for (const part of parts) {
            result = result?.[part];
            if (result === undefined) return key;
        }
        return result;
    };

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);

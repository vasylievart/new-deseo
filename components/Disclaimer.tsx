"use client"
import React from 'react';
import {useLanguage} from "@/hooks/LanguageContext";

const Disclaimer = () => {
    const {t} = useLanguage();

    return (
        <div className="w-3xl h-8 p-1  bg-background_item">
            <p className="text-[16px] text-white flex flex-row items-center justify-center">
                {t("disclaimer.title")}
            </p>
        </div>
    );
};

export default Disclaimer;
"use client";

import React from 'react';
import Image from "next/image";
import {useRouter} from "next/navigation";
import FadeIn from "@/hooks/useFadeIn";
import {useLanguage} from "@/hooks/LanguageContext";

const MiddleBottom = () => {
    const router = useRouter();
    const {t} = useLanguage();

    return (
        <FadeIn y={100} stagger={0.2} duration={1}>
            <div className="w-[1520px] h-[662px] px-[40px]">
                <div className="w-[1440px] h-[662px] px-[90px] flex">
                    <div className="flex-1 w-[610px] h-[662px] py-6 items-center pl-4">
                        <div className="w-[598px] h-[614px] relative overflow-hidden">
                            <div className="w-full h-full transition-transform duration-300 ease-in-out hover:scale-110">
                                <Image width={598} height={614} src={"/md-teo.png"} alt={"md-t-left"}/>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 w-[610px] h-[662px] py-6 items-center pl-4">
                        <div className="relative w-[598px] h-[614px] flex items-end justify-end overflow-hidden">
                            <div className="w-full h-full transition-transform duration-300 ease-in-out hover:scale-110">
                                <Image width={598} height={614} src={"/md-bracelet.png"} alt={"md-t-left"}/>
                            </div>
                            <a className="absolute mr-[52px] mb-[36px]"
                               onClick={() => router.push("/jewelry/bracelets")}
                            >
                                <span className="text-text_beige text-[36px]">{t("header.bracelets")}</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </FadeIn>

    );
};

export default MiddleBottom;
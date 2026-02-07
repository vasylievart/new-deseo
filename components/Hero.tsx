"use client"
import React from 'react';
import Image from "next/image";
import {useRouter} from "next/navigation";
import FadeIn from "@/hooks/useFadeIn";
import {useLanguage} from "@/hooks/LanguageContext";

const Hero = () => {
    const router = useRouter();
    const {t} = useLanguage();

    return (
        <div className="relative w-[1520px] h-[920px] flex">
            <Image width={1516} height={902} src={"/hero-3.png"} alt="Hero" />
                <div className="absolute px-5 pt-20 py-12 mb-20 ml-40 bottom-0 w-[664px] h-[286px] flex-col justify-items-center">
                    <FadeIn y={100} stagger={0.1} trigger={true} scrub={false} markers={false} duration={5}>
                        <span className="text-text_beige text-[48px] animate">{t("hero.title")}</span>
                        <div className="w-127 h-14 border-2 py-2 px-4 border-text_beige text-text_beige text-[32px] m-8 justify-items-center">
                            <a onClick={() => router.push("/jewelry/products?category")} className="flex items-center w-[221px] h-[36px] pt-2">{t("hero.button")}</a>
                        </div>
                    </FadeIn>
                </div>
        </div>
    );
};

export default Hero;
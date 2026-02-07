"use client";

import React from 'react';
import Image from "next/image";
import {useRouter} from "next/navigation";
import {useLanguage} from "@/hooks/LanguageContext";
import {toUpperCase} from "uri-js/dist/esnext/util";

const Footer = () => {
    const router = useRouter();
    const {t} = useLanguage();

    return (
        <div className="w-[1520px] h-[180px] px-[130px] pt-[40px] border-text_green border-t">
            <div className="w-[1260px] flex flex-row">
                <div className="flex flex-col">
                    <div className="flex-1  justify-items-center">
                        <Image width={145} height={40} src={"/Logo-1.png"} alt={"Logo-footer"}/>
                    </div>
                    <div className="pb-2 flex-1 flex items-end justify-center">
                        <p className="text-[12px]">{t("footer.copyrighting")}</p>
                    </div>
                </div>
                <div className="flex-1 flex-col">
                    <h3>
                        <a className="text-[16px] font-semibold flex justify-center">{toUpperCase(t("header.jewelry"))}</a>
                    </h3>
                    <ul className="text-center text-[14px] py-4 leading-10">
                        <li><a onClick={() => router.push("/jewelry/rings")}>{t("header.rings")}</a></li>
                        <li><a onClick={() => router.push("/jewelry/earrings")}>{t("header.earrings")}</a></li>
                        <li><a onClick={() => router.push("/jewelry/necklaces")}>{t("header.necklaces")}</a></li>
                        <li><a onClick={() => router.push("/accessories/bags")}>{t("header.bags")}</a></li>
                        <li><a onClick={() => router.push("/jewelry/bracelets")}>{t("header.bracelets")}</a></li>
                    </ul>
                </div>
                <div className="flex-1 flex-col">
                    <h3>
                        <a className="text-[16px] font-semibold flex justify-center">{toUpperCase(t("header.faq"))}</a>
                    </h3>
                    <ul className="text-center text-[14px] py-4 leading-10">
                        <li><a onClick={() => router.push("/about-us")}>{t("header.about-us")}</a></li>
                        <li><a onClick={() => router.push("/usage-&-care")}>{t("header.usage-&-care")}</a></li>
                        <li><a onClick={() => router.push("/shipping-&-return")}>{t("header.shipping-&-return")}</a></li>
                    </ul>
                </div>
                <div className="flex-1 flex-col">
                    <h3>
                        <a className="text-[16px] font-semibold flex justify-center">{toUpperCase(t("footer.contacts"))}</a>
                    </h3>
                    <ul className="text-center text-[14px] py-4 leading-10">
                        <li><a>{t("footer.instagram")}</a></li>
                        <li><a>{t("footer.whatsapp")}</a></li>
                        <li><a>{t("footer.email")}</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Footer;
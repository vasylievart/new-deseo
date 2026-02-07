"use client";

import React, {useState} from 'react';
import Image from "next/image";
import AboutUs from './AboutUs';
import Jewelry from './Jewelry';
import Accessories from './Accessories';
import { Search, ShoppingBag, User } from 'lucide-react';
import CustomSelect from './CustomSelect';
import {useRouter} from "next/navigation";
import {useUserSession} from "@/utils/UserSessionContext";
import Link from "next/link";
import CartPopUp from "@/ui/Cart";
import {useLanguage} from "@/hooks/LanguageContext";
import {SupportedLangs} from "@/utils/i18n";
import SearchComponent from "@/components/SearchBar";




const Header = () => {
    const {role} : { role: "GUEST" | "USER" | "ADMIN" }  = useUserSession();
    const [searchIsOpen, setSearchIsOpen] = useState<boolean>(false);
    const [cartIsOpen, setCartIsOpen] = useState(false);
    const router = useRouter();
    const {t, lang, setLang} = useLanguage();



    const getDashboardLink = () => {
        if (role === "ADMIN") return "/dashboard/admin";
        if (role === "USER") return "/dashboard/user";
        return "/my-account";
    };


    return (
        <div className="w-3xl h-25">
            <div className="flex mx-10 items-center justify-between">
                <div className="w-[290px] h-[80px] py-5 justify-items-center">
                    <a href={"/"}><Image width={145} height={40} src="/Logo-1.png" alt="Logo"/></a>
                </div>
                <div className="w-auto py-auto">
                    <div className="w-auto h-auto px-5 py-5 flex flex-row items-center justify-center">
                        <div className="w-auto h-auto px-2 relative">
                            <AboutUs defaultValue={t("header.about-us")} options={[
                                {label: t("header.about-us"), path: "/about-us"},
                                {label: t("header.usage-&-care"), path: "/usage-&-care"},
                                {label: t("header.shipping-&-return"), path: "/shipping-&-return"},
                                {label: t("header.faq"), path: "/faq"}
                            ]}/>
                        </div>
                        <div className="w-auto h-auto px-2 relative">
                            <Jewelry/>
                        </div>
                        <div className="w-auto h-auto px-2 relative">
                            <Accessories/>
                        </div>
                        <div className="w-auto h-auto px-8 relative text-[14px]">
                            <a onClick={() => router.push("/outlet")}>Outlet</a>
                        </div>
                    </div>
                </div>
                <div className="w-auto h-25 py-auto">
                    <div className="w-auto h-25 py-[34px]">
                        <div
                            className="w-[364px] h-[29.25] flex flex-row items-center justify-center bg-text_beige">
                            <Link href={getDashboardLink()} className="w-6 h-6 mr-[18px] cursor-pointer">
                                <User strokeWidth={1} size={24} className="relative"/>
                            </Link>
                            <button onClick={() => setSearchIsOpen(true)} className="w-6 h-6 mr-[18px] cursor-pointer">
                                <Search strokeWidth={1} size={24} className="relative"/>
                                {searchIsOpen && <SearchComponent onClose={() => setSearchIsOpen(false)}/>}
                            </button>
                            <button className="w-6 h-6 mr-[18px] cursor-pointer"
                                    onClick={() => {console.log("Button was clicked");  setCartIsOpen(true)}}>
                                <ShoppingBag strokeWidth={1} size={24} className="relative"/>
                            </button>
                            <CustomSelect<SupportedLangs> value={lang} onChange={setLang} options={["es", "en", "rus"]}/>
                        </div>
                        <CartPopUp isOpen={cartIsOpen} onClose={() => setCartIsOpen(false)}/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;


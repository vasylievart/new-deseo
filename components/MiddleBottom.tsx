"use client";

import React from 'react';
import Image from "next/image";
import {useRouter} from "next/navigation";

const MiddleBottom = () => {
    const router = useRouter();
    return (
        <div className="w-[1520px] h-[662px] px-[40px]">
            <div className="w-[1440px] h-[662px] px-[90px] flex">
                <div className="flex-1 w-[610px] h-[662px] pb-6 items-center pl-4">
                    <Image width={598} height={614} src={"/md-teo.png"} alt={"md-t-left"}/>
                </div>
                <div className="flex-1 w-[610px] h-[662px] pb-6 items-center pl-4">
                    <div className="relative w-[598px] h-[614px] flex items-end justify-end">
                        <Image width={598} height={614} src={"/md-bracelet.png"} alt={"md-t-left"}/>
                        <a className="absolute mr-[52px] mb-[36px]"
                           onClick={() => router.push("/jewelry/bracelets")}
                        >
                            <span className="text-text_beige text-[36px]">Bracelets</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MiddleBottom;
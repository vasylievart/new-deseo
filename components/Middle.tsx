"use client";

import React from 'react';
import Image from "next/image";
import {useRouter} from "next/navigation";

const Middle = () => {
    const router = useRouter();
    return (
        <div className="w-[1520px] h-[662px] px-[40px]">
            <div className="w-[1440px] h-[662px] px-[90px] flex">
                <div className="flex-1 w-[614px] h-[662px] ml-4  pr-4">
                    <div className="w-[614px] h-[324px]">
                        <div className="relative w-[598px] h-[290px] flex items-end justify-end">
                            <Image width={598} height={290} src={"/md-bag-1.png"} alt={"md-earring"}/>
                            <a className="absolute mr-[52px] mb-[36px]"
                               onClick={() => router.push("/accessories/bags")}
                            >
                                <span className="text-text_beige text-[36px]">Bags</span>
                            </a>
                        </div>
                    </div>
                    <div className="w-[614px] h-[324px]">
                        <div className="relative w-[598px] h-[290px] flex items-end justify-start">
                            <Image width={598} height={290} src={"/md-ring.png"} alt={"md-neck"}/>
                            <a className="absolute ml-[52px] mb-[36px]"
                               onClick={() => router.push("/jewelry/rings")}
                            >
                                <span className="text-text_beige text-[36px]">Rings</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="flex-1 w-[610px] h-[662px] pb-6 items-center pl-4">
                <Image width={598} height={614} src={"/md-bag.png"} alt={"md-t-left"}/>
                </div>
            </div>
        </div>
    );
};

export default Middle;
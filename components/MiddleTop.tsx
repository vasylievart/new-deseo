"use client";

import React from 'react';
import Image from "next/image";
import {useRouter} from "next/navigation";

const MiddleTop = () => {
    const router = useRouter();
    return (
        <div className="w-[1520px] h-[662px] px-[40px]">
            <div className="w-[1440px] h-[662px] px-[90px] flex">
                <div className="flex-1 w-[610px] h-[662px] py-6 items-center pl-4">
                    <Image width={598} height={614} src={"/md-left-2.png"} alt={"md-t-left"}/>
                </div>
                <div className="flex-1 w-[614px] h-[662px]">
                    <div className="w-[614px] h-[324px] pt-6 mb-3 pl-4">
                        <div className="relative w-[598px] h-[290px] flex items-end justify-end">
                            <Image width={598} height={290} src={"/md-earring-2.png"} alt={"md-earring"}/>
                            <a className="absolute mr-[52px] mb-[36px]"
                               onClick={() => router.push("/jewelry/earrings")}
                            >
                                <span className="text-text_beige text-[36px]">Earring</span>
                            </a>
                        </div>
                    </div>
                    <div className="w-[614px] h-[324px] pt-3 pb-6 pl-4">
                        <div className="relative w-[598px] h-[290px] flex items-end justify-start">
                            <Image width={598} height={290} src={"/md-neck-2.png"} alt={"md-neck"}/>
                            <a className="absolute ml-[52px] mb-[36px]"
                               onClick={() => router.push("/jewelry/necklaces")}
                            >
                                <span className="text-text_beige text-[36px]">Necklaces</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MiddleTop;
"use client";
import React from 'react';
import Image from "next/image";
import {useRouter} from "next/navigation";



const MiddleMiddle = () => {
    const router = useRouter();


    return (
        <div className="w-[1520px] h-[662px] px-[40px]">
            <div className="w-[1440px] h-[662px] px-[90px] flex">
                <div className="flex-1 w-[614px] h-[662px]">
                    <div className="w-[614px] h-[324px] pt-6 mb-3 pl-4">
                        <div className="relative w-[598px] h-[290px] flex items-end justify-end  overflow-hidden">
                            <div className="w-full h-full transition-transform duration-300 ease-in-out hover:scale-110">
                                <Image width={598} height={290} src={"/md-bag-1.png"} alt={"md-earring"}/>
                            </div>
                            <a className="absolute mr-[52px] mb-[36px]"
                               onClick={() => router.push("/jewelry/earrings")}
                            >
                                <span className="text-text_beige text-[36px]">Earring</span>
                            </a>
                        </div>
                    </div>
                    <div className="w-[614px] h-[324px] pt-3 pb-6 pl-4">
                        <div className="relative w-[598px] h-[290px] flex items-end justify-start overflow-hidden">
                            <div className="w-full h-full transition-transform duration-300 ease-in-out hover:scale-110">
                                <Image width={598} height={290} src={"/md-ring.png"} alt={"md-neck"}/>
                            </div>
                            <a className="absolute ml-[52px] mb-[36px]"
                               onClick={() => router.push("/jewelry/necklaces")}
                            >
                                <span className="text-text_beige text-[36px]">Necklaces</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="flex-1 w-[610px] h-[662px] py-6 items-center pl-10">
                    <div className="w-[598px] h-[614px] relative overflow-hidden">
                        <div className="w-full h-full transition-transform duration-300 ease-in-out hover:scale-110">
                            <Image width={598} height={614} src={"/md-bag.png"} alt={"md-t-left"}/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MiddleMiddle;
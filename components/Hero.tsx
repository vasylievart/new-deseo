"use client"
import React from 'react';
import Image from "next/image";
import {useRouter} from "next/navigation";

const Hero = () => {
    const router = useRouter();
    return (
        <div className="relative w-[1520px] h-[920px] flex">
            <Image width={1516} height={902} src={"/hero-3.png"} alt="Hero" />
            <div className="absolute px-5 pt-20 py-12 mb-20 ml-40 bottom-0 w-[664px] h-[286px] flex-col justify-items-center">
                <span className="text-text_beige text-[48px]">Discover your desire</span>
                <div className="w-127 h-14 border-2 py-2 px-4 border-text_beige text-text_beige text-[32px] m-8">
                  <a onClick={() => router.push("/jewelry/products?category")} className="flex items-center w-[221px] h-[36px] pt-2">GO TO SHOP</a>
                </div>
            </div>
        </div>
    );
};

export default Hero;
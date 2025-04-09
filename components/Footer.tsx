"use client";

import React from 'react';
import Image from "next/image";
import {useRouter} from "next/navigation";

const Footer = () => {
    const router = useRouter();
    return (
        <div className="w-[1520px] h-[180px] px-[130px] pt-[40px] border-text_green border-t">
            <div className="w-[1260px] flex flex-row">
                <div className="flex flex-col">
                    <div className="flex-1  justify-items-center">
                        <Image width={145} height={40} src={"/Logo-1.png"} alt={"Logo-footer"}/>
                    </div>
                    <div className="pb-2 flex-1 flex items-end justify-center">
                        <p className="text-[12px]">Copyrighting 2025. All rights reserved</p>
                    </div>
                </div>
                <div className="flex-1 flex-col">
                    <h3>
                        <a className="text-[16px] font-semibold flex justify-center">JEWELRY</a>
                    </h3>
                    <ul className="text-center text-[14px] py-4 leading-10">
                        <li><a onClick={() => router.push("/jewelry/rings")}>Rings</a></li>
                        <li><a onClick={() => router.push("/jewelry/earrings")}>Earrings</a></li>
                        <li><a onClick={() => router.push("/jewelry/necklaces")}>Necklaces</a></li>
                        <li><a onClick={() => router.push("/accessories/bags")}>Bags</a></li>
                        <li><a onClick={() => router.push("/jewelry/bracelets")}>Bracelets</a></li>
                    </ul>
                </div>
                <div className="flex-1 flex-col">
                    <h3>
                        <a className="text-[16px] font-semibold flex justify-center">FAQ</a>
                    </h3>
                    <ul className="text-center text-[14px] py-4 leading-10">
                        <li><a onClick={() => router.push("/about-us")}>About Us</a></li>
                        <li><a onClick={() => router.push("/usage-&-care")}>Usage & Care</a></li>
                        <li><a onClick={() => router.push("/shipping-&-return")}>Shipping & Return</a></li>
                    </ul>
                </div>
                <div className="flex-1 flex-col">
                    <h3>
                        <a className="text-[16px] font-semibold flex justify-center">CONTACTS</a>
                    </h3>
                    <ul className="text-center text-[14px] py-4 leading-10">
                        <li><a>Instagram</a></li>
                        <li><a>WhatsApp</a></li>
                        <li><a>Email</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Footer;
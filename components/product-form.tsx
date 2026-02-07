import React from 'react';
import Button from './Button';
import {Decimal} from "@prisma/client/runtime/binary";


interface Props {
    image: string;
    name: string;
    price: number;
    onSubmit?: VoidFunction;
    className?: string;
}


export const ChooseProductForm: React.FC<Props> = ({
                                                       name,
                                                       image,
                                                       price,
                                                       onSubmit,
                                                   }) => {
    return (
        <div className={`className, flex flex-1`}>
            <div className="flex items-center justify-center flex-1 relative w-full">
                <img
                    src={image}
                    alt={name}
                    className="relative left-2 top-2 transition-all z-10 duration-300 w-[350px] h-[350px]"
                />
            </div>

            <div className="w-[490px] bg-[#f7f6f5] p-7">
                <h1 className="font-extrabold mb-1" >{name}</h1>

                <Button
                    onClick={() => onSubmit?.()}
                    className="h-[55px] px-10 text-base rounded-[18px] w-full mt-10">
                    Add to cart {Number(price)} €
                </Button>
            </div>
        </div>
    );
};
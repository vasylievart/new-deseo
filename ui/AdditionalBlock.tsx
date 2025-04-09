"use client";

import React, {useState} from 'react';
import Description from "@/ui/Description";
import Reviews from "@/ui/Reviews";

interface Props {
    description: string;
    title: string;
}

const AdditionalBlock: React.FC<Props> = ({description, title}) => {

    const [isDescription, setIsDescription] = useState(true);
    return (
        <div className="w-[1400px] h-[900px] flex flex-col gap-4 px-60px">
            <div className="flex flex-row  text-[24px] justify-center gap-4">
                <span onClick={() => setIsDescription(true)} className={isDescription ? "underline" : "no-underline"}>
                    Description
                </span>
                <span onClick={() => setIsDescription(false)} className={!isDescription ? "underline" : "no-underline"}>
                    Reviews
                </span>
            </div>
            <div className="flex flex-col">
                {isDescription ? <Description description={description} title={title}/> :
                    <Reviews productName={productName} reviews={reviews}/>}
            </div>

        </div>
    );
};

export default AdditionalBlock;
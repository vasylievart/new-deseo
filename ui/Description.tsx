import React from 'react';

interface DescriptionProps {
    className?: string;
    description: string;
    title:string;
}

const Description: React.FC<DescriptionProps> = ({description, title}) => {

    return (
        <div className="w-full h-full flex flex-col px-60px">
            <h1 className="text-[18px] font-bold mb-4 text-justify">{title}</h1>
            <p className="mb-8">
                {description.split("\n").map((line, index) => (
                    <React.Fragment key={index}>
                        {line}
                        <br/>
                    </React.Fragment>
                ))}
            </p>
        </div>
    );
};

export default Description;
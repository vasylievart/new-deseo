import React from 'react';
import Graphic from "@/components/admin_dashboard/Graphic";

const Statistic = () => {
    return (
        <div className="flex flex-col w-full h-full px-[60px]">
            <span className="flex flex-row justify-center mb-4 text-[24px]">Statistic Information</span>
            <Graphic/>
        </div>
    );
};

export default Statistic;
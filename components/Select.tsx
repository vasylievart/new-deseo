import React from 'react';

const Select = () => {
    return (
        <>
            <select className="w-[89.6px] h-[29.25px] relative text-[14px] bg-background text-foreground" name="language">
                <option>ES</option>
                <option>EN</option>
                <option>RU</option>
            </select>
        </>
    );
};

export default Select;
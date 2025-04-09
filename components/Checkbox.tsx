import React from 'react';
import {Check} from "lucide-react";


interface CheckboxProps {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    className?: string;
}

const Checkbox : React.FC<CheckboxProps> = ({label, checked, onChange}) => {
    return (
        <label className="flex items-center gap-2 cursor-pointer mb-2.5 mt-1.5">
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className="hidden peer"
            />
            <div className="w-3 h-3 flex items-center justify-center border border-text_green peer-checked:bg-text_green peer-checked:border-text_green opacity-50 transition duration-200">
                {checked && <Check className="text-text_beige w-3 h-3 justify-items-center"/>}
            </div>
            <span className="text-text_green">{label}</span>
        </label>
    );
};

export default Checkbox;
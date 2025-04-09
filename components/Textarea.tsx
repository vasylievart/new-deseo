import React, { ChangeEvent } from "react";

interface TextareaProps {
    value: string;
    label: string;
    onChange: (value: string) => void;
    placeholder: string;
    name: string;
    className?: string;
}

const Textarea: React.FC<TextareaProps> = ({ value, label, onChange, placeholder, name, className }) => {
    const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
        onChange(event.target.value);
    };

    return (
        <div className={`w-[400px] ${className}`}>
            {/* Label Outside */}
            <label htmlFor={name} className="main_label">
                {label}
            </label>

            {/* Textarea */}
            <textarea
                id={name}
                className="w-full h-[180px]  border border-text_green bg-text_beige outline-none"
                name={name}
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
            />
        </div>
    );
};

export default Textarea;

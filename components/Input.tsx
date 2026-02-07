import React, {ChangeEvent, RefObject} from "react";

interface InputProps {
    label: string;
    value: string | string[];
    onChange: (value: string) => void | ChangeEvent<HTMLInputElement>;
    type: string;
    placeholder?: string;
    name?: string;
    inputRef?: RefObject<HTMLInputElement | null>;
    className?: string;
    onFocus?: () => void;
    onBlur?: () => void;
}


const Input: React.FC<InputProps> = ({
                                         label,
                                         value,
                                         onChange,
                                         type,
                                         placeholder,
                                         name,
                                         inputRef,
                                         className,
                                         onFocus,
                                         onBlur}) => {

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        onChange(event.target.value);
    }
    return (
        <div className={`w-[400px] h-[60px] ${className}`}>
            <label htmlFor={name} className="main_label">
                {label}
                <input className="main_input"
                       type={type}
                       placeholder={placeholder}
                       value={value}
                       onChange={handleChange}
                       name={name}
                       ref={inputRef}
                       onFocus={onFocus}
                       onBlur={onBlur}
                />
            </label>
        </div>
    );
};

export default Input;

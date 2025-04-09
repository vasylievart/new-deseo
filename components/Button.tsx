import React from 'react';

interface ButtonProps {
    type?: 'button' | 'submit' | 'reset';
    children?: React.ReactNode;
    className?: string;
    onClick?: () => void;
    style?: React.CSSProperties;
    disabled?: boolean;

}
const Button = ({type, children, className, onClick, style, disabled} : ButtonProps) => {
    return (
        <button type={type} className={className} onClick={onClick} style={style} disabled={disabled}>
            {children}
        </button>
    );
};

export default Button;
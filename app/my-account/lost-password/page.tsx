"use client";

import React, {FormEvent, useRef, useState} from 'react';
import Button from "@/components/Button";
import Input from "@/components/Input";

const Page = () => {
    const [identifier, setIdentifier] = useState("");
    const [isInputFocused, setIsInputFocused] = useState(false);
    const [error, setError] = useState("");

    const inputRef = useRef<HTMLInputElement | null>(null);

    const handleInputChange = (value:string) => {
        setIdentifier(value);
        setError("");
    };


    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();

        if (!identifier.trim()) {
            inputRef.current?.focus();
            setError("Please enter your email or nickname");
            return;
        }
        setIdentifier("");
    }

    return (
        <div className="w-auto h-[280px] flext justify-items-center mt-5">
            <h1 className="text-[32px] text-text_green font-bold mb-5">Forgot your password</h1>
            <p className="text-[14px] text-text_green mb-4">Did you forget your password? Please enter your email or nickname.
               You&#39;ll received email with link for create new password.</p>
            <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
                <Input
                    className="mb-4"
                    label={'Nickname or email *'}
                    placeholder={isInputFocused ? "Please enter your email or nickname" : ""}
                    value={identifier}
                    onChange={handleInputChange}
                    type={'text'}
                    inputRef={inputRef}
                    onFocus={() => setIsInputFocused(true)}
                    onBlur={() => setIsInputFocused(false)}
                />

                {error && <p className="text-red-500 text-xs">{error}</p>}

                <Button className="main_button" type="submit" onClick={() => console.log("Sending request...")}>RESET
                    PASSWORD</Button>
            </form>
        </div>
    );
};

export default Page;
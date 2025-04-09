"use client";

import { register } from "@/app/action/register";
import Button from "@/components/Button";
import Checkbox from "@/components/Checkbox";
import Input from "@/components/Input";
import { getSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const RegisterForm = () => {
    const [isLogin, setIsLogin] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        rememberMe: false,
        agreeTerms: false,
    });
    const [isChecked, setIsChecked] = useState<boolean>(false);

    const router = useRouter();

    const emailRef = useRef<HTMLInputElement | null>(null);
    const passwordRef = useRef<HTMLInputElement | null>(null);
    const confirmPasswordRef = useRef<HTMLInputElement | null>(null);

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);

        if (!formData.email) {
            setError("Email is required");
            emailRef.current?.focus();
            return;
        }

        if (!formData.password) {
            setError("Password is required");
            passwordRef.current?.focus();
            return;
        }

        if (!isLogin) {
            if (!formData.confirmPassword) {
                setError("Confirm Password is required");
                confirmPasswordRef.current?.focus();
                return;
            }

            if (formData.password !== formData.confirmPassword) {
                setError("Passwords do not match.");
                return;
            }
        }

        try {
            if (isLogin) {
                await signIn("credentials", {
                    email: formData.email,
                    password: formData.password,
                    redirectTo: "/dashboard",
                });
            } else {
                await register(new FormData(e.currentTarget));
                await getSession();
                router.refresh();
                router.push("/dashboard");
            }
        } catch {
            setError(isLogin ? "Invalid credentials." : "Registration failed.");
        }
    };

    return (
        <div className="w-[1520px] h-[560px] px-[300px]">
            <div className="w-[920px] h-10">
                <h1 className="text-[36px] flex justify-center">My Account</h1>
            </div>

            <div className="w-[920px] h-[400px] px-[260px] mt-[60px]">
                <div className="w-[400px] h-[320px] flex-col">
                    <div className="flex justify-start mb-6">
                        <h2 className="text-[24px]">{isLogin ? "Log In" : "Register"}</h2>
                    </div>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <form onSubmit={handleSubmit}>
                        <Input
                            className="mb-2.5"
                            label="Email*"
                            placeholder="Enter your email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={(value) => handleInputChange("email", value)}
                            inputRef={emailRef}
                        />

                        <Input
                            className="mb-2.5"
                            label="Password*"
                            placeholder="Enter your password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={(value) => handleInputChange("password", value)}
                            inputRef={passwordRef}
                        />

                        {!isLogin && (
                            <Input
                                className="mb-2.5"
                                label="Confirm Password*"
                                placeholder="Confirm your password"
                                name="confirmPassword"
                                type="password"
                                value={formData.confirmPassword}
                                onChange={(value) => handleInputChange("confirmPassword", value)}
                                inputRef={confirmPasswordRef}
                            />
                        )}

                        <div className="flex justify-between text-[10px]">
                            <Checkbox
                                label={!isLogin ? "I agree to the processing of personal data" : "Remember me"}
                                checked={isChecked}
                                onChange={setIsChecked}
                            />
                            <span
                                className="text-text_green opacity-80 cursor-pointer"
                                onClick={() => setIsLogin((prev) => !prev)}
                            >
                {isLogin ? "Don't have an account?" : "Already have an account?"}
              </span>
                        </div>

                        <Button className="main_button" type="submit">
                            {isLogin ? "Log In" : "Register"}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default RegisterForm;
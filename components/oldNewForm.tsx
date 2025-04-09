"use client";

import { useState, useRef, FormEvent } from "react";
import { getSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Input from "@/components/Input";
import Button from "@/components/Button";
import Checkbox from "@/components/Checkbox";
import GoogleSignIn from "@/components/GoogleSignIn";
import { register } from "../action/register";

const Page = () => {
    const router = useRouter();

    // Form state
    const [formData, setFormData] = useState({ email: "", password: "", confirmPassword: "" });
    const [isChecked, setIsChecked] = useState<boolean>(false);
    const [isLogin, setIsLogin] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Input references
    const emailRef = useRef<HTMLInputElement | null>(null);
    const passwordRef = useRef<HTMLInputElement | null>(null);
    const confirmPasswordRef = useRef<HTMLInputElement | null>(null);

    // Handle form input change
    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    // Login function
    const handleLogIn = async (e: FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            await signIn("credentials", { email: formData.email, password: formData.password, redirectTo: "/dashboard" });
        } catch (error) {
            setError(`Invalid credentials. Please try again.: ${(error as Error).message}`);
        }
    };

    // Register function
    const handleRegister = async (e: FormEvent) => {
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
                setError("Passwords don't match");
                return;
            }
        }

        try {
            await register(new FormData(e.target as HTMLFormElement));
            await getSession();
            router.refresh();
            router.push("/dashboard");
        } catch (error) {
            setError(`Registration failed. Please try again.: ${(error as Error).message}`);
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

                    {/* Form */}
                    <form onSubmit={isLogin ? handleLogIn : handleRegister}>
                        {/* Email Input */}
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

                        {/* Password Input */}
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

                        {/* Confirm Password (only for Register) */}
                        {!isLogin && (
                            <Input
                                className="mb-2.5"
                                label="Confirm Password*"
                                value={formData.confirmPassword}
                                name="confirmPassword"
                                onChange={(value) => handleInputChange("confirmPassword", value)}
                                type="password"
                                inputRef={confirmPasswordRef}
                            />
                        )}

                        {/* Error Message */}
                        {error && <p className="text-red-500 text-[12px]">{error}</p>}

                        {/* Checkbox & Toggle between Register/Login */}
                        <div className="flex justify-between text-[10px]">
                            <Checkbox label={isLogin ? "Remember me" : "I agree to terms"} checked={isChecked} onChange={setIsChecked} />
                            <span className="text-[10px] text-text_green opacity-80 cursor-pointer" onClick={() => setIsLogin(!isLogin)}>
                                {isLogin ? "Do not have an account yet?" : "Already have an account?"}
                            </span>
                        </div>

                        {/* Submit Button */}
                        <Button className="main_button" type="submit" onClick={() => setIsLogin(!isLogin)}>
                            {isLogin ? "LOG IN" : "REGISTER"}
                        </Button>

                        {/* Google Sign-in */}
                        <GoogleSignIn />
                        <button type="button" className="main_button mt-2" onClick={() => signIn("google")}>
                            Sign in with Google
                        </button>

                        {/* Forgot Password */}
                        <a href={"/my-account/lost-password"} className="text-[10px] text-text_green opacity-80 cursor-pointer">
                            I forgot my password or email
                        </a>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Page;
import { useState, useRef } from "react";
import { getSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { register } from "@/app/action/register";

export const useAuthForm = () => {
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

    const emailRef = useRef<HTMLInputElement | null>(null);
    const passwordRef = useRef<HTMLInputElement | null>(null);
    const confirmPasswordRef = useRef<HTMLInputElement | null>(null);

    const router = useRouter();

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

    return {
        isLogin,
        setIsLogin,
        error,
        formData,
        isChecked,
        setIsChecked,
        handleInputChange,
        handleSubmit,
        emailRef,
        passwordRef,
        confirmPasswordRef,
    };
};
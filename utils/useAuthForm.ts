import {useState, useRef, useCallback} from "react";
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

    const handleInputChange = useCallback((field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    },[]);

    const handleSubmit = useCallback( async (e: React.FormEvent<HTMLFormElement>) => {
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
                const result = await signIn("credentials", {
                    email: formData.email,
                    password: formData.password,
                    redirect: false, // Prevent automatic redirection
                });

                if (!result?.error) {
                    // Fetch session to update role
                    const session = await getSession();

                    // Redirect based on role
                    if (session?.user?.role === "ADMIN") {
                        router.push("/dashboard/admin");
                    } else {
                        router.push("/dashboard/user");
                    }
                } else {
                    setError("Invalid credentials.");
                }
            } else {
                await register(new FormData(e.currentTarget));
                await getSession();
                router.refresh();
                router.push("/dashboard");
            }
        } catch {
            setError(isLogin ? "Invalid credentials." : "Registration failed.");
        }
    },[formData.confirmPassword, formData.email, formData.password, isLogin, router]);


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

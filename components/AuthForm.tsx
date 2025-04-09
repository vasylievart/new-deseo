"use client";


import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import AuthToggle from "./AuthToggle";
import {useAuthForm} from "@/utils/useAuthForm";

const AuthForm = () => {
    const {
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
        confirmPasswordRef
    } = useAuthForm();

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
                        {isLogin ? (
                            <LoginForm
                                formData={formData}
                                handleInputChange={handleInputChange}
                                emailRef={emailRef}
                                passwordRef={passwordRef}
                                isChecked={isChecked}
                                setIsChecked={setIsChecked}
                            />
                        ) : (
                            <RegisterForm
                                formData={formData}
                                handleInputChange={handleInputChange}
                                emailRef={emailRef}
                                passwordRef={passwordRef}
                                confirmPasswordRef={confirmPasswordRef}
                                isChecked={isChecked}
                                setIsChecked={setIsChecked}
                            />
                        )}
                        <AuthToggle isLogin={isLogin} setIsLogin={setIsLogin} />
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AuthForm;


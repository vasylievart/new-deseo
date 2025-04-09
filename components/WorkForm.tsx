"use client"

import { register } from "@/app/action/register";
import { getSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const RegisterForm = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;



    if(isLogin) {
      try {
        await signIn("credentials", {email, password, redirectTo: "/dashboard"});
      } catch(error) {
        setError("Invalid credentials.")
      }
    }
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);

    if(!isLogin) {
      try {
        await register(formData);
        await getSession()
        router.refresh();
        router.push('/dashboard');
      } catch(error){
        setError("Register was failed")
      }
    }
  };

  return (
      <div>
        <h1>{isLogin ? "Log In" : "Register"}</h1>
        {error && <p >{error}</p>}
        <form onSubmit={isLogin ? handleLogIn : handleRegister} style={styles.form}>
          <label>Email:</label>
          <input type="email" name="email" placeholder="Email" required style={styles.input} />

          <label >Password:</label>
          <input type="password" name="password" placeholder="Password" required style={styles.input} />

          <button type="submit">{isLogin ? "Log In" : "Register"}</button>
        </form>
        <p >
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button type="button" onClick={() => setIsLogin(!isLogin)} style={styles.link}>
            {isLogin ? "Register" : "Log in"}
          </button>
        </p>
      </div>
  );
};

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
      <div style={styles.container}>
        <h1>{isLogin ? "Log In" : "Register"}</h1>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={isLogin ? handleLogIn : handleRegister} style={styles.form}>
          <label style={styles.label}>Email:</label>
          <input type="email" name="email" placeholder="Email" required style={styles.input} />

          <label style={styles.label}>Password:</label>
          <input type="password" name="password" placeholder="Password" required style={styles.input} />

          <button type="submit" style={styles.button}>{isLogin ? "Log In" : "Register"}</button>
        </form>
        <p style={styles.toggle}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button type="button" onClick={() => setIsLogin(!isLogin)} style={styles.link}>
            {isLogin ? "Register" : "Log in"}
          </button>
        </p>
      </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: "320px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    textAlign: "center",
    backgroundColor: "#f9f9f9",
    marginTop: "300px"
  },
  title: {
    marginBottom: "15px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "15px",
  },
  label: {
    fontWeight: "bold",
    textAlign: "left",
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  button: {
    padding: "10px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: "14px",
    marginBottom: "10px",
  },
  divider: {
    margin: "20px 0",
    border: "0",
    height: "1px",
    background: "#ccc",
  },
  toggle:{
    marginTop: "10px",
    fontSize: "14px",
  },
  link: {
    background: "none",
    border: "none",
    color: "#007bff",
    cursor: "pointer",
    textDecoration: "underline",
    marginLeft: "5px",
  },
};

export default RegisterForm;
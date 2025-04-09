import Button from "@/components/Button";
import React from "react";



const AuthToggle = ({isLogin, setIsLogin}: { isLogin: boolean; setIsLogin: React.Dispatch<React.SetStateAction<boolean>>; // ✅ Correct type
}) => {
    return (
        <div className="flex justify-between text-[10px]">
      <span
          className="text-text_green opacity-80 cursor-pointer"
          onClick={() => setIsLogin((prev) => !prev)}
      >
        {isLogin ? "Don't have an account?" : "Already have an account?"}
      </span>

            <Button className="main_button" type="submit">
                {isLogin ? "Log In" : "Register"}
            </Button>
        </div>
    );
};

export default AuthToggle;

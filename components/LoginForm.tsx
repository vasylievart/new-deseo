import Input from "@/components/Input";
import Checkbox from "@/components/Checkbox";

interface LoginFormProps {
    formData: {
        email: string;
        password: string;
    };
    handleInputChange: (field: string, value: string) => void;
    emailRef: React.RefObject<HTMLInputElement | null>;
    passwordRef: React.RefObject<HTMLInputElement | null>;
    isChecked: boolean;
    setIsChecked: (checked: boolean) => void;
}


const LoginForm: React.FC<LoginFormProps> = ({ formData, handleInputChange, emailRef, passwordRef, isChecked, setIsChecked }) => {

    return (
        <>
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

            <Checkbox label="Remember me" checked={isChecked} onChange={setIsChecked} />
        </>
    );
};

export default LoginForm;

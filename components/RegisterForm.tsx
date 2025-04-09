import Input from "@/components/Input";
import Checkbox from "@/components/Checkbox";

interface RegisterFormProps {
    formData: {
        email: string;
        password: string;
        confirmPassword: string;
    };
    handleInputChange: (field: string, value: string) => void;
    emailRef: React.RefObject<HTMLInputElement | null>;
    passwordRef: React.RefObject<HTMLInputElement | null>;
    confirmPasswordRef: React.RefObject<HTMLInputElement | null>;
    isChecked: boolean;
    setIsChecked: (checked: boolean) => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ formData, handleInputChange, emailRef, passwordRef, confirmPasswordRef, isChecked, setIsChecked }) => {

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

            <Checkbox label="I agree to the processing of personal data" checked={isChecked} onChange={setIsChecked} />
        </>
    );
};

export default RegisterForm;

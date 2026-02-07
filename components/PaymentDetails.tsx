import React, {useCallback, useEffect} from 'react';
import Input from "@/components/Input";
import Textarea from "@/components/Textarea";

interface FormData {
    name: string;
    surname: string;
    email: string;
    country: string;
    city: string;
    deliveryAddress: string;
    postAddress: string;
    directionDetails: string;
    comment: string;
}

interface PaymentDetailsProps {
    formData: FormData;
    setFormData: React.Dispatch<React.SetStateAction<FormData>>;
    token: string | null;
    onSubmitExternal?: (submit: () => Promise<boolean>) => void; // Changed prop name
}

const PaymentDetails: React.FC<PaymentDetailsProps> = ({ formData, setFormData, token, onSubmitExternal }) => {
    const handleChange = (field: string) => (value: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = useCallback(async (): Promise<boolean> => {
        console.log("Form Data:", formData);

        if (!token) {
            console.error("Missing token.");
            return false;
        }

        try {
            const response = await fetch(`/api/order/${token}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fullName: formData.name + " " + formData.surname,
                    email: formData.email,
                    phone: "",
                    country: formData.country,
                    city: formData.city,
                    deliveryAddress: formData.deliveryAddress,
                    postAddress: formData.postAddress,
                    comment: formData.comment,
                }),
            });


            if (!response.ok) {
                console.error("Failed to update order");
                return false;
            }

            const updatedOrder = await response.json();
            console.log("Order updated:", updatedOrder);
            return true;

        } catch (error) {
            console.error(error);
            return false;
        }
    },[formData, token]);

    useEffect(() => {
        if (onSubmitExternal) {
            onSubmitExternal(handleSubmit); // Pass handleSubmit
        }
    }, [onSubmitExternal, handleSubmit]); // Add handleSubmit to the dependency array

    return (
        <div className="flex flex-col gap-2">
            <span className="flex justify-center text-[24px] font-bold mt-2">Payment Information</span>
            <div className="flex justify-center">
                <form onSubmit={handleSubmit}>
                    <Input
                        label="Name *"
                        name="name"
                        value={formData.name}
                        onChange={handleChange("name")}
                        type="text"
                        className="flex-1"
                    />
                    <Input
                        label="Surname *"
                        name="surname"
                        value={formData.surname}
                        onChange={handleChange("surname")}
                        type="text"
                        className="flex-1"
                    />
                    <Input
                        label="Email *"
                        name="email"
                        value={formData.email}
                        onChange={handleChange("email")}
                        type="text"
                    />
                    <span className="flex justify-center text-[24px] font-bold mt-2">Delivery Information</span>
                    <div>
                        <Input
                            label="Country *"
                            name="country"
                            value={formData.country}
                            onChange= {handleChange("country")}
                            type="text"
                        />
                        <Input
                            label="City *"
                            name="city"
                            value={formData.city}
                            onChange={handleChange("city")}
                            type="text"
                        />
                        <Input
                            label="Delivery Address *"
                            name="deliveryAddress"
                            value={formData.deliveryAddress}
                            onChange={handleChange("deliveryAddress")}
                            type="text"
                        />
                        <Input
                            label="Post Address *"
                            name="postAddress"
                            value={formData.postAddress}
                            onChange={handleChange("postAddress")}
                            type="text"
                        />
                        <Input
                            label="Direction details"
                            name="directionDetails"
                            value={formData.directionDetails}
                            placeholder="Street, building, appartment"
                            onChange={handleChange("directionDetails")}
                            type="text"
                            className="mb-2"
                        />
                        <Textarea
                            value={formData.comment}
                            label="Comment"
                            onChange={handleChange("comment")}
                            placeholder="Comment to your delivery"
                            name="comment"
                        />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PaymentDetails;

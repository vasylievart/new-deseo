import React, {useState} from 'react';
import Input from "@/components/Input";
import Button from "@/components/Button";
import Textarea from "@/components/Textarea";

const AccountDetails = () => {
    const [formData, setFormData] = useState({
        name: "",
        surname: "",
        username: "",
        email: "",
        country: "",
        city: "",
        deliveryAddress: "",
        postAddress: "",
        directionDetails: "",
        comment: ""
    });

    const handleChange = (field: string) => (value: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Form Data:",  formData);
    }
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
                        label="Username *"
                        name="username"
                        value={formData.username}
                        onChange={handleChange("username")}
                        type="text"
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
                            label="Post Address *"
                            name="postAddress"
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
    )
        ;
};

export default AccountDetails;
import React, {useState} from 'react';

const UseCreateProduct = () => {
    const [formData, setFormData] = useState({
        category: "",
        name: "",
        price: "",
        image: "",
        backgroundImage: "",
        description: "",
        materials:  "",
        sizes: "",
        colors: ""
    });
    const [error, setError] = useState<string | null>(null);
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);

        if (!formData.name) {
            setError("Email is required");
            return;
        }
        if (!formData.price) {
            setError("Price is required");
            return;
        }
        if (!formData.image) {
            setError("Email is required");
            return;
        }
        if (!formData.backgroundImage) {
            setError("Email is required");
            return;
        }
        if (!formData.description) {
            setError("Email is required");
            return;
        }
        if (!formData.materials) {
            setError("Email is required");
            return;
        }
        if (!formData.sizes) {
            setError("Email is required");
            return;
        }
        if (!formData.colors) {
            setError("Email is required");
            return;
        }
    }

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSaveToJson = async () => {
        try {
            const newProduct = {
                id: Math.floor(Math.random() * 100000), // Unique ID
                categories: formData.category.split(",").map((c) => c.trim()), // Convert to an array
                name: formData.name.trim(),
                price: parseFloat(formData.price), // Ensure it's a number
                image: formData.image.trim(),
                backgroundImage: formData.backgroundImage.trim(),
                description: formData.description.trim(),
                materials: formData.materials.split(",").map((m) => m.trim()), // Convert to an array
                sizes: formData.sizes.split(",").map((s) => Number(s.trim())).filter((s) => !isNaN(s)), // Ensure valid numbers
                colors: formData.colors.split(",").map((c) => c.trim()), // Convert to an array
            };

            const response = await fetch(`/api/products`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newProduct), // Send formatted data
            });

            if (!response.ok) {
                const errorMessage = await response.text();
                return new Error(`Failed to save product: ${errorMessage}`);
            }

            setFormData({
                category: "",
                name: "",
                price: "",
                image: "",
                backgroundImage: "",
                description: "",
                materials: "",
                sizes: "",
                colors: "",
            });

            alert("✅ Product created successfully!");
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Unknown error occurred";
            console.error("❌ Error:", error);
            setError(`Error saving product: ${errorMessage}`);
        }
    };
    return {
        handleSubmit,
        handleInputChange,
        handleSaveToJson,
        formData,
        error
    }
};

export default UseCreateProduct;
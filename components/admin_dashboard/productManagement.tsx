import React from 'react';
import Input from "@/components/Input";
import Button from "@/components/Button";
import Textarea from "@/components/Textarea";
import useCreateProduct from "@/hooks/useCreateProduct";


const ProductManagement = () => {
  const {handleSubmit, handleInputChange, handleSaveToJson, formData,} = useCreateProduct();

    return (
        <div className="w-full h-full flex flex-col px-[60px] gap-4">
            <h1 className="flex flex-row justify-center text-[24px] mt-4">Product Management</h1>
            <h2 className="flex flex-row justify-center">Create Product</h2>
            <div className="flex flex-row justify-center">
                <form onSubmit={handleSubmit}>
                    <Input
                        label="Category"
                        value={formData.category}
                        onChange={(value) => handleInputChange("category", value)}
                        type="text"/>
                    <Input
                        label="Name"
                        value={formData.name}
                        onChange={(value) => handleInputChange("name", value)}
                        type="text"/>
                    <Input
                        label="Price"
                        value={formData.price}
                        onChange={(value) => handleInputChange("price", value)}
                        type="number"/>
                    <Input
                        label="Image URL"
                        value={formData.image}
                        onChange={(value) => handleInputChange("image", value)}
                        type="text"/>
                    <Input
                        label="Background Image URL"
                        value={formData.backgroundImage}
                        onChange={(value) => handleInputChange("backgroundImage", value)}
                        type="text"/>
                    <Textarea
                        value={formData.description}
                        label="Description"
                        onChange={(value) => handleInputChange("description", value)}
                        placeholder={"Product description"}
                        name={''}/>
                    <Input
                        label="Materials"
                        value={formData.materials}

                        onChange={(value) => handleInputChange("materials", value)}
                        type="text"
                    />
                    <Input
                        label="Sizes"
                        value={formData.sizes}

                        onChange={(value) => handleInputChange("sizes", value)}
                        type="text"
                    />
                    <Input
                        label="Colors"
                        value={formData.colors}
                        onChange={(value) => handleInputChange("colors", value)}
                        type="text"
                        className="mb-2"
                    />
                    <Button onClick={handleSaveToJson} className="main_button">Save Changes</Button>
                </form>
            </div>

        </div>
    );
};

export default ProductManagement;
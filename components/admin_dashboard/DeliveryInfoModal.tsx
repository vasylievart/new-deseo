import React from 'react';
import {ActiveOrderType} from "@/components/admin_dashboard/ActiveOrder";
import Button from "@/components/Button";
 // Assuming your type is in this file

interface DeliveryInfoModalProps {
    deliveryInfo: ActiveOrderType['deliveryInformation'];
    onClose: () => void;
}

const DeliveryInfoModal: React.FC<DeliveryInfoModalProps> = ({ deliveryInfo, onClose }) => {
    return (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-text_beige p-8 shadow-lg">
                <h2 className="text-[24px] font-semibold mb-4">Delivery Details</h2>
                {deliveryInfo.map((info, index) => (
                    <div key={index} className="mb-2">
                        <p><strong>Name:</strong> {info.name} {info.surname}</p>
                        <p><strong>Email:</strong> {info.email}</p>
                        <p><strong>Country:</strong> {info.country}</p>
                        <p><strong>City:</strong> {info.city}</p>
                        <p><strong>Post Address:</strong> {info.postAddress}</p>
                        <p><strong>Delivery Address:</strong> {info.deliveryAddress}</p>
                        {deliveryInfo.length > 1 && index < deliveryInfo.length - 1 && <hr className="my-2" />}
                    </div>
                ))}
                <Button onClick={onClose} className="main_button">
                    Close
                </Button>
            </div>
        </div>
    );
};

export default DeliveryInfoModal;
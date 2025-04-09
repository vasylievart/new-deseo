import { jsPDF } from 'jspdf';
import {ActiveOrderType} from "@/components/admin_dashboard/ActiveOrder";
import FormatCurrency from "@/utils/FormatCurrency";


export const downloadPdfFile = (order: ActiveOrderType) => {
    const deliveryInfo = order.deliveryInformation[0]; // Assuming one delivery info

    if (deliveryInfo) {
        const doc = new jsPDF();
        let y = 10;
        const lineHeight = 7;

        doc.setFontSize(12);
        doc.text(`Order ID: ${order.orderId}`, 10, y);
        y += lineHeight;
        doc.text(`Name: ${order.name}`, 10, y);
        y += lineHeight;
        order.description.forEach((desc, index) => {
            doc.text(`Description ${index + 1}:`, 10, y);
            y += lineHeight;
            doc.text(`Sizes: ${desc.sizes.join(", ")}`, 10, y);
            y += lineHeight;
            doc.text(`Materials: ${desc.materials.join(", ")}`, 10, y);
            y += lineHeight;
            doc.text(`Colors: ${desc.colors.join(", ")}`, 10, y);
            y += lineHeight;
        });
        doc.text(`Price: ${FormatCurrency(order.price)}`, 10, y);
        y += lineHeight;
        doc.text(`Name: ${deliveryInfo.name} ${deliveryInfo.surname}`, 10, y);
        y += lineHeight;
        doc.text(`Email: ${deliveryInfo.email}`, 10, y);
        y += lineHeight;
        doc.text(`Country: ${deliveryInfo.country}`, 10, y);
        y += lineHeight;
        doc.text(`City: ${deliveryInfo.city}`, 10, y);
        y += lineHeight;
        doc.text(`Post Address: ${deliveryInfo.postAddress}`, 10, y);
        y += lineHeight;
        doc.text(`Delivery Address: ${deliveryInfo.deliveryAddress}`, 10, y);

        const filename = `delivery_info_order_${order.orderId}.pdf`;
        doc.save(filename);
    } else {
        alert('No delivery information available for this order.');
    }
};


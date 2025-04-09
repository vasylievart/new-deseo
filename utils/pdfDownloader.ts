import {ActiveOrderType} from "@/components/admin_dashboard/ActiveOrder";

export const downloadOrderPdf = async (order: ActiveOrderType) => {
    try {
        const response = await fetch('/api/download-order-pdf', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(order),
        });

        if (response.ok) {
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `order_${order.orderId}.pdf`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } else {
            console.error('Failed to download PDF:', response.status);
            alert('Failed to download order information.');
        }
    } catch (error) {
        console.error('Error downloading PDF:', error);
        alert('An error occurred while downloading.');
    }
};


import { useState } from "react";


export function useCoupon() {
    const [couponCode, setCouponCode] = useState("");
    const [discount, setDiscount] = useState(0);
    const [error, setError] = useState("");
    const [used, setUsed] = useState<boolean>(false);

    const applyCoupon = async () => {
        try {
            const res = await fetch("/api/cart/coupon", {
                method: "POST",
                body: JSON.stringify({ code: couponCode }),
            });

            const data = await res.json();
            console.log(data);

            if (!res.ok) throw new Error(data.error);


            setDiscount(data.discount);
            setUsed(data.used);
            setCouponCode("");
            setError("");
        } catch (err: any) {
            setDiscount(0);
            setUsed(false);
            setError(err.message);
        }
    };

    return {
        couponCode,
        setCouponCode,
        discount,
        error,
        applyCoupon,
        used,
        setUsed,
    };
}

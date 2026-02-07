const formatPrice = (price: number ): string => {
    return new Intl.NumberFormat("es-Es", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2, // Ensures two decimal places
    }).format(price/100);
};

export default formatPrice;
import HeaderSelect from "@/components/HeaderSelect";

const jewelryOptions = [
    {
        label: "Collections",
        subOptions: [
            { label: "Spring 2025", path: "/jewelry/spring-2025" },
            { label: "Summer 2025", path: "/jewelry/summer-2025" },
            { label: "Autumn 2025", path: "/jewelry/autumn-2025" }
        ]
    },
    { label: "Rings", path: "/jewelry/products?category=rings" },
    { label: "Necklaces", path: "/jewelry/products?category=necklaces" },
    { label: "Bracelets", path: "/jewelry/products?category=bracelets" },
    { label: "Earrings", path: "/jewelry/products?category=earrings" },
];

const Jewelry = () => <HeaderSelect title="Jewelry" options={jewelryOptions} />;

export default Jewelry;




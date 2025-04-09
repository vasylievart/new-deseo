import HeaderSelect from "@/components/HeaderSelect";

const accessoriesOptions = [
    {
        label: "Collections",
        subOptions: [
            { label: "Spring 2025", path: "/accessories/spring-2025" },
            { label: "Summer 2025", path: "/accessories/summer-2025" },
            { label: "Autumn 2025", path: "/accessories/autumn-2025" }
        ]
    },
    { label: "Bags", path: "/accessories/bags" },
    { label: "Brooches", path: "/accessories/brooches" }
];

const Jewelry = () => <HeaderSelect title="Accessories" options={accessoriesOptions} />;

export default Jewelry;

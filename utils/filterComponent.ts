export interface FilterObject {
    searchTerm: string;
    material: string[];
    color: string[];
    size: number[];
    onSale: boolean;
    price: number[];
    salePrice: number[];
    sort: "asc" | "desc";
}


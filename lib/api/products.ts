export async function getAllProducts() {
    const res = await fetch('/api/products');
    console.log("products",res);
    const data = await res.json();
    console.log("This is my data mufa!",data);
    return data.products;
}
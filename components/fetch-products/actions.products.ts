import {prisma} from "@/lib/prisma";

export async function getProductsOnSale(){
    const products = await prisma.product.findMany({
        where: {
            isOnSale: true,
        },
        include: {
            category: true,
            items: {
                include: {
                    materials: {
                        include:{
                            material: true,
                        }
                    },
                    colors: {
                        include: {
                            color: true,
                        }
                    },
                    sizes: {
                        include: {
                            size: true,
                        }
                    },
                }
            },
        },
    });
    if(!products.length) {
        return {message: "There are not products on sale"}
    }
    return products;
}

export async function getProductByCollection({params} : { params: { collection: string } }) {
    const {collection} = await params;
    const products = await prisma.product.findMany({
        where: {
            collection: {
                name: {
                    equals: collection,
                    mode: "insensitive"
                }
            },
        },
        include: {
            items: {
                include: {
                    materials: {
                        include:{
                            material: true,
                        }
                    },
                    colors: {
                        include: {
                            color: true,
                        }
                    },
                    sizes: {
                        include: {
                            size: true,
                        }
                    },
                }
            },
        },
    });
    if(!products){
        return {message: "There are not products in collection"}
    }
}
import {prisma} from "@/lib/prisma";



export async function getProducts() {
    const products = await prisma.product.findMany({
        include: {
            category: true,
            items: {
                include: {
                    materials: {
                        include: {
                            material: true,
                        }
                    },
                    sizes: {
                        include: {
                            size: true,
                        }
                    },
                    colors:{
                        include: {
                            color: true,
                        }
                    },
                }
            },
        }
    });
    return products
}

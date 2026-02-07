import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {findOrCreateCart} from "@/lib/find-or-create-cart";
import {CreateCartItemValues} from "@/app/servies/dto/cart.dto";
import {updateCartTotalAmount} from "@/lib/update-cart-total-amount.";


export async function GET(req: NextRequest) {
    try{
        const token = req.cookies.get("cartToken")?.value;
        console.log("[GET] Cart token:", token);

        if (!token) {
            console.log("[GET] No token found, returning empty cart.");
            return NextResponse.json({totalAmount: 0, items: []});
        }

        const userCart = await prisma.cart.findFirst({
            where: {
                OR: [
                    {
                        token,
                    },
                ],
            },
            include: {
                items:{
                    orderBy: {
                        createdAt: "desc",
                    },
                    include: {
                        productItem: {
                            include: {
                                product: true,
                                materials: {
                                    include: {
                                        material: true,
                                    }
                                },
                                colors: {
                                    include: {
                                        color: true,
                                    }
                                },
                                sizes: {
                                    include:{
                                        size: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });


        if (!userCart) {
            console.log("[GET] No cart found for token.");
            return NextResponse.json({ totalAmount: 0, items: [] });
        }

        console.log("[GET] Fetched cart:", userCart);
        return NextResponse.json(userCart);
    } catch (error) {
        console.log ("[CART_GET] Server error:", error);
        return NextResponse.json({message: "Failed to get cart"}, {status: 500});
    }
}

export async function POST(req: NextRequest) {
    try {
        let token = req.cookies.get("cartToken")?.value;

        if (!token) {
            token = crypto.randomUUID();
        }

        const userCart = await findOrCreateCart(token);

        const data = (await req.json()) as CreateCartItemValues;

        const findCartItem = await prisma.cartItem.findFirst({
            where: {
                cartId: userCart.id,
                productItemId: data.productItemId,
                colorId: data.colorId,
                sizeId: data.sizeId,
                materialId: data.materialId,
            },
        });

        if (findCartItem) {
            await prisma.cartItem.update({
                where:{
                    id: findCartItem.id
                },
                data: {
                    quantity: findCartItem.quantity + data.quantity,
                },
            });
            console.log("Found cart item:",data)
        } else {
            await prisma.cartItem.create({
                data: {
                    cartId: userCart.id,
                    productItemId: data.productItemId,
                    quantity: data.quantity,
                    colorId: data.colorId,
                    sizeId: data.sizeId,
                    materialId: data.materialId,
                },
            });
            console.log("Created cart item:",data);
        }

        const updateUserCart = await updateCartTotalAmount(token);

        const resp = NextResponse.json(updateUserCart);
        resp.cookies.set("cartToken", token);
        return resp;
    } catch (error) {
        console.log('[CART_POST] Server error', error);
        return NextResponse.json({ message: 'Failed create a cart' }, { status: 500 });
    }
}
import Image from "next/image";
import FormatSizes from "@/utils/FormatSizes";
import formatCurrency from "@/utils/FormatCurrency";
import Counter from "@/components/Counter";
import Button from "@/components/Button";
import AdditionalBlock from "@/ui/AdditionalBlock";
import {prisma} from "@/lib/prisma";
import {Product as PrismaProduct} from "@prisma/client";

type Product = PrismaProduct;


export default async function Page(props: { params: { productId: string } }){
    const {productId} = props.params;
    const product = await prisma.product.findUnique({
        where: {
            id: Number(productId)
        },
    }) as Product | null;
    console.log(product);

    if (!product) {
        return <div>Product not found.</div>;
    }

    return (
        <div className="w-full h-full px-[60px]">
            <div className="flex flex-row w-full h-[48px] items-start justify-start text-[10px] font-semibold gap-2">
                <a href={"/"}>Home</a>
                <a href={`/jewelry/products?category=${product.categories}`}>{product.categories}</a>
                <a href={`/jewelry/rings/${product.name}`}></a>
            </div>
            <div className="flex flex-row w-full h-full mb-[40px] border-b-[1px] border-text_green">
                <div className="flex flex-wrap basis-2/3 gap-2 mb-8">
                    <Image className="col" src={product.image} alt={product.name} width={448} height={622}/>
                    <Image src={product.image} alt={product.name} width={448} height={622}/>
                    <Image src={product.image} alt={product.name} width={448} height={622}/>
                    <Image src={product.image} alt={product.name} width={448} height={622}/>
                </div>
                <div className="basis-1/3 gap-2">
                    <h1 className="text-[32px] font-bold">{product.name}</h1>
                    <p className="text-[32px]">{formatCurrency(Number(product.price))}</p>
                    <h3 className="text-[24px]">DETAILS</h3>
                    <p className="text-[12px]">Materials: {product.materials.join(", ")}</p>
                    <p className="text-[12px]">Sizes: {FormatSizes(product.sizes)}</p>
                    <p className="text-[12px]">Colors: {product.colors.join(", ")}</p>
                    <div className="flex flex-row gap-4">
                        <Counter className="w-[62px] h-[38px] text-[16px] text-center p-2 justify-between"/>
                        <Button className="main_button">Add To Card</Button>
                    </div>
                    <span className="text-[12px]">Categories: <a>rings</a>,<a>beads</a></span>
                </div>
            </div>
            <AdditionalBlock description={product.description} title={product.name}/>
        </div>
    )
}

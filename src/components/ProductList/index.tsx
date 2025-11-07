import type { Product } from "../../interfaces"
import { CardProduct } from "../CardProduct"

interface ProductListProps {
    products: Product[]
}

export const ProductList = ({ products }: ProductListProps) => {
    return (
        <section className="grid 
        gap-4 
        grid-cols-[repeat(auto-fit,minmax(350px,1fr))]
        mb-10
        ">
            <CardProduct products={products} />
        </section>
    )
}

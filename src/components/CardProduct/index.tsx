import { Fragment } from "react/jsx-runtime"
import type { Product } from "../../interfaces"
import { useContext } from "react"
import { CartContext } from "../../contexts/CartContext"
import { MdAddShoppingCart } from "react-icons/md"
import { Link } from "@tanstack/react-router";


interface CardProductProps {
    products: Product[]
}

export const CardProduct = ({ products }: CardProductProps) => {
    const { addProductIntoCart } = useContext(CartContext)

    return (
        <Fragment>
            {products.map(product => (
                <div className="bg-white rounded-2xl">
                    <Link to={`/products/$productId`} params={{ productId: String(product.id) }}>
                        <img src={product.image} alt={product.name} />
                    </Link>

                    <div className="text-black rounded-2xl p-4">
                        <Link
                            className="uppercase font-bold"
                            to={`/products/$productId`}
                            params={{ productId: String(product.id) }}
                        >
                            {product.name}
                        </Link>
                        <p>{product.color}</p>
                        <div className="flex justify-between mt-2.5">
                            <p className="font-bold">R${product.price},00</p>
                            <button onClick={() => addProductIntoCart(product)} className="cursor-pointer">
                                <MdAddShoppingCart className="h-7 w-7" />
                            </button>
                        </div>
                    </div>

                </div>
            ))}
        </Fragment>
    )
}

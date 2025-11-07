import { useContext } from "react"
import { CartContext } from "../../contexts/CartContext"
import { currencyFormat } from "../../helpers/currencyFormat"

export const Subtotal = () => {
    const { cart } = useContext(CartContext)

    const totalAmount = cart.reduce((acc, item) => (acc += item.price), 0)

    return (
        <span>
            <strong>{currencyFormat(totalAmount)}</strong>
        </span>
    )
}

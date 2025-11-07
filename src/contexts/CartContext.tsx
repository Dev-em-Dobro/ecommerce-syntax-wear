import { createContext, useState, useEffect } from 'react'
import type { Product } from '../interfaces'

interface ProductCart extends Product {
    quantity: number
}

interface CartContextType {
    cart: ProductCart[]
    cartIsOpen: boolean
    setCartIsOpen: React.Dispatch<React.SetStateAction<boolean>>
    addProductIntoCart: (product: Product) => void
    removeProductFromCart: (product: ProductCart) => void
    productCartIncrement: (product: ProductCart) => void
    productCartDecrement: (product: ProductCart) => void
}

export const CartContext = createContext({} as CartContextType)

interface CartProviderProps {
    children: React.ReactNode
}

const localStorageKey = "@SyntaxWear:cart"

export const CartProvider = ({ children }: CartProviderProps) => {
    const [cart, setCart] = useState<ProductCart[]>([])
    const [cartIsOpen, setCartIsOpen] = useState<boolean>(false)

    useEffect(() => {
        if (cart.length === 0) return
        localStorage.setItem(localStorageKey, JSON.stringify(cart))
    }, [cart])

    useEffect(() => {
        const cartFromLocalStorage = localStorage.getItem(localStorageKey)

        const parsedCart =
            cartFromLocalStorage !== null
                ? JSON.parse(cartFromLocalStorage)
                : []

        setCart(parsedCart)
    }, [])

    function clearCart() {
        localStorage.removeItem(localStorageKey)
    }

    function addProductIntoCart(product: Product): void {
        const productExistentInCart = cart.find((item) => item.name === product.name && item.id === product.id)

        if (productExistentInCart) {
            const newCart = cart.map((item) => {
                if (item.id === product.id) {
                    const quantity = item.quantity + 1

                    return {
                        ...item,
                        quantity
                    }
                }

                return item
            })

            setCart(newCart)
            setCartIsOpen(true)

            return
        }

        const newProduct = { ...product, quantity: 1 }
        const newCart = [...cart, newProduct]
        setCart(newCart)
        setCartIsOpen(true)
    }

    function removeProductFromCart(product: ProductCart) {
        const newCart = cart.filter(
            (item) => !(item.id === product.id && item.name === product.name)
        )

        setCart(newCart)

        clearCart()
    }

    function updateProductQuantity(product: ProductCart, newQuantity: number) {
        if (newQuantity <= 0) return;

        const productExistentInCart = cart.find(
            (item) => item.id === product.id && item.name === product.name
        )

        if (!productExistentInCart) return

        const newCart = cart.map((item) => {
            if (item.id === product.id) {
                return {
                    ...item,
                    quantity: newQuantity,
                }
            }

            return item
        })

        setCart(newCart)
    }

    function productCartIncrement(product: ProductCart): void {
        updateProductQuantity(product, product.quantity + 1)
    }

    function productCartDecrement(product: ProductCart): void {
        updateProductQuantity(product, product.quantity - 1)
    }

    return (
        <CartContext.Provider value={{
            cart,
            addProductIntoCart,
            removeProductFromCart,
            productCartIncrement,
            productCartDecrement,
            cartIsOpen,
            setCartIsOpen
        }}>
            {children}
        </CartContext.Provider>
    )
}

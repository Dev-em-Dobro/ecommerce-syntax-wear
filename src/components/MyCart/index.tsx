import { useContext } from 'react'
import IconCart from '/assets/icon-cart.png'
import { CartContext } from '../../contexts/CartContext'

export const MyCart = () => {
    const {
        cart,
        productCartDecrement,
        productCartIncrement,
        removeProductFromCart,
        cartIsOpen,
        setCartIsOpen
    } = useContext(CartContext)

    return (
        <>
            <button
                className='cursor-pointer'
                onClick={() => setCartIsOpen(!cartIsOpen)}
            >
                <img src={IconCart} alt='Icon cart' />
            </button>

            <div
                className={` ${cartIsOpen ? 'bg-black/60 visible' : 'bg-transparent invisible'}
                    fixed top-0 bottom-0 right-0 left-0 transition-all duration-500
                `}
                onClick={() => setCartIsOpen(false)}
            >
                <div
                    className={`${cartIsOpen ? 'translate-x-0' : 'translate-x-full'}
                        absolute top-0 right-0 bottom-0 bg-white pt-6
                        transition-all duration-500 ease-in-out
                    `}
                    onClick={(e) => e.stopPropagation()}
                >

                    <header className="flex items-center justify-between px-5">
                        <p className="text-2xl font-bold">Carrinho ({cart.length})</p>
                        <button
                            className="text-xl"
                            onClick={() => setCartIsOpen(!cartIsOpen)}
                        >
                            X
                        </button>
                    </header>

                    <ul className='px-4 overflow-y-auto scrollbar-hide h-[calc(100%_-_140px)]'>
                        {cart.map(product => (
                            <li key={product.id} className='flex flex-col gap-1 px-6 py-4'>
                                <button
                                    className="self-end text-xs cursor-pointer"
                                    onClick={() => removeProductFromCart(product)}
                                >
                                    X
                                </button>

                                <div className='flex gap-4'>
                                    <img src={product.image} alt={product.name} className='w-16 h-16' />

                                    <div className='flex flex-col items-start'>
                                        <p className='mb-1 text-sm'>{product.name}</p>
                                        <p className='mb-1 text-sm'>Quantidade: {product.quantity}</p>
                                        <p className='mb-3.5'>
                                            <span className='font-bold mr-1.5'>R${product.price}</span>
                                            à vista
                                        </p>
                                        <div className='border flex gap-6 py-1 px-3'>
                                            <button className='cursor-pointer' onClick={() => productCartDecrement(product)}
                                            > - </button>
                                            <p>{product.quantity}</p>
                                            <button className='cursor-pointer' onClick={() => productCartIncrement(product)}>+</button>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <footer className='absolute p-4 bottom-0 bg-white w-full h-[100px]'>
                        <button className='w-full h-full bg-black text-white rounded-[2px] cursor-pointer'>
                            Fechar pedido
                        </button>
                    </footer>
                </div>
            </div>
        </>
    )
}

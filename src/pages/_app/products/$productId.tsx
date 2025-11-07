import { createFileRoute, Link } from '@tanstack/react-router'
import { products } from '../../../mocks'
import { useContext } from 'react'
import { CartContext } from '../../../contexts/CartContext'
import { currencyFormat } from '../../../helpers/currencyFormat'

export const Route = createFileRoute('/_app/products/$productId')({
    component: RouteComponent,
})

function RouteComponent() {
    const { productId } = Route.useParams()
    const { addProductIntoCart } = useContext(CartContext)

    const productFiltered = products.find(product => product.id === Number(productId))
    // const similarProducts = products.filter(product => productFiltered.)

    const originalPrice = productFiltered?.price ?? 0
    const discountPrice = originalPrice * 0.9
    const produtoParcelado = originalPrice / 6

    return (
        <section className='container mb-10'>
            <nav className="text-sm mb-5 ml-10">
                <Link to="/" className="text-gray-600 hover:underline">Home</Link> /{" "}
                <Link to="/" className="text-gray-600 hover:underline">Produtos</Link> /{" "}
                <span className="font-semibold">{productFiltered?.name}</span>
            </nav>

            <div className='flex justify-center gap-10'>
                <img src={productFiltered?.image} alt={productFiltered?.name} className='w-[504px] bg-white rounded-2xl' />

                <div className='text-black'>
                    <h1 className='text-4xl font-bold mb-1'>{productFiltered?.name}</h1>
                    <p className='mb-2'>Cor: {productFiltered?.color}</p>
                    <p className="line-through text-sm text-[#878787]">
                        {currencyFormat(originalPrice)}
                    </p>
                    <p className="text-3xl font-bold text-black mb-2">
                        {currencyFormat(discountPrice)} no <span className='uppercase'>pix</span>
                    </p>
                    <p className='text-sm text-[#878787]'>Você economiza: <span className='font-semibold'>-R$ (-10%)</span></p>
                    <p className='mb-2'>ou <span className='text-[#38373A] font-semibold'>6x </span>de <span className='text-[#38373A] font-semibold'>
                        {currencyFormat(produtoParcelado)}
                    </span>
                    </p>
                    <p className='max-w-[500px] mb-3'>{productFiltered?.description}</p>
                    <div className='mb-3'>
                        <p className='text-sm'>Calcular o prazo de entrega</p>
                        <form className='flex gap-3'>
                            <input type='text' placeholder='Insira seu CEP' className='border border-[#c0c0c0] rounded-md p-3' />
                            <button type='submit' className='bg-black text-white py-3 px-6 rounded-md cursor-pointer'>Calcular</button>
                        </form>
                    </div>
                    <button
                        onClick={() => addProductIntoCart(productFiltered!)}
                        className='bg-black text-white rounded-md p-5 w-full cursor-pointer'
                    >
                        Adicionar ao carrinho
                    </button>
                </div>
            </div>
            {/* <div>
        <p className='text-black mb-5 text-2xl font-semibold'>Produtos semelhantes</p>
        <div className='flex gap-3'>
          {products.map(product => (
            <div key={product.id} className='bg-white rounded-2xl'>
              <img src={product.image} alt={product.name} />
            </div>
          )).slice(0, 4)}
        </div>
      </div> */}
        </section>
    )
}

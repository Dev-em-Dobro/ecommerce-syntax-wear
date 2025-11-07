import { Button } from '../Button'
import { Overlay } from '../Overlay'
import Banner from '/assets/banner.jpg'

export const Hero = () => {
    return (
        <div className='container'>
            <section className="relative h-[31.25rem] rounded-[20px] mb-10">
                <img
                    src={Banner}
                    alt="Banner principal"
                    className="w-full h-full object-cover rounded-[20px]"
                />

                <Overlay
                    subtitle="Transforme qualquer passo em presença."
                    className="bottom-0 pb-24 justify-end items-end"
                >
                    <Button variant="secondary" size="sm">Ver modelos</Button>
                    <Button>Comprar</Button>
                </Overlay>
            </section>
        </div>
    )
}

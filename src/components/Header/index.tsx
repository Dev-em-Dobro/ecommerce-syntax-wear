import Logo from '/assets/logo.png'
import IconUser from '/assets/icon-user.png'
import IconAbout from '/assets/icon-about.png'
import { Link } from '@tanstack/react-router'
import { CiShop } from "react-icons/ci"
import { MyCart } from '../MyCart'

export const Header = () => {
    return (
        <div className="relative">
            <header className="absolute top-0 left-0 right-0 z-10 px-10">
                <div className="max-w-[1600px] bg-white mx-auto flex justify-between items-center py-5 px-7 rounded-2xl mt-5">
                    <img src={Logo} alt="Logo" />

                    <nav className='hidden md:block'>
                        <ul className="flex gap-4 text-black">
                            <li>
                                <a href="#">Masculino</a>
                            </li>
                            <li>
                                <a href="#">Feminino</a>
                            </li>
                            <li>
                                <Link to='/products'>Outlet</Link>
                            </li>
                        </ul>
                    </nav>

                    <nav>
                        <ul className="flex gap-4 text-black items-center">
                            <Link to='/products' className='md:hidden'>
                                <CiShop className='h-6 w-6 text-accent stroke-[0.5]' />
                            </Link>
                            <li className='hidden md:block'>
                                <a href="#">Nossas Lojas</a>
                            </li>
                            <li className='hidden md:block'>
                                <a href="#">Sobre</a>
                            </li>
                            <li>
                                <a>
                                    <img src={IconUser} alt='Auth' />
                                </a>
                            </li>
                            <li className='hidden md:block'>
                                <a>
                                    <img src={IconAbout} alt='About' />
                                </a>
                            </li>
                            <MyCart />
                        </ul>
                    </nav>
                </div>
            </header>
        </div>
    )
}
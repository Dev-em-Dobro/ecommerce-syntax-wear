import { Link } from '@tanstack/react-router'
import LogoImage from '/assets/logo.png'

export const Logo = () => {
    return (
        <Link to='/' className='self-center'>
            <img src={LogoImage} alt='Logo' className='w-[160px] ' />
        </Link>
    )
}

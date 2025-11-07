import IconInstagram from '/assets/icon-instagram.png'
import IconWhatsapp from '/assets/icon-whatsapp.png'
import IconTiktok from '/assets/icon-tiktok.png'
import IconFacebook from '/assets/icon-facebook.png'

const socialLinks = [
    { name: 'Instagram', icon: IconInstagram, href: '#' },
    { name: 'Whatsapp', icon: IconWhatsapp, href: '#' },
    { name: 'Tiktok', icon: IconTiktok, href: '#' },
    { name: 'Facebook', icon: IconFacebook, href: '#' },
]

export const SocialLinks = () => {
    return (
        <div>
            <p className="mb-4 text-surface-alt text-xl font-medium">Redes sociais</p>
            <ul className="flex gap-5">
                {socialLinks.map(({ name, icon, href }) => (
                    <li key={name}>
                        <a href={href} aria-label={name}>
                            <img src={icon} alt={name} />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}

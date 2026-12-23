import './Header.scss'
import classNames from 'classnames'
import Logo from '@/components/ui/Logo/Logo'
import Socials from '@/components/ui/Socials/Socials'
import ButtonDropdown from '@/components/ui/ButtonDropdown/ButtonDropdown'
import getPageUrl from '@/utils/getPageUrl'

const Header = (props) => {
   const { url } = props

   // Use the same URL helper for both menu links and the current page.
   // This keeps BASE_URL handling in one place and works on GitHub Pages.
   const currentPage = getPageUrl(url)

   const menuItems = [
      {
         label: 'Home',
         href: getPageUrl('/'),
      },
      {
         label: 'Recipes',
         href: getPageUrl('/recipes'),
      },
      {
         label: 'Blog',
         href: getPageUrl('/blog'),
      },
      {
         label: 'Contact',
         href: getPageUrl('/contact'),
      },
   ]

   return (
      <header className="header" data-js-header-hidden="">
         <div className="header-wrapper">
            <Logo />

            <div className="line line__hover"></div>
            <div className="line line__active"></div>

            <nav
               className="header__nav"
               data-js-overlay-menu-mobile=""
            >
               <ul className="header__list">
                  {menuItems.map(({ label, href }) => (
                     <li key={href}>
                        <a
                           className={classNames('header__link', {
                              'is-active-page': href === currentPage,
                           })}
                           href={href}
                        >
                           {label}
                        </a>
                     </li>
                  ))}
               </ul>
            </nav>

            <Socials className="header__soc1als" />

            <ButtonDropdown />
         </div>
      </header>
   )
}

export default Header

import { useState } from 'react'
import NavLink from './NavLink'
import logo from '../assets/logo.png'
import ImageWithFallback from './ImageWithFallback'

function Header({ cartCount, onCartClick, onNavClick }) {
  console.log('Header: render')
  return (
    <header className="sticky top-0 left-0 w-full z-50 bg-gradient-to-b from-orange-100/95 via-amber-100/90 to-white/95 shadow-xl border-b border-orange-200">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-2 md:gap-4 px-4 py-3 md:py-4 relative">
        <div className="flex items-center min-w-fit pr-3 gap-2">
          <a href="#about" className="flex items-center gap-2 group select-none">
            <ImageWithFallback src={logo} alt="Логотип sssouch" className="h-10 md:h-12 w-auto object-contain drop-shadow mr-1" />
            <span
              className="font-black text-2xl md:text-3xl tracking-tight"
              style={{
                background: 'linear-gradient(to right, #fde68a, #fdba74 70%, #fef9c3)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: '#facc15',
                display: 'inline-block',
                filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.08))',
              }}
            >
              sssouch
            </span>
          </a>
        </div>
        <nav className="flex-1 flex justify-center md:justify-start gap-3 md:gap-6 flex-wrap">
          {[
            { id: 'about', label: 'О нас' },
            { id: 'catalog', label: 'Каталог' },
            { id: 'delivery', label: 'Доставка' },
            { id: 'contact', label: 'Связаться' },
            { id: 'reviews', label: 'Отзывы' },
            { id: 'partners', label: 'Партнёрам' }
          ].map(item => (
            <NavLink key={item.id} onClick={() => onNavClick(item.id)}>{item.label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3 min-w-fit pl-1 md:justify-end">
          <a href="tel:+79991234567" className="font-bold text-base md:text-lg px-3 py-1 rounded-lg transition-colors whitespace-nowrap select-auto bg-white/80 text-orange-900 border border-orange-300 shadow hover:bg-orange-50 font-extrabold">
            +7 (999) 123-45-67
          </a>
          <button onClick={onCartClick} className="text-orange-700 hover:text-white bg-white/90 border border-orange-300 hover:bg-orange-500 text-[34px] md:text-[40px] rounded-full shadow px-3 py-2 relative transition-colors focus:outline-none focus:ring-2 focus:ring-orange-300">
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs md:text-sm rounded-full w-7 h-7 md:w-8 md:h-8 flex items-center justify-center font-extrabold border-2 border-orange-200 shadow-lg">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header


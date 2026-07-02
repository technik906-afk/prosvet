'use client'

import { useState, useEffect } from 'react'
import styles from './Header.module.css'

const navLinks = [
  { href: '/#about', label: 'О нас' },
  { href: '/menu', label: 'Меню' },
  { href: '/#gallery', label: 'Галерея' },
  { href: '/#contacts', label: 'Контакты' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const s = window.scrollY > 60
      if (s !== scrolled) setScrolled(s)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [scrolled])

  // Блокируем скролл страницы когда меню открыто
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const headerClass = [styles.header, scrolled && styles.scrolled, menuOpen && styles.menuOpen]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header className={headerClass}>
        <a href="/" className={styles.logo} onClick={closeMenu}>просвет</a>

        <nav className={styles.nav}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <button
          className={styles.burger}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
      </div>
    </>
  )
}

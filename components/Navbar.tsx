'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navLinks = [
  { label: 'INDEX', href: '/' },
  { label: 'WORKS', href: '/works' },
  { label: 'ABOUT', href: '/about' },
]

export function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/45 backdrop-blur-md">
      <div className="mx-auto grid h-[54px] max-w-[1600px] grid-cols-2 items-center px-5 font-mono text-[14px] uppercase tracking-[0em] text-white md:grid-cols-3 md:px-8 md:text-[16px]">
        <Link
          href="/"
          className="justify-self-start transition-colors hover:text-[#E5E7EB]"
        >
          CASSIAN NORRELL
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-10 md:flex"
        >
          {navLinks.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 transition-opacity ${
                  active
                    ? 'opacity-100 after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-white'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center justify-end gap-5">
          <Link
            href="/contact"
            className={`hidden transition-opacity md:inline-block ${
              pathname === '/contact'
                ? 'underline underline-offset-4 opacity-100'
                : 'opacity-80 hover:opacity-100'
            }`}
          >
            CONTACT
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="font-mono text-[14px] uppercase text-white md:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-black/95 px-5 py-6 font-mono text-[16px] uppercase md:hidden">
          <div className="flex flex-col gap-4">
            {[...navLinks, { label: 'CONTACT', href: '/contact' }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`py-1 ${
                  isActive(item.href) ? 'text-white underline underline-offset-4' : 'text-white/70'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

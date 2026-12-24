import { useEffect, useState } from 'react'

const menu = [
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Awards', '#awards'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export default function Navbar({ nama }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <nav
      aria-label="Main"
      className={`fixed inset-x-0 top-0 z-20 text-bone transition-colors duration-300 ${
        scrolled ? 'bg-ink' : 'bg-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a
          href="#home"
          className="subtitle hidden shrink-0 text-lg md:block"
          aria-label={`${nama}, back to top`}
        >
          {nama}
        </a>
        <ul className="flex w-full items-center justify-between text-[0.8125rem] font-semibold sm:text-[0.9375rem] md:w-auto md:gap-8">
          {menu.map(([label, href]) => (
            <li key={href}>
              <a
                className="flex h-11 items-center decoration-2 underline-offset-8 hover:underline"
                href={href}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

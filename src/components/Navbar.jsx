import { useEffect, useState } from 'react'
import { Bintang } from './Icon.jsx'

const menu = [
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Awards', '#awards'],
  ['Contact', '#contact'],
]

export default function Navbar({ nama }) {
  const [gelap, setGelap] = useState(false)
  const [buka, setBuka] = useState(false)

  useEffect(() => {
    const update = () => setGelap(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!buka) return
    const tutup = (event) => event.key === 'Escape' && setBuka(false)
    window.addEventListener('keydown', tutup)
    return () => window.removeEventListener('keydown', tutup)
  }, [buka])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 border-b transition-colors duration-300 ${
        gelap || buka ? 'border-garis bg-bg' : 'border-transparent'
      }`}
    >
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
        <a href="#home" className="caps font-medium" aria-label={`${nama}, back to top`}>
          <span className="block text-terang">Electronics Engineering</span>
          <span className="block text-ash">Student & Technician</span>
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="caps flex gap-8">
            {menu.map(([label, href]) => (
              <li key={href}>
                <a className="flex h-11 items-center transition-colors hover:text-terang" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="caps hidden items-center gap-3 lg:flex">
          Available for internships
          <Bintang className="text-terang" />
        </p>
        <button
          type="button"
          className="caps flex h-11 items-center gap-3 font-medium md:hidden"
          aria-expanded={buka}
          aria-controls="menu"
          onClick={() => setBuka(!buka)}
        >
          {buka ? 'Close' : 'Menu'}
          <Bintang className="text-terang" />
        </button>
      </div>
      <nav id="menu" aria-label="Mobile" hidden={!buka} className="wrap pb-6 md:hidden">
        <ul>
          {menu.map(([label, href]) => (
            <li key={href} className="border-t border-garis">
              <a className="tall block py-3.5 text-4xl" href={href} onClick={() => setBuka(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

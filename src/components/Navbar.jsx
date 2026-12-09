const menu = [
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Skills', '#skills'],
  ['Awards', '#awards'],
  ['Leadership', '#leadership'],
  ['Contact', '#contact'],
]

export default function Navbar({ nama }) {
  return (
    <nav className="sticky top-0 z-20 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <a
          href="#home"
          className="shrink-0 font-display text-2xl font-extrabold tracking-tight"
          aria-label={`${nama}, home`}
        >
          {nama.split(' ').pop()}<span className="text-cu">.</span>
        </a>
        <ul className="nav-links flex items-center gap-5 overflow-x-auto text-sm font-medium text-mute sm:gap-7">
          {menu.map(([label, href]) => (
            <li key={href} className="shrink-0">
              <a className="transition-colors hover:text-cu" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

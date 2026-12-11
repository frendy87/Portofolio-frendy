const menu = [
  ['About', '#home'],
  ['Experience', '#experience'],
  ['Portfolio', '#projects'],
  ['Contact', '#contact'],
]

export default function Navbar({ nama }) {
  return (
    <nav className="sticky top-0 z-20 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <a
          href="#home"
          className="shrink-0 font-display text-lg font-extrabold tracking-tight sm:text-xl"
          aria-label={`${nama}, home`}
        >
          {nama}<span className="text-cu">.</span>
        </a>
        <ul className="nav-links flex items-center gap-5 overflow-x-auto text-xs font-semibold text-mute sm:gap-8 sm:text-sm">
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

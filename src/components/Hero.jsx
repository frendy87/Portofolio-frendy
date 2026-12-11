import { motion } from 'framer-motion'

export default function Hero({ profil, projectCount, experienceCount }) {
  return (
    <section
      id="home"
      className="hero-grid relative isolate flex min-h-[calc(100vh-68px)] items-center overflow-hidden border-b border-line py-16 sm:py-20"
    >
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="relative w-full">
        <motion.div
          className="mb-10 flex items-center justify-between gap-5 border-b border-line pb-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-mute sm:text-xs">
            Portfolio / 2026
          </p>
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cu sm:text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cu" />
            Available for opportunities
          </p>
        </motion.div>

        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_310px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-cu">
            Hello, I’m
          </p>
          <h1 className="hero-title font-display font-extrabold tracking-[-0.075em]">
            <span className="block text-[clamp(3.7rem,9.5vw,8.8rem)] leading-[0.78]">
              {profil.nama.split(' ').slice(0, 2).join(' ')}
            </span>
            <span className="block text-[clamp(3.7rem,9.5vw,8.8rem)] leading-[0.86] text-cu">
              {profil.nama.split(' ').slice(2).join(' ')}
            </span>
          </h1>
          <div className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="max-w-2xl text-lg font-bold leading-snug sm:text-xl">
                {profil.judul}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-6 text-mute sm:text-base sm:leading-7">
                {profil.deskripsi}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center justify-between gap-8 border border-line px-5 py-4 text-sm font-bold transition hover:border-cu hover:bg-cu hover:text-white"
              >
                Explore work
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                  ↘
                </span>
              </a>
              <a
                href={profil.cv}
                download
                className="inline-flex items-center justify-between gap-3 bg-cu px-5 py-4 text-sm font-bold text-white transition hover:bg-[#ff4050]"
              >
                Download CV
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[310px]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="absolute -inset-3 translate-x-3 translate-y-3 border border-cu/60" />
          <div className="relative overflow-hidden border border-line bg-[#1a0c0e]">
            <img
              src={profil.foto}
              alt={`Portrait of ${profil.nama}`}
              className="aspect-[0.86] w-full object-cover grayscale-[15%]"
            />
            <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 to-transparent px-4 pb-4 pt-16 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
              {profil.lokasi}
            </span>
          </div>
        </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-3 border-y border-line">
          {[
            [profil.gpa, 'Current GPA'],
            [String(projectCount).padStart(2, '0'), 'Projects'],
            [String(experienceCount).padStart(2, '0'), 'Work roles'],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`py-5 ${index ? 'border-l border-line pl-4 sm:pl-7' : ''}`}
            >
              <p className="font-display text-2xl font-extrabold text-cu sm:text-4xl">
                {value}
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-mute sm:text-xs">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

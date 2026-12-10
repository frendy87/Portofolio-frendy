import { motion } from 'framer-motion'

export default function Hero({ profil, projectCount, experienceCount }) {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-line py-12 sm:py-16 md:py-20"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[10%] -translate-x-1/2 whitespace-nowrap font-display text-[clamp(4rem,11vw,10rem)] font-extrabold leading-none tracking-[-0.09em] text-[#501117]/70"
      >
        PORTFOLIO
      </span>
      <div className="relative grid items-center gap-10 md:grid-cols-[1fr_0.82fr_0.62fr] md:gap-8">
        <motion.div
          className="order-1"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
        <p
          className="mb-8 inline-flex items-center gap-2 border border-line bg-[#100b0c] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-mute sm:text-xs"
        >
          <span className="h-2 w-2 rounded-full bg-cu" />
          Robotics · Embedded Systems · Automation · Medical Electronics
        </p>
        <p className="mb-2 font-display text-xl italic text-cu sm:text-2xl">
          Hello, I’m
        </p>
        <h1 className="max-w-[12ch] font-display text-5xl font-extrabold leading-[0.92] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
          {profil.nama}
        </h1>
        <p className="mt-5 text-sm font-bold uppercase leading-6 tracking-[0.12em] text-cu sm:text-base">
          {profil.judul}
        </p>
        <p className="mt-4 max-w-lg text-sm leading-6 text-mute sm:text-base sm:leading-7">
          {profil.deskripsi}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#experience"
            className="inline-flex items-center gap-2 bg-cu px-5 py-3 text-sm font-bold text-white transition hover:bg-[#ff4050]"
          >
            View experience <span aria-hidden="true">↗</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center border border-line px-5 py-3 text-sm font-semibold transition hover:border-cu hover:text-cu"
          >
            Contact me
          </a>
        </div>
        </motion.div>
        <motion.div
          className="relative order-2 mx-auto w-full max-w-[310px] md:max-w-none"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="absolute -inset-3 translate-x-2 translate-y-3 border border-cu/50" />
          <div className="relative overflow-hidden border border-line bg-[#1a0c0e]">
            <img
              src={profil.foto}
              alt={`Portrait of ${profil.nama}`}
              className="aspect-[0.78] w-full object-cover"
            />
            <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent px-4 pb-4 pt-12 text-xs font-semibold uppercase tracking-[0.16em] text-white">
              {profil.lokasi}
            </span>
          </div>
        </motion.div>
        <aside className="order-3 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-line pt-5 md:grid-cols-1 md:border-l md:border-t-0 md:pl-6 md:pt-0">
          <div className="col-span-2 border-b border-line pb-4 md:col-span-1 md:border-b md:border-line md:pb-5">
            <p className="font-display text-3xl font-extrabold text-cu sm:text-4xl">
              {profil.gpa}
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-mute sm:text-xs">
              Current GPA
            </p>
          </div>
          <div className="md:border-b md:border-line md:py-5">
            <p className="font-display text-3xl font-extrabold text-cu sm:text-4xl">
              {String(projectCount).padStart(2, '0')}
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-mute sm:text-xs">
              Featured projects
            </p>
          </div>
          <div className="md:py-5">
            <p className="font-display text-3xl font-extrabold text-cu sm:text-4xl">
              {String(experienceCount).padStart(2, '0')}
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-mute sm:text-xs">
              Work roles
            </p>
          </div>
          <p className="col-span-2 mt-1 flex items-center gap-2 text-xs font-semibold text-mute md:col-span-1 md:border-t md:border-line md:pt-5">
            <span className="h-2 w-2 rounded-full bg-cu" />
            Open to internship opportunities
          </p>
        </aside>
      </div>
    </section>
  )
}

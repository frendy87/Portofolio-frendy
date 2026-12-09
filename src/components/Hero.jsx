import { motion } from 'framer-motion'

export default function Hero({ profil }) {
  return (
    <section
      id="beranda"
      className="grid items-center gap-12 pb-16 pt-12 sm:pb-24 sm:pt-20 md:grid-cols-[1.3fr_0.7fr]"
    >
      <div className="order-2 md:order-1">
        <motion.p
          className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-cu"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="h-2 w-2 rounded-full bg-cu" />
          Mahasiswa Teknik Elektronika
        </motion.p>
        <motion.h1
          className="max-w-[13ch] font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          {profil.judul}
        </motion.h1>
        <motion.p
          className="mt-6 max-w-xl text-base leading-7 text-mute sm:text-lg sm:leading-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {profil.deskripsi}
        </motion.p>
        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a
            href="#proyek"
            className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-cu"
          >
            Lihat proyek <span aria-hidden="true">↗</span>
          </a>
          <a
            href="#kontak"
            className="rounded-full border border-ink/25 px-6 py-3 text-sm font-semibold transition hover:border-cu hover:text-cu"
          >
            Hubungi saya
          </a>
        </motion.div>
        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-line pt-5 text-sm text-mute">
          <span>
            <span className="mr-2 text-cu">✳</span>Embedded systems
          </span>
          <span>
            <span className="mr-2 text-cu">✳</span>Elektronika daya
          </span>
        </div>
      </div>
      <motion.div
        className="relative order-1 mx-auto w-full max-w-[340px] md:order-2 md:max-w-none"
        initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.65, delay: 0.1 }}
      >
        <div className="absolute -right-3 top-8 h-full w-full rounded-[180px_180px_32px_32px] border border-cu/40 sm:-right-5" />
        <div className="relative overflow-hidden rounded-[180px_180px_32px_32px] bg-[#e8b44d]">
          <img
            src={profil.foto}
            alt={`Foto ${profil.nama}`}
            className="aspect-[0.78] w-full object-cover"
          />
        </div>
        <div className="absolute -bottom-5 -left-4 rounded-2xl border border-line bg-paper px-4 py-3 shadow-sm sm:-left-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-mute">
            Sedang membangun
          </p>
          <p className="font-display text-lg font-bold">Sistem yang berguna.</p>
        </div>
        <span className="absolute -right-1 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-cu font-display text-2xl text-white">
          +
        </span>
      </motion.div>
    </section>
  )
}

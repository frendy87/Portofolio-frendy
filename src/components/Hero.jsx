import { motion, useReducedMotion } from 'framer-motion'

export default function Hero({ profil }) {
  const diam = useReducedMotion()
  const masuk = (delay) => ({
    initial: diam ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section id="home" className="hero">
      <div className="wrap relative flex h-full flex-col pt-24 lg:justify-center lg:pb-10 lg:pt-16">
        <h1 className="title hero-name">
          {profil.nama.split(' ').map((kata, index) => (
            <motion.span key={kata} className="block" {...masuk(index * 0.09)}>
              {kata}{' '}
            </motion.span>
          ))}
        </h1>
        <motion.div className="mt-7 max-w-[35rem] lg:mt-9" {...masuk(0.3)}>
          <p className="subtitle text-xl sm:text-2xl">{profil.judul}</p>
          <p className="mt-3">{profil.deskripsi}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="btn bg-bone text-ink hover:bg-ink hover:text-bone"
            >
              See projects
            </a>
            <a
              href={profil.cv}
              download={`CV ${profil.nama}.pdf`}
              className="btn bg-ink text-bone hover:bg-bone hover:text-ink"
            >
              Download CV
            </a>
          </div>
        </motion.div>
      </div>
      <picture>
        <source media="(min-width: 1024px)" srcSet={profil.fotoLebar} />
        <img
          src={profil.fotoTinggi}
          alt={`${profil.nama} standing with arms crossed in a navy Semarang State Polytechnic blazer`}
          className="hero-photo"
          fetchPriority="high"
        />
      </picture>
    </section>
  )
}

export default function Contact({ profil }) {
  return (
    <section
      id="kontak"
      className="mt-16 overflow-hidden rounded-3xl bg-ink px-6 py-10 text-white sm:mt-20 sm:px-10 sm:py-14"
    >
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#e8b44d]">
        Mari terhubung
      </p>
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 className="max-w-lg font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Punya proyek menarik? Saya siap belajar dan berkolaborasi.
          </h2>
          <div className="mt-6 flex flex-col items-start gap-2">
            <a
              href={`mailto:${profil.email}`}
              className="inline-flex items-center gap-2 border-b border-[#e8b44d] pb-1 text-lg font-medium text-[#e8b44d] hover:text-white"
            >
              {profil.email} <span aria-hidden="true">↗</span>
            </a>
            <a
              href={`tel:${profil.telepon}`}
              className="text-sm text-white/75 hover:text-white"
            >
              +62 896-8449-4300
            </a>
            <p className="text-sm text-white/75">{profil.lokasi}</p>
          </div>
        </div>
        <p className="text-sm text-white/60">Terbuka untuk kesempatan magang dan kolaborasi.</p>
      </div>
    </section>
  )
}

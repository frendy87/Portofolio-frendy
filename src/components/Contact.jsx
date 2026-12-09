export default function Contact({ profil }) {
  return (
    <section
      id="contact"
      className="mt-16 overflow-hidden rounded-3xl bg-cu px-6 py-10 text-[#10110b] sm:mt-20 sm:px-10 sm:py-14"
    >
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#454c20]">
        Let’s connect
      </p>
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 className="max-w-lg font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Have a project in mind? Let’s build something meaningful.
          </h2>
          <div className="mt-6 flex flex-col items-start gap-2">
            <a
              href={`mailto:${profil.email}`}
              className="inline-flex items-center gap-2 border-b border-[#454c20] pb-1 text-lg font-semibold hover:text-[#454c20]"
            >
              {profil.email} <span aria-hidden="true">↗</span>
            </a>
            <a
              href={`tel:${profil.telepon}`}
              className="text-sm text-[#30351c] hover:text-[#10110b]"
            >
              +62 896-8449-4300
            </a>
            <p className="text-sm text-[#30351c]">{profil.lokasi}</p>
          </div>
        </div>
        <p className="text-sm font-medium text-[#30351c]">
          Open to internship opportunities and collaboration.
        </p>
      </div>
    </section>
  )
}

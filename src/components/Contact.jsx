export default function Contact({ profil }) {
  return (
    <section
      id="contact"
      className="mt-4 grid gap-8 border border-line bg-[radial-gradient(ellipse_at_90%_10%,rgba(237,38,54,0.16),transparent_35%),#100c0d] px-6 py-10 sm:px-10 sm:py-12 md:grid-cols-[1fr_0.8fr] md:items-center"
    >
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cu">
          Let’s work together
        </p>
        <h2 className="max-w-xl font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          Ready to contribute to your next engineering team.
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-6 text-mute">
          Open to internship opportunities in electronics, robotics, embedded
          systems, and automation.
        </p>
      </div>
      <div className="grid gap-3 border-t border-line pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
        <a
          href={profil.cv}
          download
          className="flex items-center justify-between gap-3 border border-cu bg-cu px-4 py-3 text-sm font-bold text-white transition hover:bg-[#ff4050]"
        >
          Download Curriculum Vitae
          <span aria-hidden="true">↓</span>
        </a>
        <a
          href={`mailto:${profil.email}`}
          className="flex items-center gap-3 text-sm font-semibold transition hover:text-cu"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-line text-cu">
            @
          </span>
          {profil.email}
        </a>
        <a
          href={`tel:${profil.telepon}`}
          className="flex items-center gap-3 text-sm font-semibold transition hover:text-cu"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-line text-cu">
            +
          </span>
          +62 896-8449-4300
        </a>
        <p className="flex items-center gap-3 text-sm text-mute">
          <span className="flex h-9 w-9 items-center justify-center border border-line text-cu">
            ↗
          </span>
          {profil.lokasi}
        </p>
      </div>
    </section>
  )
}

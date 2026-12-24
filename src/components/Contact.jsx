export default function Contact({ profil }) {
  return (
    <section id="contact" className="contact-wall">
      <div className="wrap pb-14 pt-[clamp(4.5rem,9vw,8rem)]">
        <h2 className="title title-lg max-w-[56rem]">
          Ready to contribute to your next engineering team.
        </h2>
        <p className="mt-6 max-w-[34rem] text-lg">
          Open to internship opportunities in electronics, robotics, embedded
          systems, and automation.
        </p>
        <a
          href={`mailto:${profil.email}`}
          className="subtitle mt-12 inline-block break-all text-[clamp(1.5rem,5vw,3.5rem)] underline decoration-[0.08em] underline-offset-[0.18em] hover:decoration-gold lg:mt-16"
        >
          {profil.email}
        </a>
        <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 text-lg lg:mt-24">
          <a
            href={profil.cv}
            download={`CV ${profil.nama}.pdf`}
            className="btn bg-bone text-base text-ink hover:bg-ink hover:text-bone"
          >
            Download CV
          </a>
          <a
            href={profil.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center font-semibold underline-offset-4 hover:underline"
          >
            LinkedIn
          </a>
          <a
            href={`tel:${profil.telepon.replace(/[^+\d]/g, '')}`}
            className="flex min-h-11 items-center font-semibold underline-offset-4 hover:underline"
          >
            {profil.telepon}
          </a>
          <p>{profil.lokasi}</p>
        </div>
      </div>
    </section>
  )
}

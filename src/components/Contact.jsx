import { Motor } from './art/Art.jsx'
import Icon, { Bintang } from './Icon.jsx'

export default function Contact({ profil }) {
  const baris = [
    ['surat', profil.email, `mailto:${profil.email}`],
    ['linkedin', 'm-rizha-afrendy', profil.linkedin],
    ['telepon', profil.telepon, `tel:${profil.telepon.replace(/[^+\d]/g, '')}`],
    ['lokasi', profil.lokasi],
  ]

  return (
    <section id="contact" className="band relative isolate overflow-hidden">
      <div className="wrap grid gap-x-14 gap-y-10 py-12 md:grid-cols-2 lg:grid-cols-[minmax(0,9fr)_minmax(0,9fr)_minmax(0,9fr)] lg:py-20">
        <div>
          <h2 className="judul text-[clamp(2.25rem,3.4vw,3.25rem)] leading-[1.05]">
            Let’s work together{' '}
            <Bintang size={22} className="inline-block text-terang" />
          </h2>
          <p className="mt-5 max-w-[24rem] text-ash">
            I’m open to internship opportunities in electronics, robotics,
            embedded systems, and automation.
          </p>
          <a
            href={profil.cv}
            download={`CV ${profil.nama}.pdf`}
            className="tautan caps mt-8 inline-flex items-center gap-3 font-semibold"
          >
            <span className="bulat">
              <Icon nama="unduh" />
            </span>
            Download CV
          </a>
        </div>
        <ul>
          {baris.map(([ikon, teks, href], index) => {
            const isi = (
              <>
                <span className="bulat">
                  <Icon nama={ikon} />
                </span>
                {teks}
              </>
            )
            return (
              <li key={ikon} className={index ? 'border-t border-garis' : ''}>
                {href ? (
                  <a
                    href={href}
                    className="tautan flex items-center gap-4 py-3"
                    {...(ikon === 'linkedin' ? { target: '_blank', rel: 'noreferrer', 'aria-label': 'LinkedIn profile' } : {})}
                  >
                    {isi}
                  </a>
                ) : (
                  <p className="flex items-center gap-4 py-3">{isi}</p>
                )}
              </li>
            )
          })}
        </ul>
      </div>
      <svg
        viewBox="40 46 424 424"
        aria-hidden="true"
        className="absolute -bottom-[38%] right-[-6rem] -z-10 hidden h-[135%] opacity-90 lg:block"
      >
        <Motor />
      </svg>
    </section>
  )
}

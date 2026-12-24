import Icon, { Bintang } from './Icon.jsx'
import Word from './Word.jsx'

export default function Hero({ profil, angka }) {
  const [depan, ...belakang] = profil.nama.split(' ')

  return (
    <section id="home" className="hero">
      <Word />
      <img
        src={profil.foto}
        srcSet={`${profil.foto} 972w, ${profil.fotoBesar} 1458w`}
        sizes="(min-width: 1024px) 41rem, 97vw"
        width="972"
        height="1320"
        alt={`Portrait of ${profil.nama}, arms crossed, wearing the Semarang State Polytechnic blazer`}
        className="hero-foto"
        fetchPriority="high"
      />
      <div className="wrap hero-isi">
        <div className="lg:w-[clamp(17rem,27vw,25rem)]">
          <p className="font-tangan text-[clamp(2.75rem,4vw,3.75rem)] leading-none" aria-hidden="true">
            Hello, I’m
          </p>
          <h1 className="tall hero-nama mt-1 whitespace-nowrap">
            {depan}
            <br />
            {belakang.join(' ')}
          </h1>
          <p className="subjudul mt-4 text-lg leading-tight lg:text-xl">
            {profil.judul}
          </p>
          <p className="mt-3 max-w-[36rem] text-ash lg:text-[0.9375rem]">
            {profil.deskripsi}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href={profil.cv}
              download={`CV ${profil.nama}.pdf`}
              className="tautan caps flex items-center gap-3 font-semibold"
            >
              <span className="bulat">
                <Icon nama="unduh" />
              </span>
              Download CV
            </a>
            <p className="caps flex items-center gap-2 text-ash">
              <span className="text-terang">
                <Icon nama="lokasi" />
              </span>
              Kendal, Indonesia
            </p>
          </div>
        </div>

        <div className="mt-10 lg:mt-0 lg:w-[clamp(12.5rem,17vw,15.5rem)]">
          <div className="flex items-center gap-4 lg:mb-[clamp(1.5rem,9svh,6rem)]">
            <span className="bulat">
              <Bintang />
            </span>
            <p className="text-[0.9375rem] leading-snug">{profil.sekarang}</p>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-x-4 lg:block">
            {angka.map(([nilai, label], index) => (
              <div
                key={label}
                className={`flex flex-col-reverse justify-end gap-2 lg:flex-row-reverse lg:items-center lg:justify-end lg:gap-5 lg:py-4 ${
                  index ? 'lg:border-t lg:border-abu' : ''
                }`}
              >
                <dt className="caps text-ash">{label}</dt>
                <dd className="tall text-[2.75rem] text-terang lg:w-[4.5rem] lg:flex-none">{nilai}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

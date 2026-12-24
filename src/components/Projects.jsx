import { useState } from 'react'
import DriftCar from './art/DriftCar.jsx'
import { Bldc, GasFire, Gps, HybridMonitoring, SpectraNavi } from './art/Art.jsx'

const ilustrasi = {
  'drift-car': DriftCar,
  'spectra-navi': SpectraNavi,
  'hybrid-monitoring': HybridMonitoring,
  'gas-fire': GasFire,
  bldc: Bldc,
  gps: Gps,
}

// Ilustrasi tampil dulu; begitu foto proyek tersedia di public/foto/proyek, foto menggantikannya.
function Media({ project, className }) {
  const [adaFoto, setAdaFoto] = useState(false)
  const Art = ilustrasi[project.ilustrasi]

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {Art && !adaFoto ? <Art /> : null}
      {project.img ? (
        <img
          src={project.img}
          alt={adaFoto ? project.t : ''}
          onLoad={() => setAdaFoto(true)}
          className={`absolute inset-0 h-full w-full object-cover ${
            adaFoto ? '' : 'pointer-events-none opacity-0'
          }`}
        />
      ) : null}
    </div>
  )
}

export default function Projects({ items }) {
  const [utama, ...lainnya] = items

  return (
    <section id="projects" className="band bg-ink">
      <div className="wrap">
        <h2 className="title title-lg">Projects</h2>

        <article className="mt-10 lg:mt-14">
          <Media
            project={utama}
            className="aspect-[4/5] bg-concrete sm:aspect-[15/8]"
          />
          <div className="mt-6 grid gap-x-16 gap-y-3 lg:grid-cols-2">
            <h3 className="subtitle text-[clamp(1.75rem,3.4vw,2.75rem)]">
              {utama.t}
            </h3>
            <div>
              <p className="max-w-[38rem] lg:text-lg lg:leading-relaxed">
                {utama.d}
              </p>
              <p className="mt-3 text-[0.9375rem] text-ash">{utama.m}</p>
            </div>
          </div>
        </article>

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-6 lg:gap-y-20">
          {lainnya.map((project, index) => (
            <article
              key={project.t}
              className={`${index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${
                index === lainnya.length - 1 ? 'sm:max-lg:col-span-2' : ''
              }`}
            >
              <Media project={project} className="aspect-[8/5]" />
              <h3
                className={`subtitle mt-5 ${
                  index < 2 ? 'text-[1.75rem]' : 'text-[1.375rem]'
                }`}
              >
                {project.t}
              </h3>
              <p className="mt-2 max-w-[36rem]">{project.d}</p>
              <p className="mt-2 text-[0.9375rem] text-ash">{project.m}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

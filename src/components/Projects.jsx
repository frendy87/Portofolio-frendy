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
function Media({ project }) {
  const [adaFoto, setAdaFoto] = useState(false)
  const Art = ilustrasi[project.ilustrasi]

  return (
    <div className="bingkai">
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
  return (
    <section id="projects" className="band">
      <div className="wrap py-12 lg:py-16">
        <div className="flex items-center gap-6">
          <h2 className="judul">Selected projects</h2>
          <span className="h-px flex-1 bg-abu" />
        </div>
        <div className="mt-8 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((project, index) => (
            <article key={project.t}>
              <Media project={project} />
              <div className="mt-5 grid grid-cols-[3rem_minmax(0,1fr)] gap-x-3">
                <p className="tall text-[2.75rem] text-terang" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <div>
                  <h3 className="font-semibold uppercase leading-snug">{project.t}</h3>
                  <p className="caps mt-1 text-ash">{project.m}</p>
                  <p className="mt-3 text-[0.9375rem] text-bone/85">{project.d}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

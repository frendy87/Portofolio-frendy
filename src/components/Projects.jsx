import { useRef } from 'react'
import Reveal from './Reveal.jsx'

export default function Projects({ items }) {
  const track = useRef(null)
  const geser = (arah) => {
    const container = track.current
    if (container) {
      container.scrollBy({
        left: container.clientWidth * 0.82 * arah,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id="proyek" className="border-t border-line pt-16 sm:pt-20">
      <Reveal>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cu">
              Dari meja kerja
            </p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              Proyek pilihan
            </h2>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Geser ke proyek sebelumnya"
              onClick={() => geser(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 text-xl transition hover:border-cu hover:bg-cu hover:text-white"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Geser ke proyek berikutnya"
              onClick={() => geser(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 text-xl transition hover:border-cu hover:bg-cu hover:text-white"
            >
              ›
            </button>
          </div>
        </div>
      </Reveal>
      <div
        ref={track}
        className="project-track -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
      >
        {items.map((project, index) => (
          <article
            key={project.t}
            className="w-[86%] shrink-0 snap-start border border-line bg-white/60 sm:w-[390px]"
          >
            {project.img ? (
              <img
                src={project.img}
                alt={`Ilustrasi ${project.t}`}
                className="aspect-[1.7] w-full object-cover"
                onError={(event) => {
                  event.currentTarget.hidden = true
                  event.currentTarget.nextElementSibling.hidden = false
                }}
              />
            ) : null}
            <div
              hidden={Boolean(project.img)}
              className="relative flex aspect-[1.7] items-center justify-center overflow-hidden bg-[#dfe8df]"
            >
                <div className="absolute -right-8 -top-14 h-48 w-48 rounded-full border-[24px] border-[#b8cdbb]" />
                <span className="relative font-display text-5xl font-extrabold text-ink/75">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="absolute bottom-4 left-5 right-5 text-xs font-bold tracking-[0.12em] text-ink/60">
                  FOTO PROYEK · {project.t}
                </span>
            </div>
            <div className="p-5 sm:p-6">
              <p className="mb-3 text-[10px] font-bold tracking-[0.18em] text-cu">
                {project.label}
              </p>
              <h3 className="font-display text-2xl font-bold leading-tight">
                {project.t}
              </h3>
              <p className="mb-3 mt-2 text-xs font-semibold text-mute">
                {project.m}
              </p>
              <p className="text-sm leading-6 text-mute">{project.d}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-1 text-xs text-mute">Geser untuk melihat proyek lainnya →</p>
    </section>
  )
}

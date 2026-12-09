import Reveal from './Reveal.jsx'

export default function Projects({ items }) {
  return (
    <section id="projects" className="border-t border-line py-12 sm:py-16">
      <Reveal>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cu">
              Selected engineering work
            </p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              Featured Projects
            </h2>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">
            {items.length} projects · Robotics · IoT · Embedded systems
          </p>
        </div>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((project, index) => (
          <Reveal key={project.t} delay={index * 0.05}>
            <article className="group h-full overflow-hidden border border-line bg-[#100c0d] transition-colors hover:border-cu/70">
              {project.img ? (
                <img
                  src={project.img}
                  alt={`Project image: ${project.t}`}
                  className="aspect-[1.7] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  onError={(event) => {
                    event.currentTarget.hidden = true
                    event.currentTarget.nextElementSibling.hidden = false
                  }}
                />
              ) : null}
              <div
                hidden={Boolean(project.img)}
                className="relative flex aspect-[1.7] items-center justify-center overflow-hidden bg-[#170b0d]"
              >
                <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full border-[26px] border-[#3b1016]" />
                <span className="relative font-display text-6xl font-extrabold text-cu/80">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="absolute bottom-4 left-5 right-5 truncate text-[10px] font-bold tracking-[0.14em] text-mute">
                  PROJECT VISUAL · {project.t}
                </span>
              </div>
              <div className="p-5">
                <p className="mb-2 text-[10px] font-bold tracking-[0.18em] text-cu">
                  {project.label}
                </p>
                <h3 className="font-display text-xl font-bold leading-tight sm:text-2xl">
                  {project.t}
                </h3>
                <p className="mb-3 mt-2 text-xs font-semibold leading-5 text-mute">
                  {project.m}
                </p>
                <p className="text-sm leading-6 text-mute">{project.d}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

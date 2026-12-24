export default function Skills({ items, pendidikan, profil }) {
  return (
    <section id="skills" className="on-light band bg-bone text-ink">
      <div className="wrap grid gap-x-16 gap-y-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <div>
          <h2 className="title title-lg">Skills</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:mt-14">
            {items.map((item) => (
              <li key={item.t} className="border-t-2 border-ink pt-4">
                <h3 className="subtitle text-xl">{item.t}</h3>
                <p className="mt-2 text-steel">{item.d}</p>
              </li>
            ))}
          </ul>
        </div>
        <div id="education" className="flex flex-col">
          <h2 className="title title-lg">Education</h2>
          {pendidikan.map((item) => (
            <div
              key={item.t}
              className="mt-10 flex flex-1 flex-col justify-between gap-12 bg-wall p-7 text-bone sm:p-9 lg:mt-14"
            >
              <div>
                <h3 className="subtitle text-[1.75rem]">{item.t}</h3>
                <p className="mt-3 font-semibold">{item.org}</p>
                <p>{item.w}</p>
              </div>
              <p>
                <span className="title block text-[clamp(4.5rem,9vw,7rem)] leading-[0.85]">
                  {profil.gpa}
                </span>
                <span className="mt-4 block font-semibold">
                  Current GPA, out of {profil.gpaMaks}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

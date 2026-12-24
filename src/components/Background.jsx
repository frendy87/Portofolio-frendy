import { Bintang } from './Icon.jsx'
import Timeline from './Timeline.jsx'

export default function Background({
  profil,
  pendidikan,
  keahlian,
  bahasa,
  pengalaman,
}) {
  return (
    <section className="band">
      <div className="wrap grid lg:grid-cols-[minmax(0,10fr)_minmax(0,12fr)_minmax(0,6fr)]">
        <div id="skills" className="py-12 lg:border-r lg:border-garis lg:py-16 lg:pr-10">
          <h2 className="judul">Education & skills</h2>

          <h3 className="subjudul mt-8 text-[0.9375rem]">Education</h3>
          {pendidikan.map((item) => (
            <div key={item.t} className="mt-3">
              <p className="font-medium leading-snug">{item.org}</p>
              <p className="mt-1 text-[0.9375rem] text-ash">
                {item.t}, GPA {profil.gpa}/{profil.gpaMaks}
              </p>
              <p className="mt-1 text-[0.9375rem] text-terang">{item.w}</p>
            </div>
          ))}

          <h3 className="subjudul mt-8 border-t border-abu pt-8 text-[0.9375rem]">Skills</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {keahlian.map((item) => (
              <li key={item} className="caps rounded-md border border-abu px-3 py-1.5">
                {item}
              </li>
            ))}
          </ul>

          <h3 className="subjudul mt-8 text-[0.9375rem]">Languages</h3>
          <dl className="mt-3 grid gap-1 text-[0.9375rem]">
            {bahasa.map(([nama, tingkat]) => (
              <div key={nama} className="flex justify-between gap-4">
                <dt>{nama}</dt>
                <dd className="text-ash">{tingkat}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          id="experience"
          className="border-t border-garis py-12 lg:border-t-0 lg:px-10 lg:py-16"
        >
          <h2 className="judul">Work experience</h2>
          <Timeline items={pengalaman} />
        </div>

        <aside className="panel max-lg:-mx-(--gutter) max-lg:px-(--gutter) flex flex-col justify-between gap-14 py-12 lg:px-10 lg:py-16">
          <p className="text-[clamp(1.5rem,2vw,1.875rem)] leading-snug">
            Ready to contribute to your next engineering team.
          </p>
          <p className="font-tangan text-[5.5rem] leading-none">Rizha</p>
          <div>
            <p className="caps max-w-[17rem]">
              Open to internships in electronics, robotics, embedded systems,
              and automation
            </p>
            <Bintang size={18} className="mt-5" />
          </div>
        </aside>
      </div>
    </section>
  )
}

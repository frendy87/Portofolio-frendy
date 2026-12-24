import Timeline from './Timeline.jsx'

export default function Awards({ items, organisasi, sertifikat }) {
  return (
    <section className="band">
      <div className="wrap grid lg:grid-cols-2">
        <div id="leadership" className="py-12 lg:border-r lg:border-garis lg:py-16 lg:pr-12">
          <h2 className="judul">Leadership</h2>
          <p className="mt-2 text-[0.9375rem] text-ash">
            Polines Robotic Evolution (POLIREVO), Semarang State Polytechnic
          </p>
          <Timeline items={organisasi} />
          <h2 className="judul mt-12 border-t border-abu pt-10">Certifications</h2>
          <ul className="mt-5 grid gap-2.5 text-[0.9375rem]">
            {sertifikat.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div
          id="awards"
          className="border-t border-garis py-12 lg:border-t-0 lg:py-16 lg:pl-12"
        >
          <h2 className="judul">Awards</h2>
          <ul className="mt-8">
            {items.map((item, index) => (
              <li
                key={item.t + item.w}
                className={`grid gap-x-8 gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto] ${
                  index ? 'mt-6 border-t border-abu pt-6' : ''
                }`}
              >
                <h3 className="font-semibold leading-snug">{item.t}</h3>
                <p className="text-[0.9375rem] text-terang">{item.w}</p>
                <p className="text-[0.9375rem] text-ash sm:col-span-2">{item.org}</p>
                <p className="mt-1 max-w-[38rem] text-[0.9375rem] text-bone/85 sm:col-span-2">
                  {item.d}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

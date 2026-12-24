export default function Awards({ items }) {
  const [utama, ...lainnya] = items

  return (
    <section id="awards" className="band bg-navy">
      <div className="wrap">
        <h2 className="title title-lg">Awards</h2>
        <div className="mt-10 grid gap-x-16 gap-y-12 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <article className="flex flex-col justify-between bg-gold p-7 text-ink sm:p-10">
            <p className="title text-[clamp(4.5rem,11vw,8.5rem)] leading-[0.85]">
              {utama.tahun}
            </p>
            <div className="mt-10">
              <h3 className="subtitle text-[clamp(1.625rem,3vw,2.5rem)]">
                {utama.t}
              </h3>
              <p className="mt-3 font-semibold">
                {utama.org}, {utama.w}
              </p>
              <p className="mt-4 max-w-[34rem] lg:text-lg">{utama.d}</p>
            </div>
          </article>
          <ol>
            {lainnya.map((item, index) => (
              <li
                key={item.t + item.w}
                className={`grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[6.5rem_minmax(0,1fr)] ${
                  index ? 'border-t border-bone/30' : 'lg:pt-0'
                }`}
              >
                <p className="title text-4xl text-gold">{item.tahun}</p>
                <div>
                  <h3 className="subtitle text-[1.375rem]">{item.t}</h3>
                  <p className="mt-1.5 text-[0.9375rem] font-semibold text-bone/80">
                    {item.org}, {item.w}
                  </p>
                  <p className="mt-2 text-bone/90">{item.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

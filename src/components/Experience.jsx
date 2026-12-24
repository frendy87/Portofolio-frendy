const warna = ['bg-bone text-ink', 'bg-wall text-bone', 'bg-ink text-bone']

export default function Experience({ items, organisasi }) {
  return (
    <section id="experience" className="on-light band bg-concrete text-ink">
      <div className="wrap">
        <h2 className="title title-lg">Experience</h2>
        <ol className="mt-10 lg:mt-14">
          {items.map((item) => (
            <li
              key={item.org}
              className="grid gap-x-10 gap-y-3 border-t-2 border-ink py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-10"
            >
              <div>
                <h3 className="subtitle text-2xl lg:text-[2rem]">{item.org}</h3>
                <p className="mt-2 font-semibold">{item.t}</p>
                <p className="text-steel">{item.w}</p>
              </div>
              <p className="max-w-[38rem] lg:text-lg lg:leading-relaxed">
                {item.d}
              </p>
            </li>
          ))}
        </ol>

        <div id="leadership" className="mt-14 lg:mt-20">
          <h2 className="title title-lg">Leadership</h2>
          <p className="mt-4 max-w-[40rem] text-lg">
            Three seasons in the KRAI division of Polines Robotic Evolution
            (POLIREVO), Semarang State Polytechnic.
          </p>
          {/* Lebar kolom mengikuti lama tiap masa jabatan (bulan). */}
          <ol
            className="mt-10 grid lg:grid-cols-[var(--kolom)]"
            style={{
              '--kolom': organisasi
                .map((item) => `minmax(0,${item.bulan}fr)`)
                .join(' '),
            }}
          >
            {organisasi.map((item, index) => (
              <li
                key={item.w}
                className={`flex flex-col p-6 sm:p-8 ${warna[index % warna.length]}`}
              >
                <p className="text-[0.9375rem] font-semibold">{item.w}</p>
                <h3 className="subtitle mt-2 text-2xl lg:min-h-[3.5em]">
                  {item.t}
                </h3>
                <p className="mt-4">{item.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

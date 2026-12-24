import Icon from './Icon.jsx'

export default function Timeline({ items }) {
  return (
    <ol className="waktu mt-8">
      {items.map((item) => (
        <li
          key={item.w}
          className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 pb-9 last:pb-0 sm:grid-cols-[3rem_2.75rem_minmax(0,1fr)]"
        >
          <p className="tall hidden pt-2 text-[1.75rem] text-terang sm:block" aria-hidden="true">
            {item.w.match(/\d{4}/)[0]}
          </p>
          <span className="bulat">
            <Icon nama={item.ikon} />
          </span>
          <div className="pt-0.5">
            <h3 className="subjudul leading-snug">{item.t}</h3>
            {item.org ? <p className="font-medium">{item.org}</p> : null}
            <p className="text-sm text-ash">{item.w}</p>
            <p className="mt-2 max-w-[38rem] text-[0.9375rem] text-bone/85">{item.d}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

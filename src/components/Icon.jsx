const gambar = {
  surat: <path d="M3 6h18v12H3zM3 6.5l9 7 9-7" />,
  linkedin: <path d="M5 10v9M5 5.5v.1M10 19v-9M10 14c0-5 8-5.5 8 0v5" />,
  telepon: <path d="M6 3.5l3 .5 1.5 4-2 1.7a12 12 0 0 0 5.8 5.8l1.7-2 4 1.5.5 3c0 1.5-1 2.5-2.5 2.5C10.5 20.5 3.5 13.5 3.5 6 3.5 4.5 4.5 3.5 6 3.5z" />,
  lokasi: <path d="M12 21c-4.5-5-7-8.2-7-11.5a7 7 0 0 1 14 0C19 12.8 16.5 16 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
  unduh: <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />,
  lengan: <path d="M4 20h9M6 20l1-4h3l1 4M8.5 16L6 9.5l8-4.5M6 9.5a1.5 1.5 0 1 0 0-.1M14 5l4 2.5M18 7.5v3M16 13v-2.5h4V13" />,
  lampu: <path d="M7 21V6c0-3 6-3.5 8-1M5 21h4M12 6.5l6-2 1.5 3.5-6.5 1zM15 12v2M18.5 11l1 2" />,
  periksa: <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L20.5 20.5M8 10.5l2 2 3.5-4" />,
  kunci: <path d="M20 7.5a5 5 0 0 1-6.5 4.8L7 19l-2.5-2.5L11 10a5 5 0 0 1 6-6.3L14 6.5l.5 2.5 2.5.5z" />,
  bendera: <path d="M6 21V4M6 4.5c4-2 7 2 12 0v9c-5 2-8-2-12 0" />,
  riset: <path d="M9.5 3.5h5M10.5 3.5v6L5 18.5c-.6 1.2 0 2 1.2 2h11.6c1.2 0 1.8-.8 1.2-2l-5.5-9v-6M7.5 15h9" />,
}

export default function Icon({ nama }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {gambar[nama]}
    </svg>
  )
}

export function Bintang({ size = 14, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 0c.9 7.6 3.4 11.1 12 12-8.6.9-11.1 4.4-12 12-.9-7.6-3.4-11.1-12-12 8.6-.9 11.1-4.4 12-12z" />
    </svg>
  )
}

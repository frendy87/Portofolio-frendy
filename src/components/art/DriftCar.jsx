import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion, useSpring } from 'framer-motion'

// Geometri kemudi Ackermann, dalam satuan gambar.
const CX = 600 // garis tengah mobil
const DEPAN = 196 // poros depan
const BELAKANG = 486 // poros belakang
const L = BELAKANG - DEPAN // jarak sumbu roda
const T = 94 // garis tengah ke titik belok roda
const MAKS = 33 // sudut kemudi terbesar (derajat)
const rad = Math.PI / 180

const sudutRoda = (R, ox) => Math.atan(L / (R - ox)) / rad

// Jejak ban: busur lingkaran yang berpusat di titik putar.
function jejak(R, ox, y, panjang) {
  const dy = BELAKANG - y
  const r = Math.hypot(R - ox, dy)
  const arah = Math.sign(R - ox)
  const awal = Math.atan2(dy, Math.abs(R - ox))
  const titik = []
  for (let i = 0; i <= 24; i++) {
    const a = awal - (panjang * i) / 24 / r
    titik.push(
      `${(CX + R - arah * r * Math.cos(a)).toFixed(1)},${(BELAKANG - r * Math.sin(a)).toFixed(1)}`,
    )
  }
  return titik.join(' ')
}

function Ban({ x, y, sudut = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${sudut})`}>
      <rect x="-17" y="-40" width="34" height="80" rx="7" fill="#17141a" />
      <rect x="-17" y="-40" width="9" height="80" rx="5" fill="#3b3841" />
      {[-28, -14, 0, 14, 28].map((g) => (
        <path key={g} d={`M-7 ${g + 4}L2 ${g - 3}L13 ${g + 4}`} fill="none" stroke="#45424c" strokeWidth="2.5" />
      ))}
    </g>
  )
}

function Peredam({ x1, y1, x2, y2 }) {
  const panjang = Math.hypot(x2 - x1, y2 - y1)
  const sudut = Math.atan2(y2 - y1, x2 - x1) / rad
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${sudut})`}>
      <rect x="-4" y="-4" width={panjang + 8} height="8" rx="4" fill="#8c9099" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={6 + i * ((panjang - 14) / 6)} y="-9" width="4.5" height="18" rx="2" fill={i % 2 ? '#e33a45' : '#c41825'} />
      ))}
    </g>
  )
}

export default function DriftCar() {
  const wadah = useRef(null)
  const diam = useReducedMotion()
  const terlihat = useInView(wadah, { once: true, amount: 0.5 })
  const [tujuan, setTujuan] = useState(0)
  const [kemudi, setKemudi] = useState(0)
  const pegas = useSpring(0, { stiffness: 90, damping: 17 })

  useEffect(() => pegas.on('change', setKemudi), [pegas])
  useEffect(() => {
    if (terlihat) setTujuan(31)
  }, [terlihat])
  useEffect(() => {
    if (diam) pegas.jump(tujuan)
    else pegas.set(tujuan)
  }, [tujuan, diam, pegas])

  const delta = Math.abs(kemudi) < 0.05 ? 0.05 : kemudi
  const R = L / Math.tan(delta * rad)
  const kiri = sudutRoda(R, -T)
  const kanan = sudutRoda(R, T)
  const tampak = Math.min(1, Math.max(0, (Math.abs(kemudi) - 14) / 9))
  const pusat = CX + R
  const lengan = (ox, s) => {
    const a = s * rad
    const px = ox > 0 ? -10 : 10
    return [CX + ox + px * Math.cos(a) - 44 * Math.sin(a), DEPAN + px * Math.sin(a) + 44 * Math.cos(a)]
  }
  const [ax, ay] = lengan(-T, kiri)
  const [bx, by] = lengan(T, kanan)

  return (
    <div ref={wadah} className="on-light absolute inset-0 flex flex-col text-ink">
      <svg
        className="art min-h-0 flex-1"
        viewBox="0 0 1200 640"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Top view of the drift car chassis. Lines from all four wheels meet at a single turn centre, showing Ackermann steering."
      >
        <defs>
          <linearGradient id="dc-metal" x2="0" y2="1">
            <stop stopColor="#f3f5f7" />
            <stop offset=".45" stopColor="#a7acb5" />
            <stop offset="1" stopColor="#62666f" />
          </linearGradient>
          <linearGradient id="dc-dek" x2="1">
            <stop stopColor="#35313a" />
            <stop offset="1" stopColor="#1b181e" />
          </linearGradient>
        </defs>

        {/* sambungan lantai beton */}
        <path d="M0 92H1200M0 566H1200M212 0V640M988 0V640" stroke="#c3c8ce" strokeWidth="3" />

        {/* jejak ban */}
        <g fill="none" stroke="#17141a" strokeWidth="27">
          <polyline points={jejak(R, -T, DEPAN, 560)} opacity=".1" />
          <polyline points={jejak(R, T, DEPAN, 560)} opacity=".1" />
          <polyline points={jejak(R, -T, BELAKANG, 430)} opacity=".3" />
          <polyline points={jejak(R, T, BELAKANG, 430)} opacity=".3" />
        </g>

        {/* garis Ackermann */}
        <g opacity={tampak}>
          <g stroke="#c41825" strokeWidth="3.5" fill="none">
            <path d={`M${CX - T} ${DEPAN}L${pusat} ${BELAKANG}`} />
            <path d={`M${CX + T} ${DEPAN}L${pusat} ${BELAKANG}`} />
            <path d={`M${CX} ${BELAKANG}H${pusat}`} />
          </g>
          <circle cx={pusat} cy={BELAKANG} r="11" fill="#c41825" />
          <text x={Math.min(1125, Math.max(75, pusat))} y={BELAKANG + 42} textAnchor="middle" fontSize="21" fontWeight="700" fill="#120d0f" className="max-sm:hidden">
            Turn centre
          </text>
        </g>

        {/* bayangan */}
        <g transform="translate(16 20)" fill="#17141a" opacity=".2">
          <path d="M520 106H680V140H640V250L672 280V430L648 470V566H552V470L528 430V280L560 250V140H520Z" />
          <rect x={CX - T - 17} y={DEPAN - 40} width="34" height="80" rx="7" transform={`rotate(${kiri} ${CX - T} ${DEPAN})`} />
          <rect x={CX + T - 17} y={DEPAN - 40} width="34" height="80" rx="7" transform={`rotate(${kanan} ${CX + T} ${DEPAN})`} />
          <rect x={CX - T - 17} y={BELAKANG - 40} width="34" height="80" rx="7" />
          <rect x={CX + T - 17} y={BELAKANG - 40} width="34" height="80" rx="7" />
        </g>

        {/* lengan suspensi */}
        <g fill="#4a464f">
          <path d="M566 164L512 188V204L566 232ZM634 164L688 188V204L634 232Z" />
          <path d="M562 456L512 478V494L562 520ZM638 456L688 478V494L638 520Z" />
        </g>
        <path d={`M${CX - T} ${BELAKANG}H${CX + T}`} stroke="url(#dc-metal)" strokeWidth="9" />

        {/* sasis */}
        <path d="M524 108Q600 84 676 108V130Q600 120 524 130Z" fill="#2a262e" />
        <path d="M566 118H634L638 248L668 282V428L644 468V560Q600 574 556 560V468L532 428V282L562 248Z" fill="url(#dc-dek)" />
        <path d="M566 118L562 248L532 282V428L556 468V560" fill="none" stroke="#6a6571" strokeWidth="3" />
        <path d="M600 262V452" stroke="#4a464f" strokeWidth="8" />

        {/* baterai */}
        <rect x="541" y="288" width="50" height="138" rx="5" fill="#c41825" />
        <path d="M541 293a5 5 0 0 1 5-5h10v138h-10a5 5 0 0 1-5-5Z" fill="#e2505a" />
        <path d="M541 316H591M541 398H591" stroke="#8d0f1a" strokeWidth="6" />
        <path d="M578 288C580 270 606 268 616 288" fill="none" stroke="#f2c94c" strokeWidth="5" />

        {/* ESC, penerima */}
        <rect x="609" y="286" width="48" height="56" rx="4" fill="#14234a" />
        {[616, 625, 634, 643].map((x) => (
          <rect key={x} x={x} y="293" width="5" height="42" fill="#4562a8" />
        ))}
        <rect x="611" y="354" width="38" height="28" rx="3" fill="#f6f3f1" />
        <path d="M649 362C668 356 662 330 676 312" fill="none" stroke="#f6f3f1" strokeWidth="3" />

        {/* motor BLDC dan gardan */}
        <g fill="none" strokeWidth="5">
          <path d="M622 342C616 386 628 392 622 416" stroke="#f2c94c" />
          <path d="M633 342C630 384 640 390 634 416" stroke="#5c7fd0" />
          <path d="M645 342C654 378 650 394 646 416" stroke="#e2505a" />
        </g>
        <rect x="598" y="414" width="64" height="46" rx="6" fill="url(#dc-metal)" />
        <rect x="612" y="414" width="13" height="46" fill="#c41825" />
        <rect x="587" y="430" width="12" height="13" fill="#8c9099" />
        <rect x="570" y="466" width="60" height="42" rx="5" fill="#55515b" />
        <rect x="570" y="466" width="60" height="10" rx="5" fill="#7d7985" />
        <circle cx="585" cy="446" r="21" fill="#e9ebee" />
        <circle cx="585" cy="446" r="21" fill="none" stroke="#8c9099" strokeWidth="4" strokeDasharray="4 3.3" />
        <circle cx="585" cy="446" r="6" fill="#55515b" />

        {/* servo dan batang kemudi */}
        <rect x="574" y="246" width="54" height="30" rx="3" fill="#14234a" />
        <rect x="574" y="246" width="54" height="8" rx="3" fill="#4562a8" />
        <path d={`M600 260L${(ax + bx) / 2} ${(ay + by) / 2}`} stroke="#f6f3f1" strokeWidth="8" strokeLinecap="round" />
        <path d={`M${CX - T} ${DEPAN}L${ax} ${ay}L${bx} ${by}L${CX + T} ${DEPAN}`} fill="none" stroke="url(#dc-metal)" strokeWidth="7" strokeLinejoin="round" />
        <g fill="#f2c94c">
          <circle cx={ax} cy={ay} r="6" />
          <circle cx={bx} cy={by} r="6" />
        </g>

        <Peredam x1={574} y1={146} x2={524} y2={176} />
        <Peredam x1={626} y1={146} x2={676} y2={176} />
        <Peredam x1={570} y1={540} x2={522} y2={510} />
        <Peredam x1={630} y1={540} x2={678} y2={510} />

        <Ban x={CX - T} y={DEPAN} sudut={kiri} />
        <Ban x={CX + T} y={DEPAN} sudut={kanan} />
        <Ban x={CX - T} y={BELAKANG} />
        <Ban x={CX + T} y={BELAKANG} />

        {/* sudut masing-masing roda */}
        <g fontSize="30" fontWeight="800" fill="#120d0f">
          <text x={CX - T - 46} y={DEPAN - 34} textAnchor="end">
            {Math.abs(kiri).toFixed(0)}°
          </text>
          <text x={CX + T + 46} y={DEPAN - 34}>
            {Math.abs(kanan).toFixed(0)}°
          </text>
        </g>
      </svg>

      <label className="shrink-0 px-5 pb-3 pt-4 sm:absolute sm:bottom-6 sm:left-8 sm:w-60 sm:p-0">
        <span className="block font-semibold">Steer the front wheels</span>
        <input
          id="steer"
          className="steer"
          type="range"
          min={-MAKS}
          max={MAKS}
          value={tujuan}
          aria-valuetext={`${Math.abs(tujuan)} degrees ${tujuan < 0 ? 'left' : 'right'}`}
          onChange={(event) => setTujuan(Number(event.target.value))}
        />
      </label>
    </div>
  )
}

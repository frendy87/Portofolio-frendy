// Ilustrasi proyek. Semua kanvas 800 x 500, cahaya datang dari kiri atas.

const lingkar = (n, f) => Array.from({ length: n }, (_, i) => f((i * 360) / n, i))

function Art({ label, bg, children }) {
  return (
    <svg className="art" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect width="800" height="500" fill={bg} />
      {children}
    </svg>
  )
}

// Pola sinyal berulang tiap 200 satuan supaya gerakannya menyambung.
const ulang = (pola) => `M-10 0H0${pola.repeat(6)}`
const sinyal = [
  ['EEG', 52, '#e5303a', 'l12 -14 10 26 12 -34 11 40 10 -26 12 18 11 -30 12 36 10 -24 12 14 11 -22 12 30 10 -20 12 22 11 -28 12 24 10 -12 10 0', '11s'],
  ['EOG', 122, '#e6e1df', 'h60c6 0 6 -34 14 -34h34c8 0 8 34 14 34h24c6 0 6 22 12 22h18c6 0 6 -22 12 -22h12', '14s'],
  ['IMU', 184, '#8f8588', 'c25 -36 25 -36 50 0s25 36 50 0c25 -20 25 -20 50 0s25 20 50 0', '8s'],
]

export function SpectraNavi() {
  return (
    <Art bg="#0d0a0b" label="A goalball and a blackout eyeshade fitted with sensors, with EEG, EOG and IMU signals running behind them.">
      <defs>
        <radialGradient id="sn-bola" cx=".34" cy=".28" r=".8">
          <stop stopColor="#9a9092" />
          <stop offset=".5" stopColor="#3a3336" />
          <stop offset="1" stopColor="#120e0f" />
        </radialGradient>
        <linearGradient id="sn-kaca" x2=".4" y2="1">
          <stop stopColor="#4a4346" />
          <stop offset="1" stopColor="#131011" />
        </linearGradient>
      </defs>
      {sinyal.map(([nama, y, warna, pola, waktu]) => (
        <g key={nama} transform={`translate(0 ${y})`}>
          <path className="drift" style={{ '--t': waktu }} d={ulang(pola)} fill="none" stroke={warna} strokeWidth="4" strokeLinejoin="round" />
          <rect x="0" y="-40" width="104" height="82" fill="#0d0a0b" />
          <text x="34" y="8" fontSize="24" fontWeight="700" fill={warna}>{nama}</text>
        </g>
      ))}

      {/* lantai lapangan */}
      <path d="M0 420H800V500H0Z" fill="#1a0a0c" />
      <path d="M0 420H800V423H0Z" fill="#c4161f" />

      {/* penutup mata dengan elektroda */}
      <g transform="translate(6 44)">
      <path d="M96 262C40 250 10 262 -20 280V336C20 318 60 322 104 334Z" fill="#c4161f" />
      <path d="M96 262C40 250 10 262 -20 280V292C20 272 60 266 98 276Z" fill="#e2505a" />
      <path d="M420 262C470 252 486 262 500 272V322C480 318 456 324 412 334Z" fill="#8d0f1a" />
      <path d="M94 268C98 226 138 214 258 214S418 226 422 268C426 322 408 366 346 368C300 370 292 322 258 322S216 370 170 368C108 366 90 322 94 268Z" fill="#07060a" transform="translate(8 12)" opacity=".5" />
      <path d="M94 268C98 226 138 214 258 214S418 226 422 268C426 322 408 366 346 368C300 370 292 322 258 322S216 370 170 368C108 366 90 322 94 268Z" fill="url(#sn-kaca)" />
      <path d="M112 262C120 236 154 230 258 230S396 236 404 262" fill="none" stroke="#8f8789" strokeWidth="5" strokeLinecap="round" />
      <path d="M130 300L176 246M150 316L206 246" stroke="#5d5557" strokeWidth="9" strokeLinecap="round" />
      {[[140, 208], [258, 196], [376, 208]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="30" className="ping" fill="none" stroke="#cfc8c7" strokeWidth="4" opacity="0" />
          <circle cx={x} cy={y} r="19" fill="#6a6265" />
          <circle cx={x - 2} cy={y - 2} r="17" fill="#cfc8c7" />
          <circle cx={x - 2} cy={y - 2} r="7" fill="#fff" />
        </g>
      ))}
      </g>

      {/* bola goalball */}
      <ellipse cx="640" cy="446" rx="150" ry="22" fill="#7d0d17" />
      <circle cx="610" cy="300" r="146" fill="url(#sn-bola)" />
      <g fill="none" stroke="#0b0809" strokeWidth="5">
        <path d="M470 262C540 318 680 322 750 262" />
        <path d="M566 162C528 250 536 370 588 444" />
      </g>
      <g fill="#040303">
        <ellipse cx="600" cy="238" rx="13" ry="12" />
        <ellipse cx="672" cy="226" rx="11" ry="11" />
        <ellipse cx="636" cy="368" rx="13" ry="12" />
        <ellipse cx="704" cy="346" rx="9" ry="11" />
        <ellipse cx="506" cy="336" rx="8" ry="12" />
      </g>
    </Art>
  )
}

export function HybridMonitoring() {
  return (
    <Art bg="#0f0809" label="A solar-powered monitoring buoy on a fish pond, with an anemometer above the water and a sensor probe below it.">
      <defs>
        <linearGradient id="hm-langit" x2="0" y2="1">
          <stop stopColor="#0f0809" />
          <stop offset="1" stopColor="#6b1018" />
        </linearGradient>
        <linearGradient id="hm-air" x2="0" y2="1">
          <stop stopColor="#241114" />
          <stop offset="1" stopColor="#070505" />
        </linearGradient>
        <linearGradient id="hm-panel" x2="1" y2="1">
          <stop stopColor="#4f484b" />
          <stop offset="1" stopColor="#0d0a0b" />
        </linearGradient>
      </defs>
      <rect width="800" height="270" fill="url(#hm-langit)" />
      <circle cx="176" cy="176" r="54" fill="#d6202b" />
      <path d="M0 214C90 150 150 196 230 184S380 120 470 178S650 158 800 196V270H0Z" fill="#330b10" />
      <path d="M0 246C120 210 220 236 330 226S620 200 800 236V280H0Z" fill="#190809" />
      <rect y="262" width="800" height="238" fill="url(#hm-air)" />
      <path d="M130 268h92M150 282h54M104 296h136" stroke="#d6202b" strokeWidth="5" strokeLinecap="round" opacity=".75" />

      {/* ikan */}
      {[[150, 392, 1.25, '#4a4245', '#2c2628'], [262, 446, 0.85, '#4a4245', '#2c2628'], [676, 372, -1, '#4a4245', '#2c2628'], [600, 456, -1.3, '#1c1719', '#141011']].map(([x, y, s, a, b]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}>
          <path d="M-44 0L-76 -22C-70 -6 -70 6 -76 22Z" fill={b} />
          <path d="M-52 0C-28 -32 26 -34 54 0C26 28 -28 28 -52 0Z" fill={a} />
          <path d="M-52 0C-28 28 26 28 54 0C26 12 -28 12 -52 0Z" fill={b} />
          <path d="M-6 -24C4 -42 22 -40 26 -22Z" fill={b} />
          <circle cx="34" cy="-5" r="4.5" fill="#120d0f" />
        </g>
      ))}

      <g className="bob">
        {/* kabel dan probe */}
        <path d="M430 300C430 350 424 366 430 392" fill="none" stroke="#8f8789" strokeWidth="6" />
        <rect x="412" y="388" width="36" height="66" rx="8" fill="#a39c9d" />
        <rect x="412" y="388" width="13" height="66" rx="6" fill="#d9d3d2" />
        <rect x="412" y="408" width="36" height="12" fill="#c4161f" />
        <path d="M420 454V466M430 454V472M440 454V466" stroke="#cfc8c7" strokeWidth="6" strokeLinecap="round" />
        {/* tiang, anemometer, panel, antena */}
        <path d="M430 236V74" stroke="#4a4446" strokeWidth="11" />
        <path d="M427 236V74" stroke="#a39c9d" strokeWidth="4" />
        <path d="M382 76H478" stroke="#4a4446" strokeWidth="6" />
        <path d="M382 60A17 17 0 0 0 382 94Z" fill="#c4161f" />
        <path d="M478 60A17 17 0 0 1 478 94Z" fill="#8d0f1a" />
        <circle cx="430" cy="76" r="10" fill="#e6e1df" />
        <path d="M444 118L566 152L540 214L432 184Z" fill="#120d0f" opacity=".25" transform="translate(6 10)" />
        <path d="M444 118L566 152L540 214L432 184Z" fill="url(#hm-panel)" stroke="#e6e1df" strokeWidth="5" strokeLinejoin="round" />
        <path d="M485 129L468 194M526 141L504 204M438 151L553 183" stroke="#7d7476" strokeWidth="3" />
        <path d="M352 236V150" stroke="#120d0f" strokeWidth="6" strokeLinecap="round" />
        <g fill="none" stroke="#e6e1df" strokeWidth="6" strokeLinecap="round">
          <path d="M334 138A22 22 0 0 0 334 168M318 126A40 40 0 0 0 318 180" />
        </g>
        {/* pelampung */}
        <rect x="336" y="206" width="120" height="44" rx="6" fill="#e6e1df" />
        <rect x="336" y="228" width="120" height="22" fill="#cfc8c7" />
        <circle cx="360" cy="222" r="6" fill="#c4161f" />
        <path d="M296 246H564C578 246 582 262 574 276L560 296C554 304 546 306 538 306H322C314 306 306 304 300 296L286 276C278 262 282 246 296 246Z" fill="#7d0f18" />
        <path d="M296 246H564C578 246 582 256 577 264H283C278 256 282 246 296 246Z" fill="#d6202b" />
      </g>

      {/* permukaan air di depan pelampung */}
      <path className="drift" style={{ '--t': '7s' }} d={`M-10 288${'q25 -14 50 0t50 0t50 0t50 0'.repeat(6)}V330H-10Z`} fill="#241114" opacity=".55" />
      <path className="drift" style={{ '--t': '7s' }} d={`M-10 288${'q25 -14 50 0t50 0t50 0t50 0'.repeat(6)}`} fill="none" stroke="#8f8588" strokeWidth="4" />
    </Art>
  )
}

function Pin({ x, y, n, jarak = 15, tegak = false }) {
  return Array.from({ length: n }, (_, i) => (
    <rect key={i} x={x + (tegak ? 0 : i * jarak)} y={y + (tegak ? i * jarak : 0)} width="8" height="8" fill="#cfc8c7" />
  ))
}

export function GasFire() {
  return (
    <Art bg="#0d0809" label="An ESP32 board wired to an MQ2 gas sensor and a PIR motion sensor, with flames behind them.">
      <defs>
        <radialGradient id="gf-kubah" cx=".36" cy=".3" r=".8">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#c3bbbb" />
        </radialGradient>
        <linearGradient id="gf-logam" x2="1" y2="1">
          <stop stopColor="#d9d3d2" />
          <stop offset="1" stopColor="#857d7f" />
        </linearGradient>
        <pattern id="gf-kasa" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="#8f8789" />
          <path d="M0 0H9M0 0V9" stroke="#ded8d6" strokeWidth="3.4" />
        </pattern>
      </defs>
      {/* api */}
      <path className="flicker" d="M-20 520C-30 380 60 340 40 210C120 260 130 320 150 350C190 290 170 170 262 70C270 190 360 240 350 350C390 330 400 290 398 250C470 330 480 420 470 520Z" fill="#3d0a0f" />
      <path className="flicker" style={{ '--wait': '-.6s' }} d="M400 520C400 420 470 380 470 290C520 320 540 360 548 388C590 340 580 240 640 150C660 260 730 300 736 380C764 350 768 320 768 296C830 360 840 440 830 520Z" fill="#3d0a0f" />
      <path className="flicker" style={{ '--wait': '-.9s' }} d="M40 520C40 430 110 410 120 330C170 370 176 400 190 420C230 370 220 300 262 220C280 310 330 340 330 430C360 420 366 390 366 370C410 420 410 470 404 520Z" fill="#7d1019" />
      <path className="flicker" style={{ '--wait': '-.3s' }} d="M480 520C480 450 530 430 536 380C566 400 574 424 580 440C616 400 610 340 642 290C660 360 700 380 704 440C726 430 730 412 730 396C764 440 760 490 754 520Z" fill="#7d1019" />
      <path className="flicker" style={{ '--wait': '-1.1s' }} d="M130 520C130 470 190 450 200 400C236 430 262 440 270 380C310 430 330 470 320 520ZM560 520C560 480 610 460 620 420C650 450 660 440 668 410C700 450 700 490 694 520Z" fill="#cf1f2a" />

      {/* kabel */}
      <g fill="none" strokeWidth="7" strokeLinecap="round">
        <path d="M214 330C214 400 300 420 330 350" stroke="#120d0f" />
        <path d="M194 330C194 436 320 440 348 350" stroke="#e6e1df" />
        <path d="M598 330C598 400 520 420 470 350" stroke="#120d0f" />
        <path d="M618 330C618 436 500 440 452 350" stroke="#e6e1df" />
      </g>

      {/* modul MQ2 */}
      <rect x="116" y="142" width="180" height="200" rx="8" fill="#120d0f" opacity=".45" />
      <rect x="104" y="128" width="180" height="200" rx="8" fill="#2a2527" />
      <path d="M104 136a8 8 0 0 1 8 -8H284V138H114V328H112a8 8 0 0 1 -8 -8Z" fill="#645b5e" />
      <circle cx="202" cy="218" r="78" fill="#151112" />
      <circle cx="194" cy="210" r="78" fill="url(#gf-logam)" />
      <circle cx="194" cy="210" r="60" fill="url(#gf-kasa)" />
      <circle cx="194" cy="210" r="60" fill="none" stroke="#625b5d" strokeWidth="5" />
      <Pin x={186} y={310} n={4} />
      <text x="128" y="318" fontSize="19" fontWeight="700" fill="#e6e1df">MQ2</text>

      {/* ESP32 */}
      <rect x="326" y="86" width="172" height="280" rx="8" fill="#120d0f" opacity=".45" />
      <rect x="314" y="72" width="172" height="280" rx="8" fill="#242022" />
      <path d="M314 80a8 8 0 0 1 8 -8H486V82H324V352H322a8 8 0 0 1 -8 -8Z" fill="#565052" />
      <path d="M344 122V94H362V114H380V94H398V114H416V94H434V114H452V94" fill="none" stroke="#cfc8c7" strokeWidth="6" />
      <rect x="340" y="128" width="120" height="112" rx="4" fill="url(#gf-logam)" />
      <text x="400" y="194" textAnchor="middle" fontSize="26" fontWeight="800" fill="#242022">ESP32</text>
      <rect x="352" y="264" width="34" height="34" fill="#0b090c" />
      <circle cx="430" cy="281" r="11" className="ping" fill="none" stroke="#ff3b46" strokeWidth="5" opacity="0" />
      <circle cx="430" cy="281" r="9" fill="#ff3b46" />
      <rect x="378" y="326" width="44" height="30" rx="3" fill="#a39c9d" />
      <Pin x={322} y={132} n={13} tegak />
      <Pin x={470} y={132} n={13} tegak />

      {/* modul PIR */}
      <rect x="528" y="142" width="180" height="200" rx="8" fill="#120d0f" opacity=".45" />
      <rect x="516" y="128" width="180" height="200" rx="8" fill="#231e20" />
      <path d="M516 136a8 8 0 0 1 8 -8H696V138H526V328H524a8 8 0 0 1 -8 -8Z" fill="#544c4f" />
      <circle cx="614" cy="218" r="76" fill="#120e0f" />
      <circle cx="606" cy="210" r="76" fill="url(#gf-kubah)" />
      <g fill="none" stroke="#a39c9d" strokeWidth="3">
        <circle cx="606" cy="210" r="30" />
        <circle cx="606" cy="210" r="54" />
        {lingkar(6, (a) => <path key={a} d="M606 180V156" transform={`rotate(${a} 606 210)`} />)}
        {lingkar(12, (a) => <path key={a} d="M606 156V134" transform={`rotate(${a + 15} 606 210)`} />)}
      </g>
      <Pin x={592} y={310} n={3} />
      <text x="636" y="318" fontSize="19" fontWeight="700" fill="#e6e1df">PIR</text>
    </Art>
  )
}

export function Motor() {
  return (
    <>
      <defs>
        <linearGradient id="bl-ring" x2="1" y2="1">
          <stop stopColor="#5a5254" />
          <stop offset="1" stopColor="#17141a" />
        </linearGradient>
        <linearGradient id="bl-poros" x2="1" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#857d7f" />
        </linearGradient>
      </defs>
      <circle cx="262" cy="270" r="196" fill="#050405" />
      <circle cx="244" cy="250" r="196" fill="url(#bl-ring)" />
      <circle cx="244" cy="250" r="172" fill="#2a2527" />
      <g className="spin">
        <circle cx="244" cy="250" r="168" fill="none" />
        {lingkar(14, (a, i) => (
          <path key={a} d="M215 86.5A166 166 0 0 1 273 86.5L270 105A148 148 0 0 0 218 105Z" fill={i % 2 ? '#c4161f' : '#cfc8c7'} transform={`rotate(${a} 244 250)`} />
        ))}
      </g>
      <circle cx="244" cy="250" r="140" fill="#17141a" />
      {lingkar(12, (a) => (
        <g key={a} transform={`rotate(${a} 244 250)`}>
          <path d="M216 116Q244 108 272 116V128H254V190H234V128H216Z" fill="#a39c9d" />
          <rect x="226" y="132" width="36" height="46" rx="6" fill="#7a161d" />
          <path d="M226 141H262M226 151H262M226 161H262M226 171H262" stroke="#d8474f" strokeWidth="4" />
        </g>
      ))}
      <circle cx="244" cy="250" r="66" fill="#a39c9d" />
      <circle cx="244" cy="250" r="50" fill="#4a4446" />
      <circle cx="244" cy="250" r="24" fill="url(#bl-poros)" />
    </>
  )
}

export function Bldc() {
  return (
    <Art bg="#0d0a0b" label="Front view of a BLDC motor showing its windings and magnets, wired to an LCD and a potentiometer knob.">
      <path d="M560 0H800V500H330Z" fill="#130f10" />
      {/* tiga fasa */}
      <g fill="none" strokeWidth="13" strokeLinecap="round">
        <path d="M380 370C450 420 470 330 560 354" stroke="#120d0f" />
        <path d="M372 396C450 456 480 360 560 382" stroke="#c4161f" />
        <path d="M356 420C446 492 490 392 560 410" stroke="#0d0a0b" />
      </g>
      <Motor />

      {/* LCD 16 x 2 */}
      <rect x="500" y="82" width="270" height="150" rx="8" fill="#050405" />
      <rect x="488" y="68" width="270" height="150" rx="8" fill="#231e20" />
      <rect x="506" y="92" width="234" height="102" rx="4" fill="#120d0f" />
      <rect x="516" y="102" width="214" height="82" fill="#a3121c" />
      <text x="530" y="137" fontSize="28" fontWeight="700" fill="#e6e1df" textLength="186">BLDC 1000 KV</text>
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={530 + i * 15.6} y="150" width="11" height="21" fill="#e6e1df" opacity={i < 8 ? 1 : 0.22} />
      ))}

      {/* potensiometer */}
      <rect x="560" y="330" width="198" height="110" rx="8" fill="#17141a" />
      <circle cx="668" cy="372" r="78" fill="#0b090c" opacity=".5" />
      <circle cx="660" cy="362" r="78" fill="#c4161f" />
      <circle cx="660" cy="362" r="78" fill="none" stroke="#8d0f1a" strokeWidth="9" strokeDasharray="7 7.6" />
      <circle cx="660" cy="362" r="56" fill="#df3542" />
      <path d="M660 362V312" stroke="#e6e1df" strokeWidth="10" strokeLinecap="round" transform="rotate(50 660 362)" />
    </Art>
  )
}

const satelit = [
  [120, 96, -24],
  [404, 62, 6],
  [690, 116, 28],
]
const POS = [420, 318]

export function Gps() {
  return (
    <Art bg="#0b0809" label="Three GPS satellites whose range circles cross at a tracker made from a NEO-7M receiver and an ESP8266 board.">
      <defs>
        <linearGradient id="gp-bumi" x2="0" y2="1">
          <stop stopColor="#5a141c" />
          <stop offset="1" stopColor="#0a0607" />
        </linearGradient>
        <linearGradient id="gp-keramik" x2="1" y2="1">
          <stop stopColor="#ded8d6" />
          <stop offset="1" stopColor="#857c7e" />
        </linearGradient>
      </defs>
      {[[60, 210], [210, 40], [300, 160], [520, 130], [560, 34], [770, 40], [600, 220], [250, 250], [40, 40]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill="#7d7476" />
      ))}
      <circle cx="400" cy="1120" r="800" fill="url(#gp-bumi)" />
      <path d="M-10 440C60 380 150 372 210 392S250 440 320 452S300 510 240 510H-10ZM560 372C610 352 720 380 810 430V510H640C650 460 580 440 560 372Z" fill="#3a1015" />
      {satelit.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={Math.hypot(POS[0] - x, POS[1] - y)} fill="none" stroke="#cfc8c7" strokeWidth="3.5" opacity=".8" />
      ))}
      {satelit.map(([x, y]) => (
        <path key={x} d={`M${x} ${y}L${POS[0]} ${POS[1]}`} stroke="#cfc8c7" strokeWidth="3.5" strokeDasharray="3 12" strokeLinecap="round" />
      ))}
      {satelit.map(([x, y, a]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
          <path d="M-84 -17H-30V17H-84ZM30 -17H84V17H30Z" fill="#2a2527" stroke="#9a9092" strokeWidth="3" />
          <path d="M-66 -17V17M-48 -17V17M48 -17V17M66 -17V17" stroke="#9a9092" strokeWidth="2.5" />
          <path d="M-30 0H30" stroke="#a39c9d" strokeWidth="7" />
          <rect x="-20" y="-25" width="40" height="46" rx="4" fill="#cfc8c7" />
          <rect x="-20" y="-25" width="14" height="46" rx="4" fill="#fff" />
          <path d="M-15 21H15L8 36H-8Z" fill="#c4161f" />
        </g>
      ))}

      {/* pelacak */}
      <circle cx={POS[0]} cy={POS[1]} r="150" className="ping" fill="none" stroke="#e6e1df" strokeWidth="5" opacity="0" />
      <path d="M334 260H592V436H334Z" fill="#000" opacity=".45" transform="translate(12 14)" />
      <rect x="334" y="238" width="172" height="184" rx="8" fill="#2a2527" />
      <path d="M334 246a8 8 0 0 1 8 -8H506V248H344V422H342a8 8 0 0 1 -8 -8Z" fill="#645b5e" />
      <rect x="366" y="264" width="116" height="116" rx="4" fill="#151112" />
      <rect x="360" y="258" width="116" height="116" rx="4" fill="url(#gp-keramik)" />
      <path d="M378 276H458V346L448 356H378Z" fill="#c3bbbb" />
      <circle cx={POS[0]} cy={POS[1]} r="9" fill="#c4161f" />
      <text x="420" y="404" textAnchor="middle" fontSize="20" fontWeight="700" fill="#e6e1df">NEO-7M</text>
      <rect x="506" y="266" width="98" height="156" rx="6" fill="#242022" />
      <path d="M520 300V280H534V294H548V280H562V294H576V280H590V300" fill="none" stroke="#cfc8c7" strokeWidth="5" />
      <rect x="520" y="312" width="70" height="62" rx="3" fill="#cfc8c7" />
      <text x="555" y="402" textAnchor="middle" fontSize="17" fontWeight="700" fill="#e6e1df">ESP8266</text>
    </Art>
  )
}

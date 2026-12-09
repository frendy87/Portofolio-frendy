export const profil = {
  nama: 'Muhammad Rizha Afrendy',
  inisial: 'MRA',
  foto: '/foto/frendy.jpeg',
  judul: 'Merancang robot, membangun sistem, dan membuat teknologi bekerja.',
  deskripsi:
    'Mahasiswa D4 Teknologi Rekayasa Elektronika di Politeknik Negeri Semarang dengan pengalaman di robotika, embedded systems, otomasi, dan desain mekanik 3D. Adaptif, bertanggung jawab, dan senang berkolaborasi menyelesaikan tantangan teknis.',
  email: 'frendynesc@gmail.com',
  telepon: '089684494300',
  lokasi: 'Kendal, Jawa Tengah',
  kampus: 'Politeknik Negeri Semarang',
  jurusan: 'D4 Teknologi Rekayasa Elektronika',
}

export const keahlian = [
  {
    nomor: '01',
    t: 'Mikrokontroler & embedded',
    d: 'Arduino, ESP8266, dan ESP32 untuk integrasi sensor, kendali motor, serta logika PID/PD.',
    tag: 'ARDUINO · ESP32',
  },
  {
    nomor: '02',
    t: 'Desain PCB & prototipe',
    d: 'Perancangan PCB satu dan dua layer menggunakan EasyEDA dan Proteus untuk prototipe robotika.',
    tag: 'EASYEDA · PROTEUS',
  },
  {
    nomor: '03',
    t: 'Desain mekanik 3D',
    d: 'Pemodelan komponen, mekanisme, basis robot, dan gripper dengan SolidWorks serta Mecagent.',
    tag: 'SOLIDWORKS · 3D',
  },
  {
    nomor: '04',
    t: 'IoT & pengembangan web',
    d: 'Integrasi perangkat dengan Firebase dan MQTT, serta pengembangan lokal menggunakan Node.js dan Laragon.',
    tag: 'IOT · MQTT',
  },
  {
    nomor: '05',
    t: 'Otomasi & PLC',
    d: 'Pemahaman pemrograman PLC untuk sistem otomasi industri dan manufaktur.',
    tag: 'AUTOMATION',
  },
  {
    nomor: '06',
    t: 'Bahasa',
    d: 'Bahasa Indonesia (native) dan bahasa Inggris (standard working proficiency).',
    tag: 'INDONESIAN · ENGLISH',
  },
]

export const proyek = [
  {
    t: '1/10 Scale RC Drift Car Engineering',
    m: 'SolidWorks · Mecagent · mekanisme Ackermann',
    d: 'Merancang modifikasi mobil RC 2WD skala 1:10 berbasis sasis Tamiya TT-02 yang dapat dicetak 3D. Mencakup mekanisme kemudi Ackermann, peredam getaran, dan rakitan penggerak BLDC dengan toleransi 0,2–0,3 mm.',
    img: '/foto/proyek/rc-drift-car.jpg',
    label: 'PROJECT 01',
  },
  {
    t: 'Spectra-Navi',
    m: 'GPS · IMU · EEG · EOG · robotika',
    d: 'Lead developer perangkat latihan goalball yang mengintegrasikan GPS, IMU, EEG, dan EOG untuk pemantauan performa.',
    img: '/foto/proyek/spectra-navi.jpg',
    label: 'PROJECT 02',
  },
  {
    t: 'Hybrid Monitoring System',
    m: 'IoT · pemantauan perairan & atmosfer',
    d: 'Merancang arsitektur sistem IoT untuk menggabungkan pemantauan data perairan dan atmosfer bagi budidaya perikanan presisi.',
    img: '/foto/proyek/hybrid-monitoring.jpg',
    label: 'PROJECT 03',
  },
  {
    t: 'IoT Gas & Fire Detection',
    m: 'ESP32 · MQ2 · PIR · MQTT',
    d: 'Mengembangkan sistem keselamatan real-time dengan sensor MQ2 dan PIR, terintegrasi ke web stack lokal menggunakan Laragon, Node.js, dan MQTT.',
    img: '/foto/proyek/gas-fire-detection.jpg',
    label: 'PROJECT 04',
  },
  {
    t: 'BLDC Motor Controller',
    m: 'Arduino · motor BLDC 1000 kV · LCD',
    d: 'Membuat pengendali motor BLDC 1000 kV berbasis Arduino dengan masukan potensiometer dan indikator status LCD.',
    img: '/foto/proyek/bldc-motor-controller.jpg',
    label: 'PROJECT 05',
  },
  {
    t: 'GPS Tracker',
    m: 'ESP8266 · NEO-7M · GPS',
    d: 'Merancang sistem pelacakan lokasi menggunakan modul ESP8266 dan GPS NEO-7M.',
    img: '/foto/proyek/gps-tracker.jpg',
    label: 'PROJECT 06',
  },
]

export const organisasi = [
  {
    t: 'Kepala Divisi KRAI · UKM Polines Robotics Evolution',
    w: 'Juli 2024 – Juli 2025 · Politeknik Negeri Semarang',
    d: 'Memimpin 16 anggota divisi mekanik dan elektrik dalam merancang robot kompetisi nasional. Mengatur jadwal riset mingguan, menjaga target pengembangan, dan membantu menyelesaikan kendala melalui diskusi bersama.',
  },
  {
    t: 'Anggota Mekanik & Elektrik KRAI · UKM Polines Robotics Evolution',
    w: 'Desember 2023 – Juli 2024 · Politeknik Negeri Semarang',
    d: 'Mengerjakan basis robot KRAI, sistem konveyor dan pelontar bola, serta menghubungkan jalur pneumatik dan elektrikal.',
  },
]

export const prestasi = [
  {
    t: 'National Grantee & Finalist PIMNAS KEMENDIKTISAINTEK · PKM-KI',
    w: 'Nasional · November 2026',
    d: 'Merancang sistem perangkat keras elektronik dan model mekanik 3D untuk prototipe proyek yang terpilih menerima pendanaan nasional dan mengikuti PIMNAS.',
  },
  {
    t: 'Juara 1 kategori Robot Transporter · Elektro Expo',
    w: 'Politeknik Negeri Semarang · November 2025',
    d: 'Berkontribusi pada desain basis robot dan gripper untuk kompetisi.',
  },
  {
    t: 'Top 6 Finalist · Hydrogen Motorcycle Design, PLN ICE',
    w: 'PLN Puslitbang · September 2024',
    d: 'Merancang sistem elektrikal dan keselamatan elektrikal motor hidrogen sebagai bagian dari proposal tim.',
  },
  {
    t: 'Finalis ABU Robot Contest Indonesia Division',
    w: 'BPTI · Juli 2025',
    d: 'Menyelesaikan persiapan dan finalisasi robot KRAI untuk kompetisi.',
  },
  {
    t: 'Finalis ABU Robot Contest Indonesia Division',
    w: 'BPTI · Juli 2024',
    d: 'Menyelesaikan persiapan dan finalisasi robot KRAI untuk kompetisi.',
  },
]

export const pendidikan = [
  {
    t: 'Politeknik Negeri Semarang',
    w: 'Sarjana Terapan Teknologi Rekayasa Elektronika · September 2023 – sekarang',
    d: 'IPK saat ini: 3,38/4,00.',
  },
]

export const pengalaman = [
  {
    t: 'Mechanical Engineering · Crevotech',
    w: 'November 2024 – sekarang',
    d: 'Merancang trainer robot ARM 4-axis terintegrasi dengan sistem konveyor dan sensor deteksi objek; mengembangkan sistem pendulum linear dengan encoder presisi tinggi untuk umpan balik; serta membuat model 3D perangkat ultrasonic cleaning.',
  },
  {
    t: 'Staf Quality Control Intern · Dinas Perhubungan Kabupaten Kendal',
    w: 'November 2022 – Desember 2022',
    d: 'Merawat dan memperbaiki sistem penerangan jalan umum serta mengelola inventaris dan pemeriksaan kualitas lebih dari 50 komponen lampu per bulan.',
  },
  {
    t: 'Staf Quality Control Intern · Panasonic Manufacturing Indonesia',
    w: 'Agustus 2022 – Oktober 2022',
    d: 'Melakukan pemeriksaan kualitas produk pemasok dengan target 2.000 unit per hari dan memeriksa panel kontrol gedung departemen audio sesuai standar operasional.',
  },
]

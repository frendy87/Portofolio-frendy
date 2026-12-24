import {
  bahasa,
  keahlian,
  organisasi,
  pengalaman,
  pendidikan,
  prestasi,
  profil,
  proyek,
  sertifikat,
} from './data.js'
import Awards from './components/Awards.jsx'
import Background from './components/Background.jsx'
import Contact from './components/Contact.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'

export default function App() {
  return (
    <>
      <Navbar nama={profil.nama} />
      <main>
        <Hero
          profil={profil}
          angka={[
            [profil.gpa, `GPA out of ${profil.gpaMaks}`],
            [proyek.length, 'Engineering projects'],
            [prestasi.length, 'Awards and finals'],
          ]}
        />
        <Projects items={proyek} />
        <Background
          profil={profil}
          pendidikan={pendidikan}
          keahlian={keahlian}
          bahasa={bahasa}
          pengalaman={pengalaman}
        />
        <Awards
          items={prestasi}
          organisasi={organisasi}
          sertifikat={sertifikat}
        />
        <Contact profil={profil} />
      </main>
      <footer className="band py-6 text-sm text-ash">
        <p className="wrap">
          © {new Date().getFullYear()} {profil.nama}, {profil.jurusan} at{' '}
          {profil.kampus}
        </p>
      </footer>
    </>
  )
}

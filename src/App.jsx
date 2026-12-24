import {
  keahlian,
  organisasi,
  pengalaman,
  pendidikan,
  prestasi,
  profil,
  proyek,
} from './data.js'
import Awards from './components/Awards.jsx'
import Contact from './components/Contact.jsx'
import Experience from './components/Experience.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'

export default function App() {
  return (
    <>
      <Navbar nama={profil.nama} />
      <main>
        <Hero profil={profil} />
        <Projects items={proyek} />
        <Experience items={pengalaman} organisasi={organisasi} />
        <Awards items={prestasi} />
        <Skills items={keahlian} pendidikan={pendidikan} profil={profil} />
        <Contact profil={profil} />
      </main>
      <footer className="bg-ink py-7 text-sm text-ash">
        <p className="wrap">
          © {new Date().getFullYear()} {profil.nama}, {profil.jurusan} at{' '}
          {profil.kampus}
        </p>
      </footer>
    </>
  )
}

import {
  keahlian,
  organisasi,
  pengalaman,
  pendidikan,
  prestasi,
  profil,
  proyek,
} from './data.js'
import Contact from './components/Contact.jsx'
import Hero from './components/Hero.jsx'
import ListSection from './components/ListSection.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'

export default function App() {
  return (
    <>
      <Navbar nama={profil.nama} />
      <main className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20">
        <Hero profil={profil} />
        <Skills items={keahlian} />
        <Projects items={proyek} />
        <ListSection
          id="education"
          judul="Education"
          eyebrow="Academic background"
          items={pendidikan}
        />
        <ListSection
          id="experience"
          judul="Experience"
          eyebrow="In practice"
          items={pengalaman}
        />
        <ListSection
          id="leadership"
          judul="Leadership"
          eyebrow="Beyond the classroom"
          items={organisasi}
        />
        <ListSection
          id="awards"
          judul="Awards & recognition"
          eyebrow="Milestones"
          items={prestasi}
        />
        <Contact profil={profil} />
      </main>
      <footer className="border-t border-line px-5 py-6 text-center text-xs text-mute sm:px-8 sm:text-sm">
        © {new Date().getFullYear()} {profil.nama} · {profil.jurusan} at{' '}
        {profil.kampus}
      </footer>
    </>
  )
}

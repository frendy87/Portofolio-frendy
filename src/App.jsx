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
        <Hero
          profil={profil}
          projectCount={proyek.length}
          experienceCount={pengalaman.length}
        />
        <ListSection
          id="experience"
          judul="Experience"
          eyebrow="Professional background"
          items={pengalaman}
        />
        <Projects items={proyek} />
        <div className="grid gap-10 border-t border-line py-12 sm:py-16 md:grid-cols-2">
          <ListSection
            id="education"
            judul="Education"
            eyebrow="Academic background"
            items={pendidikan}
            compact
          />
          <Skills items={keahlian} compact />
        </div>
        <ListSection
          id="awards"
          judul="Awards & Achievements"
          eyebrow="Recognition"
          items={prestasi}
        />
        <ListSection
          id="leadership"
          judul="Leadership & Activities"
          eyebrow="Teamwork"
          items={organisasi}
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

import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Experience } from '@/components/sections/Experience'
import { Countries } from '@/components/sections/Countries'
import { Contact } from '@/components/sections/Contact'
import { Header } from '@/components/layout/Header'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Countries />
      <Contact />
    </main>
  )
}

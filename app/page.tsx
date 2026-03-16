import { AnnouncementBanner } from "@/components/AnnouncementBanner"
import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { Demo } from "@/components/Demo"
import { Personas } from "@/components/Personas"
import { HonestSection } from "@/components/HonestSection"
import { FAQ } from "@/components/FAQ"
import { SilkFooter } from "@/components/SilkFooter"

export default function Home() {
  return (
    <>
      <AnnouncementBanner />
      <Nav />
      <main>
        <Hero />
        <Features />
        <Demo />
        <Personas />
        <HonestSection />
        <FAQ />
      </main>
      <SilkFooter />
    </>
  )
}

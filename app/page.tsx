import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { FeaturesSection } from "@/components/sections/features-section"
import { ShowcaseSection } from "@/components/sections/showcase-section"
import { FormSection } from "@/components/sections/form-section"
import { TechStackSection } from "@/components/sections/tech-stack-section"
import { CtaSection } from "@/components/sections/cta-section"
import { Separator } from "@/components/ui/separator"

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <Separator />
        <FeaturesSection />
        <Separator />
        <ShowcaseSection />
        <Separator />
        <FormSection />
        <Separator />
        <TechStackSection />
        <Separator />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}

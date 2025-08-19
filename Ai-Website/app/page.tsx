import Hero from "@/components/Hero"
import Categories from "@/components/Categories"
import FeaturedProducts from "@/components/FeaturedProducts"
import Features from "@/components/Features"
import Newsletter from "@/components/Newsletter"
import Footer from "@/components/Footer"
import AIAgent from "@/components/AIAgent"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Features />
      <Newsletter />
      <Footer />
      <AIAgent />
    </main>
  )
}

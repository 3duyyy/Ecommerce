import Footer from "@/components/landing/Footer"
import Header from "@/components/landing/Header"

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

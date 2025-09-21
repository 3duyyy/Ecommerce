import Image from "next/image"
import { ReactNode } from "react"

const AchievementCard = ({ src, title, desc, additional }: { src: string; title: string; desc: string; additional: ReactNode }) => {
  return (
    <section className="hover:border-eco-green flex flex-col items-center justify-center rounded-3xl border border-transparent bg-white px-10 py-6 shadow-xl transition-all duration-300 hover:scale-105">
      <Image src={src} alt="" width={70} height={70} />
      <h2 className="text-eco-green mt-5 text-5xl font-extrabold">{title}</h2>
      <p className="text-md mt-3 text-gray-500/90">{desc}</p>
      <p className="text-eco-green mt-1 flex items-center gap-1 text-sm">{additional}</p>
    </section>
  )
}

export default AchievementCard

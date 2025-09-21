import Image from "next/image"

const HeroCard = ({ src, title, desc }: { src: string; title: string; desc: string }) => {
  return (
    <section className="glass-effect flex w-[14vw] flex-col items-center justify-center rounded-2xl p-6 duration-300 hover:scale-105">
      <Image src={src} alt="" width={40} height={30} />
      <h4 className="text-md mt-2 font-semibold">{title}</h4>
      <p className="text-xs text-white/60">{desc}</p>
    </section>
  )
}

export default HeroCard

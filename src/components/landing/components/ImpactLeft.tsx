import Image from "next/image"

const ImpactLeft = ({ src, title, desc }: { src: string; title: string; desc: string }) => {
  return (
    <section className="flex items-center gap-5">
      <div className="flex h-[3.5vw] w-[3.5vw] items-center justify-center rounded-full bg-[#67C090]">
        <Image src={src} alt="" width={25} height={25} />
      </div>
      <div>
        <h4 className="text-[20px] font-bold">{title}</h4>
        <p className="text-[16px] leading-8 text-gray-500">{desc}</p>
      </div>
    </section>
  )
}

export default ImpactLeft

import clsx from "clsx"
import Image from "next/image"
import { ReactNode } from "react"
import { twMerge } from "tailwind-merge"

type ImgVariant = "green" | "blue" | "beige"

const ServiceCard = ({
  src,
  variant,
  title,
  desc,
  buttonName,
  buttonColor
}: {
  src: string
  variant: ImgVariant
  title: string
  desc: string
  buttonName: ReactNode
  buttonColor: ImgVariant
}) => {
  const iconBgClassName = twMerge(
    clsx("w-fit rounded-2xl p-5", {
      "bg-[#D9E9CF]": variant === "green",
      "bg-[#A3CCDA]": variant === "blue",
      "bg-[#E8DFCA]": variant === "beige"
    })
  )

  const buttonClassName = twMerge(
    clsx("flex cursor-pointer items-center gap-2", {
      "text-[#006A67]": buttonColor === "green",
      "text-[#5682B1]": buttonColor === "blue",
      "text-[#C1856D]": buttonColor === "beige"
    })
  )

  return (
    <section className="rounded-3xl bg-white p-10 shadow-xl transition-all duration-300 hover:scale-105">
      <div className={iconBgClassName}>
        <Image src={src} alt="" width={35} height={35} />
      </div>
      <h3 className="mt-8 text-2xl font-bold">{title}</h3>
      <p className="mt-1 text-[19px] leading-8 text-gray-500">{desc}</p>
      <div className="mt-8 flex items-center justify-end">
        <button className={buttonClassName}>{buttonName}</button>
      </div>
    </section>
  )
}

export default ServiceCard

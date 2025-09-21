import { ArrowRight, Star } from "lucide-react"
import HeroCard from "./components/HeroCard"

const Hero = () => {
  return (
    <div className="gradient-bg container flex w-full items-center gap-20 text-white">
      <div data-aos="fade-up-right" className="w-[35vw]">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-5 py-2 text-[14px] backdrop-blur-md">
          <Star width={14} height={14} color="#f1c40f" fill="#f1c40f" />
          <span className="text-teal-200">Nền tảng #1 về ốp lưng tái chế</span>
        </div>
        <h1 className="mt-10 text-6xl leading-18 font-extrabold">Mua Bán Ốp Lưng Cũ - Bảo Vệ Môi Trường</h1>
        <p className="mt-10 text-xl text-white/80">
          Tham gia cộng đồng xanh của chúng tôi! Mua bán ốp lưng cũ chất lượng cao, giảm rác thải nhựa và bảo vệ hành tinh xanh cho thế
          hệ tương lai.
        </p>
        <div className="mt-16 mr-8 flex items-center justify-end">
          <button className="glass-effect flex cursor-pointer items-center gap-2 rounded-full px-8 py-4 font-semibold hover:opacity-85">
            Tham gia ngay <ArrowRight />
          </button>
        </div>
      </div>
      <div data-aos="fade-up-left">
        <div className="glass-effect animate-[float_2s_ease-in-out_infinite] rounded-3xl p-12 shadow-2xl">
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            <HeroCard src="/landing/iphone.png" title="Iphone Cases" desc="5,000+ sản phẩm" />
            <HeroCard src="/landing/android.png" title="Android Cases" desc="2,500+ sản phẩm" />
            <HeroCard src="/landing/recycle.png" title="Tái chế 100%" desc="Thân thiện với môi trường" />
            <HeroCard src="/landing/globe.png" title="Xanh-Sạch-Đẹp" desc="Bảo vệ hành tinh" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero

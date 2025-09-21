import { DESC_CSS, TITLE_CSS } from "@/utils/constant"
import { MoveRight, Sparkles } from "lucide-react"

const JoinCTA = () => {
  return (
    <div className="gradient-bg container text-white">
      <div data-aos="zoom-in-up" data-aos-delay="200" className="flex flex-col items-center justify-center">
        <p className="bg-eco-green/80 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[14px] backdrop-blur-md">
          <Sparkles width={14} height={14} color="#f1c40f" fill="#f1c40f" />
          <span className="font-semibold text-[#a5f3fc]/80">Tham Gia Ngay Hôm Nay</span>
        </p>
        <div className="mt-8 flex flex-col items-center justify-center">
          <h2 className="text-6xl font-extrabold">Sẵn Sàng Tham Gia</h2>
          <h2 className="mt-4 text-6xl font-extrabold text-[#a5f3fc]">Cộng Đồng Xanh?</h2>
        </div>
        <div className="mt-8">
          <p className={`text-center text-[24px] leading-10 text-white/90`}>
            Hãy bắt đầu hành trình bảo vệ môi trường cùng chúng tôi ngay hôm nay!
          </p>
          <p className="text-center text-[24px] leading-10 text-white/90">
            Mỗi hành động nhỏ đều tạo nên sự khác biệt lớn cho hành tinh 🌍
          </p>
        </div>
        <div className="mt-16 grid grid-cols-2 items-center gap-8">
          <button className="group flex cursor-pointer items-center justify-center gap-3 rounded-2xl bg-white px-12 py-6 text-xl font-bold text-teal-600 shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <span>Khám phá sản phẩm</span>
            <MoveRight className="duration-300 group-hover:translate-x-2" />
          </button>
          <button className="group glass-effect flex transform cursor-pointer items-center justify-center gap-3 rounded-2xl px-12 py-6 text-xl font-bold text-white shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <span>Trở thành Seller</span>
            <MoveRight className="duration-300 group-hover:translate-x-2" />
          </button>
        </div>
        <div className="mt-20 grid grid-cols-2 gap-20 md:grid-cols-4">
          <div className="text-center">
            <div className="mb-2 text-3xl">⚡</div>
            <div className="text-md text-teal-200">Giao hàng 24h</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl">🔒</div>
            <div className="text-md text-teal-200">Thanh toán an toàn</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl">🎯</div>
            <div className="text-md text-teal-200">Chất lượng đảm bảo</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl">🌏</div>
            <div className="text-md text-teal-200">100% thân thiện</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default JoinCTA

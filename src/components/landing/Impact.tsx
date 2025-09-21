import { DESC_CSS, TITLE_CSS } from "@/utils/constant"
import ImpactLeft from "./components/ImpactLeft"
import ImpactRight from "./components/ImpactRight"

const Impact = () => {
  return (
    <div id="impact" className="container bg-[#A8FBD3]/20">
      <div data-aos="zoom-in-up" data-aos-delay="200">
        <div className="flex flex-col items-center justify-center">
          <h2 className={TITLE_CSS}>Tác Động Tích Cực Đến Môi Trường</h2>
          <p className={DESC_CSS}>Mỗi giao dịch trên EcoCase đều góp phần tạo nên một hành tinh xanh hơn</p>
        </div>
        <div className="mt-20 flex gap-16">
          <div className="flex flex-col gap-10">
            <ImpactLeft
              src="/landing/recycle.png"
              title="Giảm Rác Thải Nhựa"
              desc="Mỗi ốp lưng tái sử dụng giúp giảm 50g rác thải nhựa ra môi trường"
            />
            <ImpactLeft
              src="/landing/globe.png"
              title="Tiết Kiệm Tài Nguyên"
              desc="Giảm nhu cầu sản xuất mới, tiết kiệm năng lượng và nguyên liệu"
            />
            <ImpactLeft src="/landing/earth.png" title="Bảo Vệ Hành Tinh" desc="Góp phần xây dựng nền kinh tế tuần hoàn bền vững" />
          </div>
          <div className="flex-1">
            <ImpactRight />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Impact

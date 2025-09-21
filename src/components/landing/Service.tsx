import { ArrowRight, MoveRight, Sparkles } from "lucide-react"
import ServiceCard from "./components/ServiceCard"
import { DESC_CSS, TITLE_CSS } from "@/utils/constant"

const Service = () => {
  return (
    <div id="service" className="container bg-[#CBDCEB]/20">
      <div data-aos="zoom-in-up" data-aos-delay="200" className="flex flex-col items-center justify-center">
        <p className="bg-eco-green/80 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[14px] backdrop-blur-md">
          <Sparkles width={14} height={14} color="#f1c40f" fill="#f1c40f" />
          <span className="font-semibold text-white">Tại Sao Chọn Chúng Tôi</span>
        </p>
        <h2 className={`mt-8 ${TITLE_CSS}`}>Tại Sao Chọn EcoCase?</h2>
        <p className={DESC_CSS}>
          Chúng tôi mang đến giải pháp toàn diện cho việc mua bán ốp lưng cũ, vừa tiết kiệm chi phí vừa bảo vệ môi trường một cách bền
          vững
        </p>
        <div className="mt-20 grid grid-cols-3 gap-12">
          <ServiceCard
            src="/landing/search.png"
            variant="green"
            title="Kiểm tra chất lượng"
            desc="Mỗi ốp lưng đều được kiểm tra kỹ lưỡng về chất lượng, độ bền và tính thẩm mỹ trước khi đưa lên sàn giao dịch."
            buttonName={
              <>
                <span>Tìm hiểu thêm</span>
                <MoveRight width={20} />
              </>
            }
            buttonColor="green"
          />
          <ServiceCard
            src="/landing/best-price.png"
            variant="blue"
            title="Giá cả hợp lý"
            desc="Tiết kiệm đến 70% so với mua mới, đồng thời tạo thu nhập từ việc bán những ốp lưng không còn sử dụng."
            buttonName={
              <>
                <span>Xem bảng giá</span>
                <MoveRight width={20} />
              </>
            }
            buttonColor="blue"
          />
          <ServiceCard
            src="/landing/delivery-truck.png"
            variant="beige"
            title="Giao hàng nhanh"
            desc="Giao hàng trong 24h tại nội thành, 3-5 ngày nếu ngoại tỉnh, đóng gói thân thiện môi trường với vật liệu tái chế 100%."
            buttonName={
              <>
                <span>Theo dõi đơn hàng</span>
                <MoveRight width={20} />
              </>
            }
            buttonColor="beige"
          />
        </div>
      </div>
    </div>
  )
}

export default Service

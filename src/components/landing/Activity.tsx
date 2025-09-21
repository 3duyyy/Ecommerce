import { DESC_CSS, TITLE_CSS } from "@/utils/constant"
import Procedure from "./components/Procedure"

const proceduresData = [
  {
    title: "Quy Trình Mua",
    steps: [
      {
        step: "1",
        title: "Tìm Kiếm Sản Phẩm",
        desc: "Duyệt qua hàng nghìn ốp lưng cũ chất lượng cao theo model điện thoại"
      },
      {
        step: "2",
        title: "Đặt Hàng & Thanh Toán",
        desc: "Chọn sản phẩm yêu thích và thanh toán an toàn qua nhiều phương thức"
      },
      {
        step: "3",
        title: "Nhận Hàng Tại Nhà",
        desc: "Giao hàng nhanh chóng với đóng gói thân thiện môi trường"
      }
    ]
  },
  {
    title: "Quy Trình Bán",
    steps: [
      {
        step: "1",
        title: "Đăng Sản Phẩm",
        desc: "Chụp ảnh và mô tả ốp lưng cũ của bạn một cách chi tiết"
      },
      {
        step: "2",
        title: "Kiểm Tra Chất Lượng",
        desc: "Đội ngũ chuyên gia sẽ đánh giá và xác nhận chất lượng sản phẩm"
      },
      {
        step: "3",
        title: "Nhận Tiền",
        desc: "Nhận thanh toán ngay khi sản phẩm được bán thành công"
      }
    ]
  }
]

const Activity = () => {
  return (
    <div id="activity" data-aos="zoom-in-up" data-aos-delay="200" className="container">
      <div className="flex flex-col items-center justify-center">
        <h2 className={TITLE_CSS}>Cách Thức Hoạt Động</h2>
        <p className={DESC_CSS}>Quy trình đơn giản, minh bạch và hiệu quả</p>
      </div>
      <div className="mt-16 flex gap-16">
        {proceduresData.map((proc, index) => (
          <Procedure key={index} title={proc.title} steps={proc.steps} />
        ))}
      </div>
    </div>
  )
}

export default Activity

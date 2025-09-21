import { ArrowUpRight, Sprout, Star, Target } from "lucide-react"
import AchievementCard from "./components/AchievementCard"
import { DESC_CSS, TITLE_CSS } from "@/utils/constant"

const Achievement = () => {
  return (
    <div className="container bg-[#CBDCEB]/20">
      <div data-aos="zoom-in-up">
        <div className="flex flex-col items-center justify-center">
          <h2 className={TITLE_CSS}>Thành Tựu Ấn Tượng</h2>
          <p className={DESC_CSS}>Những con số nói lên tác động tích cực của chúng ta</p>
        </div>
        <div className="mt-16 grid grid-cols-4 gap-8">
          <AchievementCard
            src="/landing/recycle.png"
            title="10,000+"
            desc="Ốp lưng đã tái chế"
            additional={
              <>
                <ArrowUpRight color="#E4004B" width={14} height={14} />
                <span>Tăng 25% tháng này</span>
              </>
            }
          />
          <AchievementCard
            src="/landing/satisfied.png"
            title="5,000+"
            desc="Khách hàng hài lòng"
            additional={
              <>
                <Star color="#f1c40f" fill="#f1c40f" width={14} height={14} />
                <span>4.9/5 đánh giá</span>
              </>
            }
          />
          <AchievementCard
            src="/landing/trash.png"
            title="2.5"
            desc="Tấn Rác Thải Giảm Thiểu"
            additional={
              <>
                <Target color="#E4004B" width={14} height={14} />
                <span>Mục tiêu 5 tấn/năm</span>
              </>
            }
          />
          <AchievementCard
            src="/landing/globe.png"
            title="100%"
            desc="Thân Thiện Môi Trường"
            additional={
              <>
                <Sprout color="#67C090" width={14} height={14} />
                <span>Cam kết xanh</span>
              </>
            }
          />
        </div>
      </div>
    </div>
  )
}

export default Achievement

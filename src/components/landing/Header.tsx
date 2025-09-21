import { Leaf, Sparkles } from "lucide-react"
import Logo from "./components/Logo"

const Header = () => {
  const NAV_CSS = "text-gray-700 hover:text-eco-green font-medium transition-all duration-300 text-[18px] relative group"
  const NAV_ANIMATION = "bg-eco-green absolute -bottom-1 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full"

  return (
    <header className="glass-effect sticky top-0 z-50 flex items-center justify-between px-40 py-6">
      <div data-aos="fade-right">
        <Logo />
      </div>
      <nav data-aos="fade-down" className="flex gap-10">
        <a href="#service" className={NAV_CSS}>
          Tính năng
          <span className={NAV_ANIMATION}></span>
        </a>
        <a href="#activity" className={NAV_CSS}>
          Cách hoạt động
          <span className={NAV_ANIMATION}></span>
        </a>
        <a href="#impact" className={NAV_CSS}>
          Tác động
          <span className={NAV_ANIMATION}></span>
        </a>
        <a href="#!" className={NAV_CSS}>
          Liên hệ
          <span className={NAV_ANIMATION}></span>
        </a>
      </nav>
      <div data-aos="fade-left">
        <button className="bg-eco-green flex cursor-pointer items-center gap-2 rounded-xl px-8 py-3 font-semibold text-white shadow transition hover:opacity-85">
          <span className="">Bắt Đầu Ngay</span>
          <Sparkles size={18} color="#f1c40f" fill="#f1c40f" />
        </button>
      </div>
    </header>
  )
}

export default Header

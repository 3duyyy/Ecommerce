import React from "react"
import Logo from "./components/Logo"
import { Mail, MapPin, Phone } from "lucide-react"

const Footer = () => {
  return (
    <footer id="contact" className="relative container overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900/20 to-cyan-900/20"></div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="my-6 leading-relaxed text-gray-300">
              Nền tảng mua bán ốp lưng cũ hàng đầu Việt Nam, cam kết bảo vệ môi trường và phát triển bền vững.
            </p>
          </div>
          <div>
            <h3 className="mb-6 text-xl font-bold text-teal-300">Sản Phẩm</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="group flex items-center text-gray-300 transition-colors hover:text-teal-400">
                  <span className="transition-transform group-hover:translate-x-1">Ốp iPhone</span>
                  <span className="ml-2 opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-center text-gray-300 transition-colors hover:text-teal-400">
                  <span className="transition-transform group-hover:translate-x-1">Ốp Samsung</span>
                  <span className="ml-2 opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-center text-gray-300 transition-colors hover:text-teal-400">
                  <span className="transition-transform group-hover:translate-x-1">Ốp Xiaomi</span>
                  <span className="ml-2 opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-center text-gray-300 transition-colors hover:text-teal-400">
                  <span className="transition-transform group-hover:translate-x-1">Ốp Oppo</span>
                  <span className="ml-2 opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-6 text-xl font-bold text-teal-300">Hỗ Trợ</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="group flex items-center text-gray-300 transition-colors hover:text-teal-400">
                  <span className="transition-transform group-hover:translate-x-1">Hướng Dẫn Mua</span>
                  <span className="ml-2 opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-center text-gray-300 transition-colors hover:text-teal-400">
                  <span className="transition-transform group-hover:translate-x-1">Hướng Dẫn Bán</span>
                  <span className="ml-2 opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-center text-gray-300 transition-colors hover:text-teal-400">
                  <span className="transition-transform group-hover:translate-x-1">Chính Sách</span>
                  <span className="ml-2 opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-center text-gray-300 transition-colors hover:text-teal-400">
                  <span className="transition-transform group-hover:translate-x-1">FAQ</span>
                  <span className="ml-2 opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-6 text-xl font-bold text-teal-300">Liên Hệ</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="text-teal-600" />
                <span>hello@ecocase.vn</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="text-teal-600" />
                <span>0974 925 573</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="text-teal-600" />
                <span>Bac Tu Liem, Ha Noi</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-gray-700/50 pt-8">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <p className="mb-4 text-gray-400 md:mb-0">
              &copy; 2024 EcoCase. Tất cả quyền được bảo lưu. Được tạo với 💚 cho môi trường xanh.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="transition-colors hover:text-teal-400">
                Điều Khoản
              </a>
              <a href="#" className="transition-colors hover:text-teal-400">
                Bảo Mật
              </a>
              <a href="#" className="transition-colors hover:text-teal-400">
                Cookie
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

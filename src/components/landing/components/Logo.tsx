import { Leaf } from "lucide-react"

const Logo = () => {
  return (
    <div>
      <a href="#" className="flex items-center gap-2">
        <span className="font-cursive text-eco-green text-3xl font-extrabold drop-shadow">EcoCase</span>
        <Leaf color="currentColor" className="text-eco-green mt-1" fill="currentColor" />
      </a>
    </div>
  )
}

export default Logo

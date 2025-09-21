const ImpactItem = ({ title, quantity, width }: { title: string; quantity: string; width: string }) => {
  return (
    <div className="mt-6">
      <div className="flex items-center justify-between">
        <p className="text-[18px] leading-8">{title}</p>
        <p className="text-[18px] leading-8 font-bold text-[#59AC77]">{quantity}</p>
      </div>
      <div className="mt-1.5 h-2 w-full rounded-full bg-[#EBEBEB]">
        <div className={`${width} h-full rounded-full bg-[#67C090]`}></div>
      </div>
    </div>
  )
}

const ImpactRight = () => {
  return (
    <div className="animate-[float_2s_ease-in-out_infinite] rounded-3xl bg-white p-10 shadow-2xl">
      <h3 className="text-center text-2xl font-bold">Thành Tựu Của Chúng Ta</h3>
      <ImpactItem title="CO₂ Giảm Thiểu" quantity="1.2 Tấn" width="w-2/3" />
      <ImpactItem title="Nước Tiết Kiệm" quantity="50,000 Lít" width="w-3/5" />
      <ImpactItem title="Cây Xanh Cứu" quantity="200 Cây" width="w-4/5" />
    </div>
  )
}

export default ImpactRight

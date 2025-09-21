const StepOnProcedure = ({ stepNumber, title, desc }: { stepNumber: string; title: string; desc: string }) => {
  return (
    <div className="flex items-center gap-5">
      <div className="flex h-[3vw] w-[3vw] items-center justify-center rounded-full bg-[#67C090]">
        <span className="font-bold text-white">{stepNumber}</span>
      </div>
      <div>
        <h4 className="text-[18px] font-bold">{title}</h4>
        <p className="text-[16px] leading-8 text-gray-500">{desc}</p>
      </div>
    </div>
  )
}

export default StepOnProcedure

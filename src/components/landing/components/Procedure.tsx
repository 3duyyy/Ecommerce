import StepOnProcedure from "./StepOnProcedure"

interface IStep {
  step: string
  title: string
  desc: string
}

interface ProcedureProps {
  title: string
  steps: IStep[]
}

const Procedure = ({ title, steps }: ProcedureProps) => {
  return (
    <div>
      <h3 className="text-center text-3xl font-bold text-[#67C090]">{title}</h3>
      <div className="mt-6 flex flex-col justify-center gap-6">
        {steps.map((step) => (
          <StepOnProcedure key={step.step} stepNumber={step.step} title={step.title} desc={step.desc} />
        ))}
      </div>
    </div>
  )
}

export default Procedure

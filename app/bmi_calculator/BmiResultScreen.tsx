import type { BmiResult } from "./models/bmi_calculator";
import { bmiColors } from "./constants/bmi_colors";
import { BottomButton } from "./widgets/BottomButton";

interface BmiResultScreenProps {
  result: BmiResult;
  onRecalculate: () => void;
}

export function BmiResultScreen({ result, onRecalculate }: BmiResultScreenProps) {
  return (
    <>
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 py-7 sm:px-8 sm:py-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-pink-300">
          Ден соолук индекси (BMI)
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Жыйынтык</h1>

        <section
          className="mt-6 flex flex-1 flex-col items-center justify-center rounded-3xl px-6 py-10 text-center sm:px-12 sm:py-14"
          style={{ backgroundColor: bmiColors.card }}
          aria-live="polite"
          aria-label="BMI эсептөөнүн жыйынтыгы"
        >
          <p className="text-xl font-semibold sm:text-2xl" style={{ color: result.statusColor }}>
            {result.status}
          </p>
          <p className="mt-4 text-7xl font-extrabold tracking-tight tabular-nums sm:text-8xl">
            {result.bmi.toFixed(1)}
          </p>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg">
            {result.advice}
          </p>
          <p className="mt-8 max-w-lg text-xs leading-relaxed text-slate-500">
            BMI — бой менен салмакка негизделген жалпы көрсөткүч. Ал жеке диагноз болуп эсептелбейт.
          </p>
        </section>
      </div>
      <BottomButton title="КАЙРА ЭСЕПТЕ" onClick={onRecalculate} />
    </>
  );
}

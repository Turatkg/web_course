import type { Gender } from "./models/bmi_calculator";
import { bmiColors } from "./constants/bmi_colors";
import { BottomButton } from "./widgets/BottomButton";
import { CounterCard } from "./widgets/CounterCard";
import { GenderCard } from "./widgets/GenderCard";
import { HeightCard } from "./widgets/HeightCard";

interface BmiInputScreenProps {
  gender: Gender;
  height: number;
  weight: number;
  age: number;
  onGenderChange: (gender: Gender) => void;
  onHeightChange: (height: number) => void;
  onWeightChange: (weight: number) => void;
  onAgeChange: (age: number) => void;
  onCalculate: () => void;
}

export function BmiInputScreen({
  gender,
  height,
  weight,
  age,
  onGenderChange,
  onHeightChange,
  onWeightChange,
  onAgeChange,
  onCalculate,
}: BmiInputScreenProps) {
  return (
    <>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-6 sm:px-8 sm:py-8">
        <div className="grid grid-cols-2 gap-4">
          <GenderCard gender="male" selected={gender === "male"} onSelect={onGenderChange} />
          <GenderCard gender="female" selected={gender === "female"} onSelect={onGenderChange} />
        </div>

        <div className="mt-4">
          <HeightCard height={height} onChange={onHeightChange} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <CounterCard label="САЛМАК" value={weight} unit="кг" min={10} max={300} onChange={onWeightChange} />
          <CounterCard label="ЖАШ" value={age} min={1} max={120} onChange={onAgeChange} />
        </div>


      </main>
      <BottomButton title="ЭСЕПТӨӨ" onClick={onCalculate} />
    </>
  );
}

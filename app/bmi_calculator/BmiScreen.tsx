"use client";

import { useState } from "react";
import { LessonHeader } from "../components/LessonHeader";
import { bmiColors } from "./constants/bmi_colors";
import { BmiCalculator, type Gender, type BmiResult } from "./models/bmi_calculator";
import { BmiInputScreen } from "./BmiInputScreen";
import { BmiResultScreen } from "./BmiResultScreen";

export function BmiScreen() {
  const [gender, setGender] = useState<Gender>("male");
  const [height, setHeight] = useState(180);
  const [weight, setWeight] = useState(60);
  const [age, setAge] = useState(28);
  const [result, setResult] = useState<BmiResult | null>(null);

  function calculateBmi() {
    setResult(new BmiCalculator(height, weight).calculate());
  }

  return (
    <div className="flex min-h-screen flex-col text-white" style={{ backgroundColor: bmiColors.background }}>
      <LessonHeader
        breadcrumbs={[{ label: "7-сабак: BMI Calculator" }]}
        badgeText="Тапшырма 8"
        badgeTone="purple"
      />



      {result ? (
        <BmiResultScreen result={result} onRecalculate={() => setResult(null)} />
      ) : (
        <BmiInputScreen
          gender={gender}
          height={height}
          weight={weight}
          age={age}
          onGenderChange={setGender}
          onHeightChange={setHeight}
          onWeightChange={setWeight}
          onAgeChange={setAge}
          onCalculate={calculateBmi}
        />
      )}
    </div>
  );
}

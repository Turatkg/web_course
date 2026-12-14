import { bmiColors } from "../constants/bmi_colors";

export type Gender = "male" | "female";

export interface BmiResult {
  bmi: number;
  status: string;
  advice: string;
  statusColor: string;
}

export class BmiCalculator {
  constructor(
    private readonly heightCm: number,
    private readonly weightKg: number,
  ) {
    if (heightCm <= 0 || weightKg <= 0) {
      throw new Error("Бой жана салмак нөлдөн чоң болушу керек.");
    }
  }

  calculate(): BmiResult {
    const heightMeters = this.heightCm / 100;
    const bmi = this.weightKg / heightMeters ** 2;

    if (bmi < 18.5) {
      return {
        bmi,
        status: "Салмагыңыз төмөн",
        advice:
          "Дене салмагыңыз нормадан төмөн. Тамактануу адаттарыңызды баалоо үчүн адис менен кеңешсеңиз болот.",
        statusColor: bmiColors.underweight,
      };
    }

    if (bmi < 25) {
      return {
        bmi,
        status: "Нормалдуу",
        advice: "BMI көрсөткүчүңүз кадимки диапазондо.",
        statusColor: bmiColors.normal,
      };
    }

    if (bmi < 30) {
      return {
        bmi,
        status: "Ашыкча салмак",
        advice:
          "BMI көрсөткүчүңүз жогору диапазондо. Ден соолугуңуз боюнча суроо болсо, медициналык адиске кайрылыңыз.",
        statusColor: bmiColors.overweight,
      };
    }

    return {
      bmi,
      status: "Семирүү диапазону",
      advice:
        "BMI көрсөткүчүңүз жогору диапазондо. Жекече кеңеш алуу үчүн медициналык адис менен сүйлөшүңүз.",
      statusColor: bmiColors.obese,
    };
  }
}

const childBMI: Record<string, Record<string, Record<string, number>>> = {
  "2": {
    min: {
      male: 14.7,
      female: 14.4,
    },
    max: {
      male: 18.2,
      female: 18,
    },
  },
  "3": {
    min: {
      male: 14.3,
      female: 14,
    },
    max: {
      male: 17.4,
      female: 17.2,
    },
  },
  "4": {
    min: {
      male: 14,
      female: 13.7,
    },
    max: {
      male: 16.9,
      female: 16.8,
    },
  },
  "5": {
    min: {
      male: 13.8,
      female: 13.5,
    },
    max: {
      male: 16.8,
      female: 16.8,
    },
  },
  "6": {
    min: {
      male: 13.7,
      female: 13.4,
    },
    max: {
      male: 17,
      female: 17.1,
    },
  },
  "7": {
    min: {
      male: 13.7,
      female: 13.4,
    },
    max: {
      male: 17.4,
      female: 17.6,
    },
  },
  "8": {
    min: {
      male: 13.8,
      female: 13.5,
    },
    max: {
      male: 17.9,
      female: 18.3,
    },
  },
  "9": {
    min: {
      male: 14,
      female: 13.7,
    },
    max: {
      male: 18.6,
      female: 19.1,
    },
  },
  "10": {
    min: {
      male: 14.2,
      female: 14,
    },
    max: {
      male: 19.4,
      female: 19.9,
    },
  },
  "11": {
    min: {
      male: 14.5,
      female: 14.4,
    },
    max: {
      male: 20.2,
      female: 20.8,
    },
  },
  "12": {
    min: {
      male: 15,
      female: 14.8,
    },
    max: {
      male: 21,
      female: 21.7,
    },
  },
  "13": {
    min: {
      male: 15.4,
      female: 15.3,
    },
    max: {
      male: 21.8,
      female: 22.5,
    },
  },
  "14": {
    min: {
      male: 16,
      female: 15.8,
    },
    max: {
      male: 22.6,
      female: 23.3,
    },
  },
  "15": {
    min: {
      male: 16.5,
      female: 16.3,
    },
    max: {
      male: 23.4,
      female: 24,
    },
  },
  "16": {
    min: {
      male: 17.1,
      female: 16.8,
    },
    max: {
      male: 24.2,
      female: 24.6,
    },
  },
  "17": {
    min: {
      male: 17.7,
      female: 17.2,
    },
    max: {
      male: 24.9,
      female: 25.2,
    },
  },
  "18": {
    min: {
      male: 18.2,
      female: 17.5,
    },
    max: {
      male: 25.6,
      female: 25.7,
    },
  },
  "19": {
    min: {
      male: 18.7,
      female: 17.8,
    },
    max: {
      male: 26.3,
      female: 26.1,
    },
  },
  "20": {
    min: {
      male: 19.1,
      female: 17.8,
    },
    max: {
      male: 27,
      female: 26.5,
    },
  },
};

const BMI_RANGE = [
  { min: 0, max: 18.5, label: "Underweight" },
  { min: 18.5, max: 24.9, label: "Normal" },
  { min: 25, max: 29.9, label: "Overweight" },
  { min: 30, max: 34.9, label: "Obese" },
  { min: 35, max: 39.9, label: "Severely Obese" },
  { min: 40, max: 100, label: "Morbidly Obese" },
];

let isMetricSystemFor = () => false;

export function calculate({
  weight,
  height,
  age,
  gender,
  isMetricSystem = () => true,
}: {
  weight: number;
  height: number;
  age: number;
  gender: string;
  isMetricSystem?: () => boolean;
}): Record<string, string | number> {
  isMetricSystemFor = isMetricSystem;
  const weightUnit: string = isMetricSystem() ? "kgs" : "lbs";
  const originWeight: number = isMetricSystem() ? weight : weight * 2.20462;

  height = height / 100;
  const bmiUnit: string = "kg/m<sup>2</sup>";
  const bmi: number = +(weight / (height * height)).toFixed(1);

  let indicatorPosition: number = (bmi - 12) * 4 > 100 ? 100 : (bmi - 12) * 4;
  indicatorPosition = Math.max(0, indicatorPosition);

  let range: string;
  let bmiRange: string;
  let category: string = "";
  let diff: Record<string, string | number> = {
    gain: "-",
    lose: "-",
    gainLabel: "Gain to reach a BMI of 18.5 kg/m<sup>2</sup>",
    loseLabel: "Lose to reach a BMI of 25 kg/m<sup>2</sup>",
  };

  const pi: string = (weight / (height * height * height)).toFixed(2);

  if (age < 21) {
    const minBmi: number = childBMI[age]?.min[gender] || 0;
    const maxBmi: number = childBMI[age]?.max[gender] || 0;

    range = `${getWeightFromBmi(minBmi, height).toFixed(
      1
    )} ${weightUnit} - ${getWeightFromBmi(maxBmi, height).toFixed(
      1
    )} ${weightUnit}`;
    bmiRange = `${minBmi} ${bmiUnit} - ${maxBmi} ${bmiUnit}`;

    // if (bmi < minBmi) {
    //   category = "Underweight";
    // } else if (bmi < maxBmi) {
    //   category = "Healthy weight";
    // } else if (bmi > maxBmi) {
    //   category = "At risk of overweight";
    // }

    for (let i = 0; i < BMI_RANGE.length; i++) {
      if (bmi >= BMI_RANGE[i].min && bmi <= BMI_RANGE[i].max) {
        category = BMI_RANGE[i].label;
        break;
      }
    }

    diff.gainLabel = `Gain to reach a BMI of ${minBmi} ${bmiUnit}`;
    diff.loseLabel = `Lose to reach a BMI of ${maxBmi} ${bmiUnit}`;

    if (bmi < minBmi) {
      diff.gain =
        (getWeightFromBmi(minBmi, height) - originWeight).toFixed(1) +
        weightUnit;
    } else if (bmi > maxBmi) {
      diff.lose =
        (originWeight - getWeightFromBmi(maxBmi, height)).toFixed(1) +
        weightUnit;
    }
  } else {
    range = `${getWeightFromBmi(18.5, height).toFixed(
      1
    )} ${weightUnit} - ${getWeightFromBmi(25, height).toFixed(
      1
    )} ${weightUnit}`;
    bmiRange = `18.5 ${bmiUnit} - 25 ${bmiUnit}`;

    for (let i = 0; i < BMI_RANGE.length; i++) {
      if (bmi >= BMI_RANGE[i].min && bmi <= BMI_RANGE[i].max) {
        category = BMI_RANGE[i].label;
        break;
      }
    }

    if (bmi < 18.5) {
      diff.gain =
        (getWeightFromBmi(18.5, height) - originWeight).toFixed(1) +
        " " +
        weightUnit;
    } else if (bmi > 25) {
      diff.lose =
        (originWeight - getWeightFromBmi(25, height)).toFixed(1) +
        " " +
        weightUnit;
    }
  }

  const result: Record<string, string | number> = {
    age,
    gender,
    weight: originWeight.toFixed(1),
    height: height.toFixed(2),
    weightUnit,
    bmi: bmi.toFixed(1),
    range,
    bmiRange,
    category,
    pi,
    // @ts-ignore
    diff,
  };

  return result;
}

const LBS = 2.20462 as const;
function getWeightFromBmi(bmi: number, height: number) {
  console.log(isMetricSystemFor());
  let weight = bmi * Math.pow(height, 2);
  if (!isMetricSystemFor()) {
    weight = weight * LBS;
  }
  return weight;
}

"use client";
import React, { FC } from "react";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CgBoy, CgGirl } from "react-icons/cg";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { calculate } from "@/lib/bmi";

// for BMI calculation we need to know the gender, age(max120), height non-negative accept cm, inches or meter and weight non-negative kg or lbs

const GENDER = ["male", "female"] as const;
const HEIGHT_UNIT = ["cm", "in", "m"] as const;
const WEIGHT_UNIT = ["kg", "lbs"] as const;

const bmiSchema = z.object({
  gender: z.enum(GENDER).default("male"),
  age: z
    .string({
      required_error: "Age is required",
    })
    .min(0)
    .max(120),
  height: z
    .string({
      required_error: "Height is required",
    })
    .min(0),
  weight: z
    .string({
      required_error: "Weight is required",
    })
    .min(0),
  heightUnit: z.enum(HEIGHT_UNIT).default("cm"),
  weightUnit: z.enum(WEIGHT_UNIT).default("kg"),
});

type BMIType = z.infer<typeof bmiSchema>;

const BMIForm = () => {
  const [result, setResult] = React.useState<any>(null);

  return (
    <>
      <div className="w-full bg-white overflow-hidden rounded-md shadow-sm items-center border-b-2-- border-slate-100">
        <div className="flex flex-col lg:flex-row divide-x divide-slate-100 justify-center item-center">
          <div className="lg:w-1/3">
            <CardsPaymentMethod
              result={(r: any) => {
                setResult(r);
              }}
            />
          </div>
          {result ? (
            <div className="lg:w-4/6 p-8">
              {/* <p className="text-left pb-8 text-slate-500 text-xs">
              Add your data to get started
            </p> */}
              <div className="min-h-[280px]">
                <BmiResultCard result={result} />
              </div>
            </div>
          ) : null}
        </div>
      </div>
      {/* <div className="w-full bg-white rounded-b-md shadow-sm items-center relative">
        <div className="flex flex-col lg:flex-row divide-x divide-slate-100 justify-center item-center">
          <div className="lg:w-3/12 h-full">
            <form
              method="post"
              phx-change="update_export_settings"
              phx-submit="convert"
            >
              <div className="p-8 gap-y-4 flex flex-col">
                <button className="btn btn-primary w-full mt-4">
                  Convert{" "}
                  <span className="icon ml-1 align-[-.2em]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={18}
                      height={18}
                      fill="currentColor"
                      className="bi bi-chevron-right"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default BMIForm;

type BMIResult = {
  result: any;
};

const CardsPaymentMethod: FC<BMIResult> = ({ result }) => {
  const form = useForm<BMIType>({
    resolver: zodResolver(bmiSchema),
    defaultValues: {
      age: "21",
      gender: "male",
      height: "168",
      weight: "80",
      heightUnit: "cm",
      weightUnit: "kg",
    },
  });

  const onSubmit = (data: BMIType) => {
    const r = calculate({
      age: Number(data.age),
      gender: data.gender,
      height: Number(data.height),
      weight: Number(data.weight),
      isMetricSystem: () =>
        data.heightUnit === "cm" && data.weightUnit === "kg",
    });
    result(r);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="rounded-none border-none shadow-none">
          <CardHeader>
            <CardTitle>Calculate BMI</CardTitle>
            <CardDescription>Add your data to get started</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    {...field}
                    className="grid grid-cols-2 gap-4"
                  >
                    <div>
                      <RadioGroupItem
                        value="male"
                        id="male"
                        className="peer sr-only"
                        aria-label="Gender male"
                      />
                      <Label
                        htmlFor="male"
                        className="flex gap-x-2 font-cal text-neutral-600 items-center cursor-pointer justify-center rounded-md border-2 border-muted bg-transparent px-3 py-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <CgBoy className="h-5 w-5 text-neutral-600" />
                        Male
                      </Label>
                    </div>

                    <div>
                      <RadioGroupItem
                        value="female"
                        id="female"
                        className="peer sr-only"
                        aria-label="Gender female"
                      />
                      <Label
                        htmlFor="female"
                        className="flex gap-x-2 font-cal text-neutral-600 items-center cursor-pointer justify-center rounded-md border-2 border-muted bg-transparent px-3 py-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <CgGirl className="h-5 w-5 text-neutral-600" />
                        Female
                      </Label>
                    </div>
                  </RadioGroup>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="age"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Age</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="21"
                      {...field}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      type="text"
                      onChange={(e) => {
                        // remove non numeric characters
                        e.target.value = e.target.value.replace(/\D/g, "");
                        field.onChange(e);
                      }}
                      onPaste={(e) => {
                        // remove non numeric characters
                        e.clipboardData.setData(
                          "text/plain",
                          e.clipboardData
                            .getData("text/plain")
                            .replace(/\D/g, "")
                        );
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="height"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Height</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        {...field}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        type="text"
                        onChange={(e) => {
                          // remove non numeric characters
                          e.target.value = e.target.value.replace(/\D/g, "");
                          field.onChange(e);
                        }}
                        onPaste={(e) => {
                          // remove non numeric characters
                          e.clipboardData.setData(
                            "text/plain",
                            e.clipboardData
                              .getData("text/plain")
                              .replace(/\D/g, "")
                          );
                        }}
                        placeholder="175"
                        className="w-full pr-14 z-0"
                      />
                      <FormField
                        control={form.control}
                        name="heightUnit"
                        render={({ field }) => (
                          <FormItem className="absolute z-10 inset-y-0 right-0 flex items-center pr-3 cursor-pointer">
                            <FormControl>
                              <div className="relative">
                                <select
                                  {...field}
                                  className="cursor-pointer text-sm text-gray-500 relative focus-visible:ring-0 outline-none appearance-none"
                                  title="Height unit"
                                >
                                  <option value="cm">cm</option>
                                  <option value="in">in</option>
                                  <option value="m">m</option>
                                </select>
                              </div>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="weight"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Weight</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        {...field}
                        inputMode="numeric"
                        pattern="[0-9]*"
                        type="text"
                        onChange={(e) => {
                          // remove non numeric characters
                          e.target.value = e.target.value.replace(/\D/g, "");
                          field.onChange(e);
                        }}
                        onPaste={(e) => {
                          // remove non numeric characters
                          e.clipboardData.setData(
                            "text/plain",
                            e.clipboardData
                              .getData("text/plain")
                              .replace(/\D/g, "")
                          );
                        }}
                        placeholder="68"
                        className="w-full pr-14 z-0"
                      />
                      <FormField
                        control={form.control}
                        name="heightUnit"
                        render={({ field }) => (
                          <FormItem className="absolute z-10 inset-y-0 right-0 flex items-center pr-3 cursor-pointer">
                            <FormControl>
                              <div className="relative">
                                <select
                                  {...field}
                                  className="cursor-pointer text-sm text-gray-500 relative focus-visible:ring-0 outline-none appearance-none"
                                  title="Weight unit"
                                >
                                  <option value="kg">kg</option>
                                  <option value="lbs">lbs</option>
                                </select>
                              </div>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button className="w-full">Check BMI Report</Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
};

const BMI_RANGE = [
  { min: 0, max: 18.5, label: "Underweight" },
  { min: 18.5, max: 24.9, label: "Normal" },
  { min: 25, max: 29.9, label: "Overweight" },
  { min: 30, max: 34.9, label: "Obese" },
  { min: 35, max: 39.9, label: "Severely Obese" },
  { min: 40, max: 100, label: "Morbidly Obese" },
];

const BmiResultCard = ({ result }: any) => {
  const {
    age,
    gender,
    weight,
    height,
    weightUnit,
    bmi,
    range,
    bmiRange,
    category,
    pi,
    diff,
  } = result;

  return (
    <div className="">
      <Bar percentage={bmi} />
      <h2 className="text-2xl font-semibold mb-4">BMI Calculation Result</h2>
      <div>
        <p>Age: {age},</p>
        <p>Gender: {gender}</p>
        <p>
          Weight: {weight} {weightUnit}, Height: {height} m
        </p>
        <p>BMI: {bmi}</p>
        <p>Category: {category}</p>
        <p>Ponderal Index: {pi} kg/m3</p>
      </div>
      <div className="mt-4">
        <p>Weight Range: {range}</p>
        <p>
          Healthy BMI range:{" "}
          <span dangerouslySetInnerHTML={{ __html: bmiRange }}></span>
        </p>
      </div>
      <div className="mt-4">
        <h3 className="text-xl font-semibold mb-2">Weight Difference</h3>
        <p>
          Gain: {diff.gain}, Lose: {diff.lose}
        </p>
        <p
          dangerouslySetInnerHTML={{
            __html: diff.gainLabel,
          }}
        ></p>
        <p
          dangerouslySetInnerHTML={{
            __html: diff.loseLabel,
          }}
        ></p>
      </div>
    </div>
  );
};

function Bar({ percentage = BMI_RANGE[0].max }) {
  const bmiRange = BMI_RANGE.find(
    (r) => r.min <= percentage && r.max >= percentage
  );

  let p;

  if (bmiRange?.label === "Underweight") {
    p = 15;
  } else if (bmiRange?.label === "Normal") {
    p = 35;
  } else if (bmiRange?.label === "Overweight") {
    p = 55;
  } else if (bmiRange?.label === "Obese") {
    p = 75;
  } else if (bmiRange?.label === "Severely Obese") {
    p = 95;
  } else if (bmiRange?.label === "Morbidly Obese") {
    p = 100;
  }

  console.log("bmiRange", bmiRange);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">BMI Range Bar</h1>
      <div className="relative h-4 rounded-full overflow-hidden bg-gray-200">
        <div
          // className="absolute h-full bg-gradient-to-r from-green-500 to-yellow-500"
          className="absolute h-full bg-gradient-to-r from-orange-500 to-green-500"
          style={{
            width: "35%",
          }}
        />
        <div
          // className="absolute h-full bg-gradient-to-r from-yellow-500 to-orange-500"
          className="absolute h-full bg-gradient-to-r from-green-500 to-orange-500"
          style={{
            left: "35%",
            width: "55%",
          }}
        />
        <div
          className="absolute h-full bg-gradient-to-r from-orange-500 to-red-500"
          style={{
            left: "90%",
            width: "30%",
          }}
        />
        <div
          className="absolute h-4 w-4 rounded-full bg-white border-2 border-gray-300"
          style={{
            left: `calc(${p}% - 16px)`,
          }}
        />
      </div>
      <div className="flex justify-between mt-2">
        <span className="text-sm">Underweight</span>
        <span className="text-sm">Normal weight</span>
        <span className="text-sm">Overweight</span>
        <span className="text-sm">Obesity</span>
      </div>
    </div>
  );
}

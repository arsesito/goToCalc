"use client";
import React, { FC } from "react";
import {
  Form,
  FormControl,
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
import FitnessCalculators from "@/lib/fit";

// for BMR calculation we need to know the gender, age(max120), height non-negative accept cm, inches or meter and weight non-negative kg or lbs

const GENDER = ["male", "female"] as const;
const HEIGHT_UNIT = ["cm", "in", "m"] as const;
const WEIGHT_UNIT = ["kg", "lbs"] as const;

const bmrSchema = z.object({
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

type BMRType = z.infer<typeof bmrSchema>;

const BMRForm = () => {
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
                <BMRResultCard result={result} />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default BMRForm;

type BMRResult = {
  result: any;
};

const CardsPaymentMethod: FC<BMRResult> = ({ result }) => {
  const form = useForm<BMRType>({
    resolver: zodResolver(bmrSchema),
    defaultValues: {
      age: "21",
      gender: "male",
      height: "168",
      weight: "80",
      heightUnit: "cm",
      weightUnit: "kg",
    },
  });

  const onSubmit = (data: BMRType) => {
    const bmr = FitnessCalculators.BMR(
      data.gender,
      Number(data.age),
      Number(data.height),
      Number(data.weight)
    );
    result({ bmr });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="rounded-none border-none shadow-none">
          <CardHeader>
            <CardTitle>Calculate BMR</CardTitle>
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
            <Button className="w-full">Check BMR Report</Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
};

const BMRResultCard = ({ result }: any) => {
  const { bmr } = result;

  return (
    <div className="">
      <h2 className="text-2xl font-semibold mb-4">BMR Calculation Result</h2>
      <div>
        <p className="text-2xl font-semibold mb-4">BMR: </p>
        <p className="text-7xl font-cal text-black">{bmr}</p>
      </div>
    </div>
  );
};

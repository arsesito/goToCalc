"use client";
import React, { FC, useEffect } from "react";
import {
  SelectValue,
  SelectTrigger,
  SelectItem,
  SelectContent,
  Select,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Unit, conversionFactors, getUnitConversionUsage } from "@/lib/unit";
import { useParams, useRouter } from "next/navigation";

interface UnitFormProps {
  fromUnit: Unit;
  toUnit: Unit;
  ofValue: number;
}

const UnitForm: FC<UnitFormProps> = ({
  fromUnit = "years",
  toUnit = "days",
  ofValue,
}) => {
  const [selectFromUnit, setSelectFromUnit] = React.useState<Unit | undefined>(
    fromUnit ?? undefined
  );

  const [selectToUnit, setSelectToUnit] = React.useState<Unit | undefined>(
    toUnit ?? undefined
  );
  const params = useParams();
  const router = useRouter();

  useEffect(() => {
    // check if params contains fromUnit and toUnit

    if (selectFromUnit && selectFromUnit in params!) {
      return;
    } else {
      router.push(
        `/unit-conversion/${selectFromUnit}/${selectToUnit}/${ofValue}`
      );
    }

    if (selectToUnit && selectToUnit in params!) {
      return;
    } else {
      router.push(
        `/unit-conversion/${selectFromUnit}/${selectToUnit}/${ofValue}`
      );
    }
  }, [fromUnit, ofValue, params, router, selectFromUnit, selectToUnit, toUnit]);


  const u = getUnitConversionUsage(ofValue,
    // @ts-ignore
    selectFromUnit, selectToUnit);
  console.log({ u });

  return (
    <div className="mt-4">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col space-y-1">
          <label className="text-sm font-medium" htmlFor="birthday">
            Value
          </label>
          <Input
            className="w-full"
            defaultValue={ofValue ?? undefined}
            id="value"
            type="number"
            onChange={(e) => {
              // setDob(e.target.valueAsDate as Date);
            }}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium" htmlFor="timezone">
              From Unit
            </label>
            <Select
              onValueChange={(e: Unit) => {
                setSelectFromUnit(e);
              }}
              value={selectFromUnit}
              defaultValue={selectFromUnit}
            >
              <SelectTrigger id="from-unit">
                <SelectValue placeholder="Select unit" />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(conversionFactors).map((unit) => (
                  <SelectItem key={unit} value={unit}>
                    {unit.charAt(0).toUpperCase() + unit.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium" htmlFor="timezone">
              To Unit
            </label>
            <Select
              onValueChange={(e: Unit) => {
                setSelectToUnit(e);
              }}
              value={selectToUnit}
              defaultValue={selectToUnit}
            >
              <SelectTrigger id="to-unit">
                <SelectValue placeholder="Select unit" />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(conversionFactors).map((unit) => (
                  <SelectItem key={unit} value={unit}>
                    {unit.charAt(0).toUpperCase() + unit.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <Button
          className="w-full"
          onClick={() => {
            //
          }}
        >
          Calculate
        </Button>
      </div>
    </div>
  );
};

export default UnitForm;

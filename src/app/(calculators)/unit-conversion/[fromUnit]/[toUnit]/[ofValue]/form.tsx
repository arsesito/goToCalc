"use client"
import React from "react";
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

const UnitForm = () => {
  return (
    <div className="mt-4">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col space-y-1">
          <label className="text-sm font-medium" htmlFor="birthday">
            Value
          </label>
          <Input
            className="w-full"
            id="value"
            type="date"
            onChange={(e) => {
              // setDob(e.target.valueAsDate as Date);
            }}
          />
        </div>
        <div className="flex flex-col space-y-1">
          <label className="text-sm font-medium" htmlFor="timezone">
            Timezone
          </label>
          <Select
            onValueChange={(e) => {
              // setTimezone(e);
            }}
          >
            <SelectTrigger id="timezone">
              <SelectValue placeholder="Select a timezone" />
            </SelectTrigger>
            <SelectContent>
              {/* {Object.keys(timezonesByCountry).map((country) => (
                            <SelectGroup key={country}>
                              <SelectLabel>{country}</SelectLabel>
                              {timezonesByCountry[country].map((tz) => (
                                <SelectItem key={tz} value={tz}>
                                  {tz}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          ))} */}
            </SelectContent>
          </Select>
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

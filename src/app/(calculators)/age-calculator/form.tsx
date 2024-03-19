"use client"

import React, { useCallback, useEffect, useState } from "react";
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
import { DobCalculatorResult, dobCalculator } from "@/lib/utils";
import { useQueryState, parseAsIsoDateTime, parseAsString } from "nuqs";

// get list of timezones by native javascript
const timezones = Intl.supportedValuesOf("timeZone");

// group timezones by country
const timezonesByCountry: { [key: string]: string[] } = timezones.reduce(
  (acc: any, tz) => {
    const [country] = tz.split("/");
    if (!acc[country]) {
      acc[country] = [];
    }
    acc[country].push(tz);
    return acc;
  },
  {}
);
const AgeCalculatorForm = () => {
  const [timezone, setTimezone] = useQueryState(
    "tz",
    parseAsString.withDefault("")
  );
  const [dob, setDob] = useQueryState(
    "birth",
    parseAsIsoDateTime.withDefault(new Date("2000-01-01T00:00:00.000Z"))
  );

  const [birthTime, setBirthTime] = useQueryState(
    "birthTime",
    parseAsIsoDateTime.withDefault(new Date("2000-01-01T00:00:00.000Z"))
  );

  const [result, setResult] = useState<DobCalculatorResult>({
    age: "24 years 2 months 18 days 0 hours -23 minutes",
    bornDate: "Saturday, 1 January 2000 at 5:30 pm",
    nextBirthday: "287 days, 6 hours and 51 minutes",
    totalDays: 8843,
  });

  const calculateAge = useCallback(() => {
    const res = dobCalculator(dob, birthTime, timezone);
    console.log(res);
    setResult(res);
  }, [dob, birthTime, timezone]);

  useEffect(() => {
    if (timezones) {
      const cr = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setTimezone(cr);
    }
  }, [setTimezone]);

  // calculate age on first render
  // useEffect(() => {
  //   if (timezone !== "") {
  //     calculateAge();
  //   }
  // }, [calculateAge, timezone]);


  return (
      <div className="relative min-h-dvh">
        <div className="max-w-5xl mx-auto py-6 sm:px-6 lg:px-8 px-4">
          <div className="px-4 py-6 sm:px-0 space-y-24">
            <div className="border-4 border-dashed border-gray-200 rounded-lg">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2 p-8">
                  <h3 className="text-lg font-semibold">Age Calculator</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    My Age Calculator accurately calculates your exact age and
                    gives the answer of How old am I Today?
                  </p>
                  <div className="mt-4">
                    <div className="flex flex-col space-y-4">
                      <div className="flex flex-col space-y-1">
                        <label
                          className="text-sm font-medium"
                          htmlFor="birthday"
                        >
                          Birthday
                        </label>
                        <Input
                          className="w-full"
                          id="birthday"
                          type="date"
                          // defaultValue={dob?.toISOString().split("T")[0]}
                          value={dob?.toISOString().split("T")[0]}
                          onChange={(e) => {
                            setDob(e.target.valueAsDate as Date);
                          }}
                        />
                      </div>
                      <div className="flex flex-col space-y-1">
                        <label
                          className="text-sm font-medium"
                          htmlFor="birth-time"
                        >
                          Birth Time (optional)
                        </label>
                        <div className="flex space-x-2--">
                          <Input
                            className="flex-1 w-full"
                            id="birth-time"
                            type="time"
                            // defaultValue={birthTime?.toLocaleTimeString()}
                            value={birthTime?.toLocaleTimeString()}
                          onChange={(e) => {
                            const current = e.target.valueAsDate
                            
                            if (dob) {
                              const [year, month, day] = dob.toISOString().split("T")[0].split("-");
                              const [hour, minute] = e.target.value.split(":");
                              const newDate = new Date(`${year}-${month}-${day}T${hour}:${minute}:00`);
                              setBirthTime(newDate);
                            }

                              // setBirthTime(e.target.valueAsDate as Date);
                            }}
                          />
                        </div>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <label
                          className="text-sm font-medium"
                          htmlFor="timezone"
                        >
                          Timezone
                        </label>
                        <Select
                          // defaultValue={timezone}
                          value={timezone}
                          onValueChange={(e) => {
                            setTimezone(e);
                          }}
                        >
                          <SelectTrigger id="timezone">
                            <SelectValue placeholder="Select a timezone" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.keys(timezonesByCountry).map((country) => (
                              <SelectGroup key={country}>
                                <SelectLabel>{country}</SelectLabel>
                                {timezonesByCountry[country].map((tz) => (
                                  <SelectItem key={tz} value={tz}>
                                    {tz}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="mt-6">
                      <Button className="w-full" onClick={calculateAge}>
                        Calculate
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 bg-[#f7fafc]-- p-8 flex flex-col space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">Your age is</h3>
                    <p className="text-sm text-gray-600">{result?.age}</p>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">You were born in</h3>
                    <p className="text-sm text-gray-600">{result?.bornDate}</p>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">Next Birthday in</h3>
                    <p className="text-sm text-gray-600">
                      {result?.nextBirthday}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">Your age in total</h3>
                    <p className="text-sm text-gray-600">
                      {result?.totalDays} days
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <Article />
          </div>
        </div>
      </div>
  );
};

export default AgeCalculatorForm;

const Article = () => {
  return (
    <div className="prose prose-headings:font-cal max-w-none">
      <h2 className="text-lg font-semibold">How to use My Age Calculator?</h2>
      <p>
        To use the age calculator, you need to input your date of birth, and if
        possible, the exact time you were born. Then, select your timezone and
        click on the &quot;Calculate&quot; button. The calculator will then
        provide you with detailed information about your age.
      </p>
      <p>
        Interested in knowing &quot;How old you are?&quot;? Then you have come
        to the right place. It is a simple and easy-to-use age calculator that
        calculates and displays your age based on your birthdate in the
        traditional European and American fashion. Use timezone and birth time
        options to accurately calculate your age.
      </p>
      <p>
        Age Calculator will try to detect your timezone and your age will be
        calculated according to selected timezone(It should be set to the
        timezone at your place of birth).
      </p>
      <p>
        All you need to do is just to enter the date you were born at, in the
        format of day, month, year, hour, minute. As a result, you will see your
        age in years, months, days, hours and minutes. By using your date and
        time of birth you will know your age today, and find the answer to
        &quot;what is my age, right now?&quot;.
      </p>
      <h2>How to Calculate Your Age</h2>
      <ol>
        <li>
          Choose Your Timezone: Select the timezone where your date of birth was
          recorded. This will ensure accurate calculations.
        </li>
        <li>
          Enter Your Date of Birth: In the format of day, month, year, hour,
          minute, enter the date and time you were born.
        </li>
        <li>
          Press the Calculate button: The age calculator will instantly
          calculate your age in years, months, days, hours, and minutes.
        </li>
        <li>
          View Your Age Results: Your age will be displayed on the screen,
          giving you an accurate understanding of your current age.
        </li>
      </ol>
      <h2>Features of My Age Calculator</h2>
      <ul>
        <li>
          Accuracy: Calculate your age with precision, taking into account your
          timezone and birth time.
        </li>
        <li>
          Convenience: Simply enter your date of birth and instantly calculate
          your age.
        </li>
        <li>
          Versatility: Calculate your age in both European and American formats.
        </li>
        <li>
          TimeZone Detection: Automatically detects your timezone, making
          calculations even easier.
        </li>
        <li>Efficiency: Calculates your age in a matter of seconds.</li>
      </ul>
      <h2>Conclusion</h2>
      <p>
        My Age Calculator is a simple and efficient tool for calculating your
        age accurately, based on your birthdate and timezone. Whether
        you&apos;re curious to know how old you are or just want to confirm your
        age, this calculator provides a straightforward and reliable solution.
        So, go ahead and give it a try!
      </p>
    </div>
  );
};

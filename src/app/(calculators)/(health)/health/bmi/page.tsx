import { Metadata } from "next";
import React from "react";
import { BlockMath } from "react-katex";
import BMIForm from "./form";

export const metadata: Metadata = {
  title: "BMI Calculator - Calculate Your Body Mass Index",
  description:
    "Learn how to calculate BMI (Body Mass Index) and understand why tracking it is essential for monitoring your health. Use our BMI calculator to assess your body fat based on weight and height.",
};

const BMICalcPage = () => {
  return (
    <div className="min-h-screen bg-rose-50/50 phx-connected">
      <div className="bg-rose-50/50 mx-auto px-4 w-full max-w-screen-lg flex flex-col py-8 pb-28">
        <div className="text-center max-w-md mx-auto pb-8">
          <div className="py-8">
            <h1 className="text-3xl font-bold font-display tracking-tight text-primary-800 mb-2">
              Body Mass Index (BMI) Calculator
            </h1>
            <h2 className="text-slate-500 text-md font-sans">
              Calculate your BMI using your weight and height. BMI is a widely
              used metric to assess body fat based on an individual&apos;s
              weight and height.
            </h2>
          </div>
        </div>
        <div className="w-full bg-white rounded-t-md shadow-sm items-center border-b-2 border-slate-100">
          <div className="flex flex-col-reverse lg:flex-row divide-x divide-slate-100 justify-center item-center">
            <div className="lg:w-3/12">
              <form method="post">
                <label
                  className="relative block py-2 pb-8 px-8 border-b rounded-tl-md border-b-slate-100 hover:bg-primary-50/30 cursor-pointer text-slate-400 hover:text-primary-500"
                  htmlFor="import_settings__format"
                >
                  <span className="form-label inline-block pb-2 text-xs font-medium text-inherit">
                    Input format
                  </span>
                  <select
                    className="pt-6 px-8 block absolute left-0 top-0 h-full w-full bg-transparent text-lg font-bold text-primary-500 p-0 appearance-none cursor-pointer"
                    id="import_settings__format"
                    name="import_settings[_format]"
                  >
                    <option value="excel">Excel</option>
                    <option value="xlsx">XLSX</option>
                    <option value="xls">XLS</option>
                    <option value="ods">ODS</option>
                    <option selected value="csv">
                      CSV
                    </option>
                    <option value="tsv">TSV</option>
                    <option value="ndjson">NDJSON</option>
                    <option value="json">JSON</option>
                    <option value="avro">Avro</option>
                    <option value="parquet">Parquet</option>
                    <option value="arrow">Arrow</option>
                  </select>
                  <span className="icon absolute right-6 top-1/2 -mt-2 w-4">
                    <svg
                      viewBox="0 0 384 512"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="m192 384c-8.188 0-16.38-3.125-22.62-9.375l-160-160c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l137.37 137.425 137.4-137.4c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25l-160 160c-6.25 6.25-14.45 9.35-22.65 9.35z" />
                    </svg>
                  </span>
                </label>
                <div className="p-8 gap-y-4 flex flex-col">
                  <div>
                    <label
                      className="form-label text-sm inline-block pb-2 text-gray-800 font-medium"
                      htmlFor="import_settings_delimiter"
                    >
                      Delimiter
                    </label>
                    <select
                      className="form-control text-sm"
                      id="import_settings_delimiter"
                      name="import_settings[delimiter]"
                    >
                      <option value="," selected>
                        Comma
                      </option>
                      <option value="	">Tab</option>
                      <option value=";">Semicolon</option>
                      <option value="?">Pipe</option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="form-label text-sm inline-block pb-2 text-gray-800 font-medium"
                      htmlFor="import_settings_encoding"
                    >
                      Encoding
                    </label>
                    <select
                      className="form-control text-sm"
                      id="import_settings_encoding"
                      name="import_settings[encoding]"
                    >
                      <option selected>Auto-detect</option>
                      <option value="UTF-8">UTF-8</option>
                      <option value="UTF-16LE">UTF-16 Little-Endian</option>
                      <option value="UTF-16BE">UTF-16 Big-Endian</option>
                      <option value="windows-1252">Windows-1252</option>
                      <option value="ISO-8859-1">Latin1 (ISO-8859-1)</option>
                    </select>
                  </div>
                  <div>
                    <div>
                      <input
                        name="import_settings[has_headers]"
                        type="hidden"
                        defaultValue="false"
                      />
                      <input
                        defaultChecked
                        className="peer"
                        id="import_settings_has_headers"
                        name="import_settings[has_headers]"
                        type="checkbox"
                        defaultValue="true"
                      />
                      <label
                        className="text-sm inline-block pl-1 text-gray-500 peer-checked:text-primary-700 peer-checked:font-medium cursor-pointer"
                        htmlFor="import_settings_has_headers"
                      >
                        Has headers
                      </label>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="lg:w-9/12 p-8">
              <p className="text-left pb-8 text-slate-500 text-xs">
                Add your data to get started
              </p>
              <div className="min-h-[280px] ">
                <BMIForm />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full bg-white rounded-b-md shadow-sm items-center relative">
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
        </div>
        <div className="bg-white rounded-lg p-8 mt-8 ">
          <h3>
            You can also use the API to convert data,
            <a href="/docs" className="text-link">
              check out the documentation
            </a>
            to learn more.
          </h3>
          <code className="code block bg-slate-50/80 rounded p-4 mt-4 border">
            <pre>curl -X POST https://konbert.com/api/v1/convert \{"\n"}</pre>
          </code>
        </div>
        <div className="bg-white rounded-lg p-8 mt-8 prose max-w-none prose-p:font-sans ">
          <p>
            Body Mass Index (BMI) is a widely used metric to assess body fat
            based on an individual&apos;s weight and height. It provides a quick
            and simple way to categorize individuals into different weight
            ranges and is commonly used as a screening tool for potential health
            risks.
          </p>

          <h2>How BMI is Calculated</h2>

          <p>The BMI is calculated using the following formula:</p>

          <BlockMath
            math={`BMI = \\frac{\\text{Weight (kg)}}{(\\text{Height (m)})^2}`}
          />

          <p>
            To use the formula, measure your weight in kilograms and your height
            in meters. Square your height (multiply it by itself) and then
            divide your weight by the squared height. The result is your BMI.
          </p>

          <h2>Why Track BMI?</h2>

          <p>
            <strong>1. Health Assessment:</strong> BMI is a useful tool for
            assessing your overall health. It provides a general indication of
            whether you are underweight, normal weight, overweight, or obese.
          </p>

          <p>
            <strong>2. Health Risks:</strong> Individuals with a BMI outside the
            normal range may be at an increased risk of certain health issues.
            For example, obesity is associated with a higher risk of heart
            disease, diabetes, and other chronic conditions.
          </p>

          <p>
            <strong>3. Weight Management:</strong> Tracking BMI is crucial for
            those aiming to manage or change their weight. Whether trying to
            gain, lose, or maintain weight, monitoring BMI provides insights
            into progress and helps set realistic goals.
          </p>

          <h2>BMI Categories</h2>

          <p>
            The World Health Organization (WHO) defines BMI categories as
            follows:
          </p>

          <ul>
            <li>Underweight: BMI less than 18.5</li>
            <li>Normal weight: BMI 18.5 to 24.9</li>
            <li>Overweight: BMI 25 to 29.9</li>
            <li>
              Obesity:
              <ul>
                <li>Class I (Moderate): BMI 30 to 34.9</li>
                <li>Class II (Severe): BMI 35 to 39.9</li>
                <li>
                  Class III (Very severe or morbidly obese): BMI 40 or greater
                </li>
              </ul>
            </li>
          </ul>

          <p>
            It&apos;s important to note that while BMI is a valuable tool, it
            does have limitations. It does not directly measure body fat
            percentage and may not be accurate for certain populations, such as
            athletes with high muscle mass.
          </p>

          <p>
            In conclusion, understanding your BMI and tracking it regularly can
            contribute to maintaining a healthy lifestyle. If you have concerns
            about your weight or health, consult with a healthcare professional
            for personalized advice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BMICalcPage;

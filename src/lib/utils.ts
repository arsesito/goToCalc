import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export function getRandomHue() {
  return Math.floor(Math.random() * 360);
}

const SEO_SEEDS = [
  "Free",
  "Online",
  "Simple",
  "Easy",
  "Quick",
  "Best",
  "Advanced",
  "Free Check",
  "Check Online",
];

export const generateTitle = (
  item: {
    label: string;
    route: string;
  },
  category: string
) => {
  return `${item.label} - ${
    SEO_SEEDS[Math.floor(Math.random() * SEO_SEEDS.length)]
  } ${category.slice(0, category.length - 1)} tool`;
};
export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(isNaN(amount) ? 0 : amount);
};

export const formatCurrencyReadable = (amount: number) => {
  // INR to readable format (lakh, crore)
  if (amount >= 10000000) {
    return `₹${amount / 10000000} Cr`;
  }
  if (amount >= 100000) {
    return `₹${amount / 100000} L`;
  }
  return amount;
};
interface AgeCalculation {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
}

export interface DobCalculatorResult {
  age: string;
  bornDate: string;
  nextBirthday: string;
  totalDays: number;
}

const currentTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

export const dobCalculator = (
  dob: Date,
  time: Date,
  timeZone: string = currentTimezone
): DobCalculatorResult => {
  console.log({ dob, time, timeZone });

  // merge dob and time
  dob.setHours(time.getHours());
  dob.setMinutes(time.getMinutes());
  dob.setSeconds(time.getSeconds());

  // Convert time to UTC offset
  const utcOffset =
    new Date(time.toLocaleString("en-US", { timeZone })).getTime() -
    time.getTime();

  // Adjust DOB for timezone
  const dobDate = new Date(dob.getTime() + utcOffset);

  // Get current date adjusted for timezone
  const now = new Date(Date.now() + utcOffset);

  // Calculate age difference
  const ageDiff = calculateAgeDiff(dobDate, now);

  // Calculate next birthday
  const nextBirthday = getNextBirthday(dobDate, now);

  // Calculate total days
  const totalDays = getTotalDays(dobDate, now);

  // Format outputs
  const ageString = formatAge(ageDiff);

  const bornDate = formatDate(dobDate);
  const birthdayString = formatBirthdayCountdown(now, nextBirthday);

  return {
    age: ageString,
    bornDate,
    nextBirthday: birthdayString,
    totalDays,
  };
};

function calculateAgeDiff(dob: Date, now: Date): AgeCalculation {
  let yearDiff = now.getFullYear() - dob.getFullYear();

  let monthDiff = now.getMonth() - dob.getMonth();
  let dayDiff = now.getDate() - dob.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    yearDiff--;
    monthDiff += 12;
  }

  const hourDiff = now.getHours() - dob.getHours();
  const minDiff = now.getMinutes() - dob.getMinutes();

  return {
    years: yearDiff,
    months: monthDiff,
    days: dayDiff,
    hours: hourDiff,
    minutes: minDiff,
  };
}

// Get next birthday
function getNextBirthday(dob: Date, now: Date): Date {
  const nextBirthday = new Date(
    now.getFullYear(),
    dob.getMonth(),
    dob.getDate()
  );

  if (nextBirthday < now) {
    nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
  }

  return nextBirthday;
}

// Get total days
function getTotalDays(dob: Date, now: Date): number {
  const dobTimestamp = dob.getTime();
  const nowTimestamp = now.getTime();

  return Math.floor((nowTimestamp - dobTimestamp) / 1000 / 60 / 60 / 24);
}

// Format age
function formatAge(age: AgeCalculation): string {
  return `${age.years} years ${age.months} months ${age.days} days ${age.hours} hours ${age.minutes} minutes`;
}

// Format date
function formatDate(date: Date): string {
  return date.toLocaleString("default", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });
}

// Format birthday countdown
function formatBirthdayCountdown(now: Date, birthday: Date): string {
  const nowTs = now.getTime();
  const birthdayTs = birthday.getTime();

  const timeLeft = birthdayTs - nowTs;

  const days = Math.floor(timeLeft / 1000 / 60 / 60 / 24);
  const hours = Math.floor(timeLeft / 1000 / 60 / 60) % 24;
  const minutes = Math.floor(timeLeft / 1000 / 60) % 60;

  return `${days} days, ${hours} hours and ${minutes} minutes`;
}

export const getCurrentYearAndMonth = () => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  // January is month 0, so we add 1 to get the correct month
  const currentMonth = currentDate.getMonth() + 1;
  return { year: currentYear, month: currentMonth };
};

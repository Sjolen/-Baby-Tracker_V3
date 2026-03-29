import { differenceInMonths, parseISO } from 'date-fns';

export const calculateAgeInMonths = (birthDate) => {
  if (!birthDate) return 0;
  return differenceInMonths(new Date(), parseISO(birthDate));
};

export const getDailyRecommendation = (ageInMonths) => {
  if (ageInMonths < 1) return { min: 300, max: 700 };
  if (ageInMonths < 2) return { min: 500, max: 900 };
  if (ageInMonths < 4) return { min: 600, max: 1000 };
  if (ageInMonths < 6) return { min: 700, max: 1000 };
  if (ageInMonths < 8) return { min: 600, max: 900 };
  if (ageInMonths < 10) return { min: 500, max: 800 };
  if (ageInMonths < 12) return { min: 400, max: 700 };
  return { min: 0, max: 0, note: "Övergång till mat" };
};
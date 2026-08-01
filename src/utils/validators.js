import * as EmailValidator from "email-validator";
export const isValidEmail = (email) => {
  if (!EmailValidator.validate(email)) {return false;
  }
  const allowedDomains = ["gmail.com","yahoo.com","outlook.com","hotmail.com"];
  const domain = email.split("@")[1];
  return allowedDomains.includes(domain);
};
export const isValidPassword = (password) => {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  return passwordRegex.test(password);
};
export function validateAgeForm(date, month, year) {
  let errors = {};
  if (!date) errors.date = "Date is required";
  if (!month) errors.month = "Month is required";
  if (!year) errors.year = "Year is required";
  if (Object.keys(errors).length > 0) {
    return errors;
  }
  const dayNum = Number(date);
  const monthNum = Number(month);
  const yearNum = Number(year);
  if (monthNum < 1 || monthNum > 12) {
    errors.month = "Month must be between 1 and 12";
  }
  const maxDays = new Date(yearNum, monthNum, 0).getDate();
  if (dayNum < 1 || dayNum > maxDays) {
    errors.date = "Invalid Date";
  }
  const inputDate = new Date(yearNum, monthNum - 1, dayNum);
  if (inputDate > new Date()) {
    errors.year = "Future date is not allowed";
  }
  return errors;
}
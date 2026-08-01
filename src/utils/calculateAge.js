export function calculateAge(dateString) {
  const inputDate = new Date(dateString);
  const today = new Date();
  let years = today.getFullYear() - inputDate.getFullYear();
  let months = today.getMonth() - inputDate.getMonth();
  let days = today.getDate() - inputDate.getDate();
  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(),today.getMonth(),0).getDate();
  }
  if (months < 0) {years--;months += 12;
  }
  return {years,months,days, };
};
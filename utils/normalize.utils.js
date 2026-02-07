
export const normalize = (value) => {
  if (value === null || value === undefined) return value;
  const result = String(value).trim().toLowerCase();
  return result;
}

export const firstLetterUtils = (value) => {
  return value[0].toUpperCase() + value.slice(1);
}

export const upperCase = (value) => {
  if (value === null || value === undefined) return value;
  return value.toUpperCase();
}
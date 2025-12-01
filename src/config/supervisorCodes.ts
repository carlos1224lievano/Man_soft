import dotenv from "dotenv";

dotenv.config();

const DEFAULT_CODES = ["123456"];

const sanitize = (value: string) => value.replace(/\s+/g, "");

const loadCodes = (): string[] => {
  const rawCodes = process.env.SUPERVISOR_CODES;
  if (!rawCodes) {
    return DEFAULT_CODES;
  }

  const parsedCodes = rawCodes
    .split(",")
    .map((code) => sanitize(code))
    .filter((code) => Boolean(code));

  return parsedCodes.length ? parsedCodes : DEFAULT_CODES;
};

const allowedSupervisorCodes = loadCodes();

export const isSupervisorCodeValid = (code: string): boolean => {
  if (!code) {
    return false;
  }

  const sanitized = sanitize(code);
  const isSixDigits = /^\d{6}$/.test(sanitized);

  if (!isSixDigits) {
    return false;
  }

  return allowedSupervisorCodes.includes(sanitized);
};

export const getAllowedSupervisorCodes = (): string[] => {
  return [...allowedSupervisorCodes];
};

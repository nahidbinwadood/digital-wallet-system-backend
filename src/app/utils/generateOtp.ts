import { randomInt } from 'crypto';

export const generateOtp = (length: number = 6) => {
  const min = 10 ** (length - 1);
  const max = 10 ** length;

  return randomInt(min, max).toString();
};

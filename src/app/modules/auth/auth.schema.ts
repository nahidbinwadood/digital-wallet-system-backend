import z from 'zod';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { ROLE } from '../user/user.interface';

export const createUserSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters long.' })
    .max(50, { message: 'Name cannot exceed 50 characters.' }),
  email: z
    .email({ message: 'Email is required' })
    .min(5, 'Email must be at least 5 characters long'),
  password: z
    .string('Password is required')
    .min(8, 'Password must be 8 characters long')
    .regex(/^(?=.*[A-Z])/, 'Password must contain at least 1 uppercase letter')
    .regex(
      /^(?=.*[!@#$%^&*])/,
      'Password must contain at least 1 special character.'
    )
    .regex(/^(?=.*\d)/, 'Password must contain at least 1 number.'),
  phone: z.string('Phone number is required').superRefine((value, ctx) => {
    const phoneNumber = parsePhoneNumberFromString(value, 'BD');
    if (!phoneNumber?.isValid()) {
      ctx.addIssue({
        code: 'custom',
        message:
          'Phone number must be a valid Bangladeshi number. Format: +8801XXXXXXXXX or 01XXXXXXXXX',
      });
    }
  }),
  address: z
    .string('Address must be string')
    .max(200, { message: 'Address cannot exceed 200 characters.' })
    .optional(),
  role: z.enum(
    Object.keys(ROLE),
    `Role Must be ${Object.keys(ROLE).join(', ')} one of them`
  ),
});

export const loginSchema = z.object({
  email: z
    .email({ message: 'Email is required' })
    .min(5, 'Email must be at least 5 characters long'),
  password: z
    .string('Password is required')
    .min(8, 'Password must be 8 characters long')
    .regex(/^(?=.*[A-Z])/, 'Password must contain at least 1 uppercase letter')
    .regex(
      /^(?=.*[!@#$%^&*])/,
      'Password must contain at least 1 special character.'
    )
    .regex(/^(?=.*\d)/, 'Password must contain at least 1 number.'),
});

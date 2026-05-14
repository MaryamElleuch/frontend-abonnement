import { z } from 'zod';

export const getSignupSchema = (typeCompte) => {
  return z
    .object({
      email: z
        .string()
        .email({ message: 'Please enter a valid email address.' })
        .min(1, { message: 'Email is required.' }),

      password: z
        .string()
        .min(6, { message: 'Password must be at least 6 characters.' }),

      confirmPassword: z
        .string()
        .min(1, { message: 'Please confirm your password.' }),

      firstName: z.string().optional(),
      lastName: z.string().optional(),
      nomComplet: z.string().optional(),
      entrepriseSlug: z.string().optional(),
      nomEntreprise: z.string().optional(),
      slug: z.string().optional(),

      terms: z.boolean().refine((val) => val === true, {
        message: 'You must agree to the terms and conditions.',
      }),
    })
    .superRefine((data, ctx) => {
      if (typeCompte === 'CLIENT') {
        if (!data.firstName?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['firstName'],
            message: 'First name is required.',
          });
        }

        if (!data.lastName?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['lastName'],
            message: 'Last name is required.',
          });
        }

        if (!data.entrepriseSlug?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['entrepriseSlug'],
            message: "Le slug de l'entreprise est requis.",
          });
        }
      }

      if (typeCompte === 'ENTREPRISE') {
        if (!data.nomComplet?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['nomComplet'],
            message: 'Nom complet is required.',
          });
        }

        if (!data.nomEntreprise?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['nomEntreprise'],
            message: "Le nom de l'entreprise est requis.",
          });
        }

        if (!data.slug?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['slug'],
            message: "Le slug de l'entreprise est requis.",
          });
        }
      }

      if (data.password !== data.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['confirmPassword'],
          message: "Passwords don't match",
        });
      }
    });
};
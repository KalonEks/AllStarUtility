import { z } from "zod";
import { defaultServiceNeeded, noReferralSelected, propertyTypes, referralOptions, serviceNeededOptions, urgencyOptions } from "@/lib/content";
import { sanitizePhone, sanitizePlainText, sanitizeZip } from "@/lib/sanitize";
import { minnesota } from "@/lib/site";
import {
  includesPhoneCountryCode,
  isMinnesotaState,
  isMinnesotaZip,
  isUsNationalPhone,
} from "@/lib/us-contact";

function usPhoneField() {
  return z
    .string()
    .transform((value) => sanitizePhone(value))
    .refine((value) => !includesPhoneCountryCode(value), {
      message: "Enter a 10-digit U.S. phone number without a country code.",
    })
    .refine((value) => isUsNationalPhone(value), {
      message: "Enter a valid 10-digit U.S. phone number.",
    })
    .transform((value) => value.replace(/\D/g, ""));
}

function minnesotaZipField() {
  return z
    .string()
    .transform((value) => sanitizeZip(value))
    .pipe(z.string().regex(/^\d{5}(-\d{4})?$/, "Enter a valid ZIP code."))
    .refine((value) => isMinnesotaZip(value), {
      message: "Enter a Minnesota ZIP code.",
    });
}

function minnesotaStateField() {
  return z
    .string()
    .transform((value) => sanitizePlainText(value, { max: 40 }))
    .refine((value) => isMinnesotaState(value), {
      message: "Service is available in Minnesota only.",
    })
    .transform(() => minnesota.abbreviation);
}

function optionValues<T extends readonly (readonly [string, string])[]>(options: T) {
  return options.map(([value]) => value) as [T[number][0], ...T[number][0][]];
}

export const propertyTypeValues = optionValues(propertyTypes);
export const serviceNeededValues = optionValues(serviceNeededOptions);
export const urgencyValues = optionValues(urgencyOptions);
export const referralValues = optionValues(referralOptions);

function coerceServiceNeeded(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => sanitizePlainText(String(item), { max: 80 }));
  if (typeof value === "string" && value.trim()) return [sanitizePlainText(value, { max: 80 })];
  return [];
}

function serviceNeededField() {
  return z
    .unknown()
    .transform((value) => coerceServiceNeeded(value))
    .refine((values) => values.every((value) => (serviceNeededValues as readonly string[]).includes(value)), {
      message: "Select a service.",
    })
    .transform((values) => {
      const unique = [...new Set(values)];
      if (unique.length === 0) return [defaultServiceNeeded];
      if (unique.length > 1) return unique.filter((value) => value !== defaultServiceNeeded);
      return unique;
    });
}

function howHeardField() {
  return z
    .string()
    .optional()
    .transform((value) => sanitizePlainText(value ?? "", { max: 120 }))
    .refine(
      (value) =>
        value === "" ||
        value === noReferralSelected ||
        (referralValues as readonly string[]).includes(value),
      { message: "Select a referral source." },
    )
    .transform((value) => (value === "" || value === noReferralSelected ? noReferralSelected : value));
}

function plainText(max: number, options?: { min?: number; message?: string; multiline?: boolean }) {
  return z
    .string()
    .transform((value) => sanitizePlainText(value, { max, multiline: options?.multiline }))
    .pipe(z.string().min(options?.min ?? 0, options?.message).max(max));
}

function blankablePlainText(max: number) {
  return z
    .union([z.string(), z.null(), z.undefined()])
    .transform((value) => sanitizePlainText(value ?? "", { max }))
    .pipe(z.string().max(max));
}

function optionalPlainText(max: number, options?: { multiline?: boolean }) {
  return z
    .string()
    .transform((value) => sanitizePlainText(value, { max, multiline: options?.multiline }))
    .pipe(z.string().max(max))
    .optional()
    .or(z.literal(""));
}

const trackingFields = {
  landingPage: optionalPlainText(600),
  referrer: optionalPlainText(600),
  utm_source: optionalPlainText(200),
  utm_medium: optionalPlainText(200),
  utm_campaign: optionalPlainText(200),
  utm_term: optionalPlainText(200),
  utm_content: optionalPlainText(200),
  gclid: optionalPlainText(300),
  gbraid: optionalPlainText(300),
  wbraid: optionalPlainText(300),
};

export const personalInfoStepSchema = z.object({
  firstName: plainText(80, { min: 1, message: "First name is required." }),
  lastName: plainText(80, { min: 1, message: "Last name is required." }),
  email: z
    .string()
    .transform((value) => sanitizePlainText(value, { max: 160 }).toLowerCase())
    .pipe(z.email("Enter a valid email address.").max(160)),
  phone: usPhoneField(),
});

export const propertyDetailsStepSchema = z.object({
  propertyType: z.enum(propertyTypeValues, { message: "Select a property type." }),
  serviceAddress: plainText(180, { min: 3, message: "Service address is required." }),
  addressLine2: blankablePlainText(80),
  city: plainText(100, { min: 2, message: "City is required." }),
  state: minnesotaStateField(),
  zip: minnesotaZipField(),
});

export const serviceDetailsStepSchema = z.object({
  serviceNeeded: serviceNeededField(),
  urgency: z.enum(urgencyValues, { message: "Select an urgency level." }),
  message: plainText(4000, { min: 5, message: "Describe the current issue.", multiline: true }),
});

export const submitStepSchema = z.object({
  additionalDetails: optionalPlainText(4000, { multiline: true }),
  howHeard: howHeardField(),
  consent: z.boolean().refine((value) => value, "Consent is required."),
  companyWebsite: z
    .string()
    .transform((value) => sanitizePlainText(value, { max: 200 }))
    .optional()
    .or(z.literal("")),
  turnstileToken: z.string().optional(),
});

export const consultationFormSchema = personalInfoStepSchema
  .merge(propertyDetailsStepSchema)
  .merge(serviceDetailsStepSchema)
  .merge(submitStepSchema);

export const createSessionSchema = z.object({
  step: z.literal(1),
  data: personalInfoStepSchema,
  ...trackingFields,
});

export const updateSessionSchema = z.object({
  step: z.number().int().min(1).max(4),
  data: z.record(z.string(), z.unknown()),
  eventType: z.enum(["step_completed", "step_back", "step_viewed"]).default("step_completed"),
});

export const submitSessionSchema = consultationFormSchema.merge(z.object(trackingFields));

export const inquirySchema = z.object({
  firstName: plainText(80, { min: 1 }),
  lastName: plainText(80, { min: 1 }),
  email: z
    .string()
    .transform((value) => sanitizePlainText(value, { max: 160 }).toLowerCase())
    .pipe(z.email().max(160)),
  phone: usPhoneField(),
  serviceAddress: plainText(180, { min: 3 }),
  addressLine2: blankablePlainText(80),
  city: plainText(100, { min: 2 }),
  state: minnesotaStateField(),
  zip: minnesotaZipField(),
  propertyType: z.enum(propertyTypeValues),
  serviceNeeded: serviceNeededField(),
  urgency: z.enum(urgencyValues),
  message: plainText(4000, { min: 5, multiline: true }),
  currentIssue: optionalPlainText(500, { multiline: true }),
  bestContactTime: optionalPlainText(120),
  howHeard: howHeardField(),
  consent: z.boolean().refine((value) => value, "Consent is required."),
  companyWebsite: z
    .string()
    .transform((value) => sanitizePlainText(value, { max: 200 }))
    .optional()
    .or(z.literal("")),
  landingPage: optionalPlainText(600),
  referrer: optionalPlainText(600),
  utm_source: optionalPlainText(200),
  utm_medium: optionalPlainText(200),
  utm_campaign: optionalPlainText(200),
  utm_term: optionalPlainText(200),
  utm_content: optionalPlainText(200),
  gclid: optionalPlainText(300),
  gbraid: optionalPlainText(300),
  wbraid: optionalPlainText(300),
  turnstileToken: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(200),
});

export type ConsultationFormData = z.infer<typeof consultationFormSchema>;
export type ConsultationFormState = Omit<ConsultationFormData, "serviceNeeded" | "howHeard"> & {
  serviceNeeded: string[];
  howHeard: string;
};

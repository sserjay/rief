import { z } from "zod";

// Add-on
export const serviceAddOnSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),

  price: z.coerce.number().min(0, "Price cannot be negative"),
});

// Enquiry question
export const serviceEnquiryQuestionSchema = z.object({
  question: z.string().trim().min(1, "Question is required").max(500),

  isRequired: z.boolean().default(false),

  position: z.number().int().min(0).default(0),
});

// Service
export const serviceSchema = z.object({
  name: z.string().trim().min(1, "Service name is required").max(100),

  description: z.string().trim().max(2000).nullable().optional(),

  pricingModel: z.enum([
    "FIXED_PRICE",
    "STARTING_FROM",
    "HOURLY_RATE",
    "PER_UNIT",
  ]),

  rate: z.coerce.number().min(0, "Price cannot be negative"),

  duration: z.string().trim().max(100).nullable().optional(),

  isPublic: z.boolean().default(true),

  addOns: z.array(serviceAddOnSchema).default([]),

  enquiryQuestions: z.array(serviceEnquiryQuestionSchema).default([]),
});

export const updateServiceSchema = serviceSchema.partial();

export type ServiceInput = z.infer<typeof serviceSchema>;

export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;

export type ServiceAddOnInput = z.infer<typeof serviceAddOnSchema>;

export type ServiceEnquiryQuestionInput = z.infer<
  typeof serviceEnquiryQuestionSchema
>;

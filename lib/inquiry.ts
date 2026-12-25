import { z } from "zod";
import { services } from "../content/services.ts";

export const budgets = [
  "Not sure yet",
  "Small, starting out",
  "Medium, growing",
  "Large, established budget",
] as const;

export const statuses = ["New", "Contacted", "In progress", "Won", "Closed"] as const;
export type Status = (typeof statuses)[number];

export const OTHER_SERVICE = "Not sure yet";
const serviceTitles = [...services.map((s) => s.title), OTHER_SERVICE];

const line = (max: number) =>
  z.string().trim().max(max, `Keep this under ${max} characters.`).regex(/^[^\r\n]*$/, "Use a single line.");

export const inquirySchema = z.object({
  name: line(100).min(2, "Enter your full name."),
  company: line(120),
  email: line(200).pipe(z.email("Enter a valid email address, like name@company.com.")),
  phone: line(30).regex(/^$|^[+\d][\d\s().-]{5,}$/, "Enter a valid phone number, or leave this empty."),
  service: z.string().refine((v) => serviceTitles.includes(v), "Choose a service."),
  budget: z.enum(budgets, "Choose a budget range."),
  message: z
    .string().trim()
    .min(20, "Tell us a little more, at least 20 characters.")
    .max(4000, "Keep this under 4,000 characters."),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
export type Inquiry = InquiryInput & { id: string; createdAt: string; status: Status };

export type FieldErrors = Partial<Record<keyof InquiryInput, string>>;

export function parseInquiry(body: unknown): { data: InquiryInput } | { errors: FieldErrors } {
  const result = inquirySchema.safeParse(body);
  if (result.success) return { data: result.data };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof InquiryInput | undefined;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return { errors };
}

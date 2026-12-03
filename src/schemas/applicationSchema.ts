import { z } from "zod";

const now = new Date();

const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
  2,
  "0",
)}-${String(now.getDate()).padStart(2, "0")}`;

export const applicationSchema = z
  .object({
    company: z.string().min(1, "Enter the company name"),

    jobTitle: z.string().min(1, "Enter the job title"),

    location: z.string().min(1, "Enter a location or Remote"),

    dateApplied: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD"),

    status: z.enum(["Applied", "Interview", "Offer", "Rejected"]),

    salaryMin: z.string().regex(/^\d*$/, "Numbers only, no $ or commas"),

    salaryMax: z.string().regex(/^\d*$/, "Numbers only, no $ or commas"),

    interviewDate: z
      .string()
      .regex(/^$|^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD"),

    offerAmount: z.string().regex(/^\d*$/, "Numbers only"),

    contactEmail: z
      .string()
      .email("Enter a valid email, or leave it empty")
      .or(z.literal("")),

    notes: z.string().max(500, "Notes must be 500 characters or less"),
  })

  // Rule 1
  .refine((data) => data.dateApplied <= today, {
    path: ["dateApplied"],
    message: "Date applied cannot be in the future",
  })

  // Rule 2
  .refine(
    (data) =>
      !data.salaryMin ||
      !data.salaryMax ||
      Number(data.salaryMax) >= Number(data.salaryMin),
    {
      path: ["salaryMax"],
      message: "Maximum salary must be greater than or equal to minimum salary",
    },
  )

  // Rule 3
  .refine((data) => data.status !== "Interview" || data.interviewDate !== "", {
    path: ["interviewDate"],
    message: "Enter the interview date",
  })

  // Rule 4
  .refine(
    (data) =>
      data.interviewDate === "" || data.interviewDate >= data.dateApplied,
    {
      path: ["interviewDate"],
      message: "Interview date must be on or after the application date",
    },
  )

  // Rule 5
  .refine((data) => data.status !== "Offer" || data.offerAmount !== "", {
    path: ["offerAmount"],
    message: "Enter the offer amount",
  })

  // Rule 6
  .refine((data) => data.status === "Offer" || data.offerAmount === "", {
    path: ["offerAmount"],
    message: "Offer amount should only be entered when status is Offer",
  });

export type ApplicationFormData = z.infer<typeof applicationSchema>;

import { z } from "zod";

export const step1Schema = z.object({
  aadhaarNumber: z.string().regex(/^[0-9]{12}$/, "Aadhaar number must be 12 digits"),
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i, "Invalid PAN format").transform(v => v.toUpperCase()),
});

export const step2Schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  mobile: z.string().regex(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  email: z.string().email("Invalid email address"),
  socialCategory: z.enum(["general", "obc", "sc", "st"], { required_error: "Please select a category." }),
  gender: z.enum(["male", "female", "other"], { required_error: "Please select a gender." }),
  businessName: z.string().min(3, "Business name is required"),
  address: z.string().min(5, "Address is required"),
  pincode: z.string().regex(/^[0-9]{6}$/, "Pincode must be 6 digits"),
  city: z.string().min(1, "City is required, please provide a valid Pincode"),
  state: z.string().min(1, "State is required, please provide a valid Pincode"),
});

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;

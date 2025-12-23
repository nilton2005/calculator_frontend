export type StepId = "flight" | "projects" | "payment";

export interface FormData {
  origin: string;
  destination: string;
  aircraftType: "economy" | "business" | "first";
  projectType: "social" | "environmental" | null;
  email: string;
}

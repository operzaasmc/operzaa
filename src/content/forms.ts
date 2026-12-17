import type { Field } from "@/components/LeadForm";
import { industries } from "./industries";

const industryOptions = [...industries.map((i) => i.name), "Other"];

export const countryOptions = ["United Kingdom", "United States", "Canada", "Australia", "Ireland", "Other European country", "Other"];

export const contactFields: Field[] = [
  { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
  { name: "email", label: "Business email", type: "email", required: true, autoComplete: "email", placeholder: "name@company.com", half: true },
  { name: "company", label: "Company name", type: "text", required: true, autoComplete: "organization", half: true },
  { name: "website", label: "Website URL", type: "url", autoComplete: "url", placeholder: "yourcompany.com", half: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", placeholder: "+44 20 1234 5678", half: true, hint: "Include your country code." },
  { name: "industry", label: "Industry", type: "select", required: true, options: industryOptions, half: true },
  {
    name: "services",
    label: "Services required",
    type: "checkboxes",
    required: true,
    options: [
      "SEO & AI Search Optimization",
      "Paid ads & social media",
      "Sales & revenue operations",
      "Customer experience & operations",
      "AI & automation",
      "Not sure yet",
    ],
  },
  {
    name: "budget",
    label: "Monthly marketing budget",
    type: "select",
    required: true,
    options: ["Under $500", "$500 – $1,000", "$1,000 – $2,500", "$2,500 – $5,000", "$5,000 – $10,000", "$10,000+", "Not sure yet"],
  },
  { name: "message", label: "Message", type: "textarea", placeholder: "What are you trying to achieve, and what's getting in the way?" },
];

export const assessmentFields: Field[] = [
  { name: "website", label: "Website URL", type: "url", required: true, autoComplete: "url", placeholder: "yourcompany.com", half: true },
  { name: "company", label: "Business name", type: "text", required: true, autoComplete: "organization", half: true },
  { name: "industry", label: "Industry", type: "select", required: true, options: industryOptions, half: true },
  { name: "country", label: "Country", type: "select", required: true, options: countryOptions, half: true },
  { name: "email", label: "Business email", type: "email", required: true, autoComplete: "email", placeholder: "name@company.com" },
  {
    name: "objective",
    label: "Main growth objective",
    type: "select",
    required: true,
    options: [
      "Get more enquiries or leads",
      "Rank higher in Google",
      "Appear in AI search (ChatGPT, Perplexity, Google AI)",
      "Improve local / map visibility",
      "Fix technical website issues",
      "Outperform specific competitors",
      "Other",
    ],
  },
];

export const popupFields: Field[] = [
  { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Business email", type: "email", required: true, autoComplete: "email", placeholder: "name@company.com" },
  { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", placeholder: "+44 20 1234 5678" },
  { name: "company", label: "Company name", type: "text", required: true, autoComplete: "organization" },
];

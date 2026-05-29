export type InternshipField =
  | "Software Engineering"
  | "IT Support"
  | "Data & Analytics"
  | "Marketing"
  | "Cybersecurity"
  | "UI/UX Design"
  | "Finance"
  | "Operations";

export type InternshipMode = "Remote" | "Hybrid" | "On-site";
export type CompensationType = "Paid" | "Unpaid";
export type CmsInternshipStatus = "Published" | "Draft" | "Archived";
export type ApplicationStatus =
  | "Interested"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected";
export type CvTemplate = "classic" | "modern" | "impact";

export interface AuthUser {
  email: string;
  mode: "demo" | "supabase";
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  location: string;
  size: string;
  website: string;
  description: string;
  logoLetters: string;
  updatedAt?: string;
}

export interface InternshipListing {
  id: string;
  slug: string;
  title: string;
  companyId: string;
  company: string;
  location: string;
  country: string;
  mode: InternshipMode;
  compensation: CompensationType;
  field: InternshipField;
  duration: string;
  deadline: string;
  postedAt: string;
  summary: string;
  description: string;
  requirements: string[];
  preferredQualifications: string[];
  skills: string[];
  applicationUrl: string;
  targetGraduationYears: number[];
  featured?: boolean;
  status?: CmsInternshipStatus;
  updatedAt?: string;
}

export interface Profile {
  fullName: string;
  school: string;
  degree: string;
  graduationYear: number;
  preferredFields: InternshipField[];
  preferredLocation: string;
  phone?: string;
  hasCv: boolean;
  skills: string[];
  interests: string[];
  about?: string;
}

export interface TrackedApplication {
  id: string;
  internshipId?: string;
  title: string;
  company: string;
  location: string;
  status: ApplicationStatus;
  notes: string;
  appliedAt?: string;
  deadline?: string;
  followUpDate?: string;
  contactName?: string;
  contactEmail?: string;
  source: string;
  createdAt: string;
  lastUpdated: string;
}

export interface Reminder {
  id: string;
  label: string;
  date: string;
  type: "follow-up" | "deadline";
  relatedApplicationId?: string;
}

export interface ActivityItem {
  id: string;
  type: "save" | "apply" | "cv" | "profile" | "tracker";
  title: string;
  detail: string;
  timestamp: string;
}

export interface CvEducationItem {
  institution: string;
  qualification: string;
  dateRange: string;
  detail: string;
}

export interface CvProjectItem {
  title: string;
  role: string;
  detail: string;
  technologies: string;
}

export interface CvExperienceItem {
  company: string;
  role: string;
  dateRange: string;
  highlights: string;
}

export interface CvCertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface CvAchievementItem {
  title: string;
  detail: string;
}

export interface CvReferenceItem {
  name: string;
  role: string;
  contact: string;
}

export interface CvDocument {
  template: CvTemplate;
  personalDetails: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    links: string;
  };
  summary: string;
  education: CvEducationItem[];
  skills: string[];
  projects: CvProjectItem[];
  workExperience: CvExperienceItem[];
  certifications: CvCertificationItem[];
  achievements: CvAchievementItem[];
  references: CvReferenceItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
}

export interface LandingMetric {
  label: string;
  value: string;
}

export interface HowItWorksStep {
  title: string;
  description: string;
}

export interface LandingContent {
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  finalCtaEyebrow: string;
  finalCtaTitle: string;
  finalCtaDescription: string;
  metrics: LandingMetric[];
  howItWorksSteps: HowItWorksStep[];
  testimonials: Testimonial[];
}

export interface FinderFilters {
  query: string;
  location: string;
  field: string;
  compensation: string;
  mode: string;
  deadline: string;
}

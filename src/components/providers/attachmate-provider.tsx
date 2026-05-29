"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import {
  companies as defaultCompanies,
  defaultActivities,
  defaultApplications,
  defaultAuthUser,
  defaultCv,
  landingContent as defaultLandingContent,
  defaultProfile,
  defaultSavedInternshipIds,
  internshipListings as defaultInternshipListings,
} from "@/lib/demo-data";
import { slugify } from "@/lib/utils";
import type {
  ActivityItem,
  AuthUser,
  CmsInternshipStatus,
  Company,
  CvDocument,
  InternshipListing,
  LandingContent,
  Profile,
  TrackedApplication,
} from "@/types";

interface AddManualApplicationInput {
  title: string;
  company: string;
  location: string;
  deadline?: string;
  notes?: string;
  followUpDate?: string;
  contactName?: string;
  contactEmail?: string;
}

interface AttachmateContextValue {
  authUser: AuthUser | null;
  profile: Profile;
  internships: InternshipListing[];
  companies: Company[];
  landingContent: LandingContent;
  savedInternshipIds: string[];
  applications: TrackedApplication[];
  cv: CvDocument;
  activities: ActivityItem[];
  hydrated: boolean;
  setAuthUser: (authUser: AuthUser | null) => void;
  updateProfile: (profile: Profile) => void;
  upsertInternship: (internship: InternshipListing) => void;
  setInternshipStatus: (
    internshipId: string,
    status: CmsInternshipStatus,
  ) => void;
  duplicateInternship: (internshipId: string) => void;
  upsertCompany: (company: Company) => void;
  updateLandingContent: (content: LandingContent) => void;
  toggleSavedInternship: (internshipId: string) => void;
  trackInternship: (internship: InternshipListing) => void;
  updateApplication: (
    applicationId: string,
    patch: Partial<TrackedApplication>,
  ) => void;
  moveApplication: (applicationId: string, status: TrackedApplication["status"]) => void;
  addManualApplication: (input: AddManualApplicationInput) => void;
  updateCv: (cv: CvDocument) => void;
}

const AttachmateContext = createContext<AttachmateContextValue | null>(null);

const storageKeys = {
  authUser: "attachmate.authUser",
  profile: "attachmate.profile",
  internships: "attachmate.cms.internships",
  companies: "attachmate.cms.companies",
  landingContent: "attachmate.cms.landingContent",
  savedInternshipIds: "attachmate.savedInternshipIds",
  applications: "attachmate.applications",
  cv: "attachmate.cv",
  activities: "attachmate.activities",
};

function readStorage<T>(key: string, fallback: T) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function createActivity(activity: Omit<ActivityItem, "id" | "timestamp">): ActivityItem {
  return {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    ...activity,
  };
}

function normalizeInternship(listing: InternshipListing): InternshipListing {
  return {
    ...listing,
    status: listing.status ?? "Published",
    updatedAt: listing.updatedAt ?? listing.postedAt,
  };
}

function normalizeCompany(company: Company): Company {
  return {
    ...company,
    updatedAt: company.updatedAt ?? new Date().toISOString(),
  };
}

function createId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

export function AttachmateProvider({ children }: { children: ReactNode }) {
  const hasMounted = useRef(false);
  const [authUser, setAuthUser] = useState<AuthUser | null>(() =>
    readStorage(storageKeys.authUser, defaultAuthUser),
  );
  const [profile, setProfile] = useState<Profile>(() =>
    readStorage(storageKeys.profile, defaultProfile),
  );
  const [internships, setInternships] = useState<InternshipListing[]>(() =>
    readStorage(
      storageKeys.internships,
      defaultInternshipListings.map(normalizeInternship),
    ),
  );
  const [companies, setCompanies] = useState<Company[]>(() =>
    readStorage(storageKeys.companies, defaultCompanies.map(normalizeCompany)),
  );
  const [landingContent, setLandingContent] = useState<LandingContent>(() =>
    readStorage(storageKeys.landingContent, defaultLandingContent),
  );
  const [savedInternshipIds, setSavedInternshipIds] = useState<string[]>(() =>
    readStorage(storageKeys.savedInternshipIds, defaultSavedInternshipIds),
  );
  const [applications, setApplications] = useState<TrackedApplication[]>(() =>
    readStorage(storageKeys.applications, defaultApplications),
  );
  const [cv, setCv] = useState<CvDocument>(() =>
    readStorage(storageKeys.cv, defaultCv),
  );
  const [activities, setActivities] = useState<ActivityItem[]>(() =>
    readStorage(storageKeys.activities, defaultActivities),
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    window.localStorage.setItem(storageKeys.authUser, JSON.stringify(authUser));
    window.localStorage.setItem(storageKeys.profile, JSON.stringify(profile));
    window.localStorage.setItem(
      storageKeys.internships,
      JSON.stringify(internships),
    );
    window.localStorage.setItem(storageKeys.companies, JSON.stringify(companies));
    window.localStorage.setItem(
      storageKeys.landingContent,
      JSON.stringify(landingContent),
    );
    window.localStorage.setItem(
      storageKeys.savedInternshipIds,
      JSON.stringify(savedInternshipIds),
    );
    window.localStorage.setItem(
      storageKeys.applications,
      JSON.stringify(applications),
    );
    window.localStorage.setItem(storageKeys.cv, JSON.stringify(cv));
    window.localStorage.setItem(storageKeys.activities, JSON.stringify(activities));
  }, [
    activities,
    applications,
    authUser,
    companies,
    cv,
    internships,
    landingContent,
    profile,
    savedInternshipIds,
  ]);

  function addActivity(activity: Omit<ActivityItem, "id" | "timestamp">) {
    setActivities((current) => [createActivity(activity), ...current].slice(0, 12));
  }

  function updateProfile(nextProfile: Profile) {
    setProfile(nextProfile);
    addActivity({
      type: "profile",
      title: "Profile preferences updated",
      detail: "Your dashboard recommendations now reflect your latest preferences.",
    });
    toast.success("Profile saved");
  }

  function upsertInternship(nextInternship: InternshipListing) {
    const now = new Date().toISOString();
    const normalized = normalizeInternship({
      ...nextInternship,
      status: nextInternship.status ?? "Draft",
      updatedAt: now,
    });

    setInternships((current) => {
      const exists = current.some((internship) => internship.id === normalized.id);

      if (exists) {
        return current.map((internship) =>
          internship.id === normalized.id ? normalized : internship,
        );
      }

      return [normalized, ...current];
    });

    toast.success(
      nextInternship.status === "Published"
        ? "Internship published"
        : "Internship saved",
    );
  }

  function setInternshipStatus(
    internshipId: string,
    status: CmsInternshipStatus,
  ) {
    setInternships((current) =>
      current.map((internship) =>
        internship.id === internshipId
          ? {
              ...internship,
              status,
              updatedAt: new Date().toISOString(),
            }
          : internship,
      ),
    );

    toast.success(`Internship moved to ${status.toLowerCase()}`);
  }

  function duplicateInternship(internshipId: string) {
    const existing = internships.find((internship) => internship.id === internshipId);

    if (!existing) {
      return;
    }

    const now = new Date().toISOString();
    const postedAt = now.slice(0, 10);
    const duplicateTitle = `${existing.title} Copy`;
    const duplicate: InternshipListing = {
      ...existing,
      id: createId("internship"),
      title: duplicateTitle,
      slug: `${slugify(duplicateTitle)}-${crypto.randomUUID().slice(0, 4)}`,
      featured: false,
      status: "Draft",
      postedAt,
      updatedAt: now,
    };

    setInternships((current) => [duplicate, ...current]);
    toast.success("Draft duplicated");
  }

  function upsertCompany(nextCompany: Company) {
    const now = new Date().toISOString();
    const normalized = normalizeCompany({
      ...nextCompany,
      updatedAt: now,
    });

    setCompanies((current) => {
      const exists = current.some((company) => company.id === normalized.id);

      if (exists) {
        return current.map((company) =>
          company.id === normalized.id ? normalized : company,
        );
      }

      return [normalized, ...current];
    });

    setInternships((current) =>
      current.map((internship) =>
        internship.companyId === normalized.id
          ? {
              ...internship,
              company: normalized.name,
              updatedAt: now,
            }
          : internship,
      ),
    );

    toast.success("Company saved");
  }

  function updateLandingContent(nextContent: LandingContent) {
    setLandingContent(nextContent);
    toast.success("Landing content updated");
  }

  function toggleSavedInternship(internshipId: string) {
    const internship = internships.find((item) => item.id === internshipId);

    setSavedInternshipIds((current) => {
      const isSaved = current.includes(internshipId);
      const next = isSaved
        ? current.filter((item) => item !== internshipId)
        : [...current, internshipId];

      if (internship) {
        addActivity({
          type: "save",
          title: isSaved ? "Internship removed from saved" : "Internship saved",
          detail: `${internship.title} at ${internship.company}`,
        });
        toast.success(
          isSaved ? "Removed from saved internships" : "Saved for later",
        );
      }

      return next;
    });
  }

  function trackInternship(internship: InternshipListing) {
    setApplications((current) => {
      const existing = current.find((item) => item.internshipId === internship.id);

      if (existing) {
        toast.message("This internship is already in your tracker");
        return current;
      }

      const nextApplication: TrackedApplication = {
        id: crypto.randomUUID(),
        internshipId: internship.id,
        title: internship.title,
        company: internship.company,
        location: internship.location,
        status: "Interested",
        notes: "Saved from internships explorer. Tailor CV before applying.",
        deadline: internship.deadline,
        followUpDate: internship.deadline,
        source: "Internship finder",
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
      };

      addActivity({
        type: "tracker",
        title: "Added internship to tracker",
        detail: `${internship.title} at ${internship.company}`,
      });
      toast.success("Added to application tracker");

      return [nextApplication, ...current];
    });
  }

  function updateApplication(
    applicationId: string,
    patch: Partial<TrackedApplication>,
  ) {
    setApplications((current) =>
      current.map((application) =>
        application.id === applicationId
          ? {
              ...application,
              ...patch,
              lastUpdated: new Date().toISOString(),
            }
          : application,
      ),
    );
  }

  function moveApplication(
    applicationId: string,
    status: TrackedApplication["status"],
  ) {
    const existing = applications.find((application) => application.id === applicationId);

    setApplications((current) =>
      current.map((application) =>
        application.id === applicationId
          ? {
              ...application,
              status,
              lastUpdated: new Date().toISOString(),
            }
          : application,
      ),
    );

    if (existing) {
      addActivity({
        type: "tracker",
        title: `${existing.title} moved to ${status}`,
        detail: `${existing.company} application updated in your tracker.`,
      });
      toast.success(`Status updated to ${status}`);
    }
  }

  function addManualApplication(input: AddManualApplicationInput) {
    const nextApplication: TrackedApplication = {
      id: crypto.randomUUID(),
      title: input.title,
      company: input.company,
      location: input.location,
      status: "Interested",
      notes: input.notes ?? "",
      deadline: input.deadline,
      followUpDate: input.followUpDate,
      contactName: input.contactName,
      contactEmail: input.contactEmail,
      source: "Manual entry",
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };

    setApplications((current) => [nextApplication, ...current]);
    addActivity({
      type: "tracker",
      title: "Manual application added",
      detail: `${input.title} at ${input.company}`,
    });
    toast.success("Application added");
  }

  function updateCv(nextCv: CvDocument) {
    setCv(nextCv);
    addActivity({
      type: "cv",
      title: "CV draft updated",
      detail: "Your latest changes have been saved to the builder.",
    });
    toast.success("CV draft saved");
  }

  const value = {
    authUser,
    profile,
    internships,
    companies,
    landingContent,
    savedInternshipIds,
    applications,
    cv,
    activities,
    hydrated: true,
    setAuthUser,
    updateProfile,
    upsertInternship,
    setInternshipStatus,
    duplicateInternship,
    upsertCompany,
    updateLandingContent,
    toggleSavedInternship,
    trackInternship,
    updateApplication,
    moveApplication,
    addManualApplication,
    updateCv,
  };

  return (
    <AttachmateContext.Provider value={value}>
      {children}
    </AttachmateContext.Provider>
  );
}

export function useAttachmate() {
  const context = useContext(AttachmateContext);

  if (!context) {
    throw new Error("useAttachmate must be used within AttachmateProvider");
  }

  return context;
}

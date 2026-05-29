import { internshipListings } from "@/lib/demo-data";
import type { FinderFilters, InternshipListing, Profile } from "@/types";

export function scoreInternshipForProfile(
  internship: InternshipListing,
  profile: Profile,
) {
  let score = 0;

  if (profile.preferredFields.includes(internship.field)) {
    score += 5;
  }

  if (
    internship.location === profile.preferredLocation ||
    internship.mode === "Remote" ||
    profile.preferredLocation === "Remote"
  ) {
    score += 3;
  }

  if (internship.targetGraduationYears.includes(profile.graduationYear)) {
    score += 2;
  }

  const skillMatches = internship.skills.filter((skill) =>
    profile.skills.some((profileSkill) =>
      profileSkill.toLowerCase().includes(skill.toLowerCase()),
    ),
  );

  score += Math.min(skillMatches.length, 4);

  return score;
}

export function getRecommendedInternships(
  profile: Profile,
  internships: InternshipListing[] = internshipListings,
  limit = 4,
) {
  return [...internships]
    .sort(
      (left, right) =>
        scoreInternshipForProfile(right, profile) -
        scoreInternshipForProfile(left, profile),
    )
    .slice(0, limit);
}

export function filterInternships(
  internships: InternshipListing[],
  filters: FinderFilters,
) {
  return internships.filter((internship) => {
    const query = filters.query.trim().toLowerCase();
    const textMatches =
      query.length === 0 ||
      [
        internship.title,
        internship.company,
        internship.location,
        internship.field,
        internship.summary,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

    const locationMatches =
      filters.location === "All locations" ||
      filters.location.length === 0 ||
      internship.location === filters.location;

    const fieldMatches =
      filters.field === "All fields" ||
      filters.field.length === 0 ||
      internship.field === filters.field;

    const compensationMatches =
      filters.compensation === "Any pay" ||
      filters.compensation.length === 0 ||
      internship.compensation === filters.compensation;

    const modeMatches =
      filters.mode === "Any mode" ||
      filters.mode.length === 0 ||
      internship.mode === filters.mode;

    const deadlineMatches =
      filters.deadline === "Any deadline" ||
      filters.deadline.length === 0 ||
      (filters.deadline === "Closing in 7 days"
        ? new Date(internship.deadline).getTime() - Date.now() <
          1000 * 60 * 60 * 24 * 7
        : filters.deadline === "Closing this month"
          ? new Date(internship.deadline).getMonth() === new Date().getMonth()
          : true);

    return (
      textMatches &&
      locationMatches &&
      fieldMatches &&
      compensationMatches &&
      modeMatches &&
      deadlineMatches
    );
  });
}

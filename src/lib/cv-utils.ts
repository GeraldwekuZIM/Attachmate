import type { CvDocument } from "@/types";

function scoreBoolean(condition: boolean, weight: number) {
  return condition ? weight : 0;
}

export function getCvCompletionScore(cv: CvDocument) {
  const score =
    scoreBoolean(cv.personalDetails.fullName.length > 2, 10) +
    scoreBoolean(cv.personalDetails.email.length > 4, 8) +
    scoreBoolean(cv.personalDetails.phone.length > 5, 6) +
    scoreBoolean(cv.summary.trim().split(/\s+/).length >= 20, 16) +
    scoreBoolean(cv.education.length > 0, 12) +
    scoreBoolean(cv.skills.length >= 5, 14) +
    scoreBoolean(cv.projects.length > 0, 12) +
    scoreBoolean(cv.workExperience.length > 0, 10) +
    scoreBoolean(cv.certifications.length > 0, 6) +
    scoreBoolean(cv.achievements.length > 0, 6);

  return Math.min(score, 100);
}

export function getCvSuggestions(cv: CvDocument) {
  const suggestions: string[] = [];

  if (cv.summary.trim().split(/\s+/).length < 20) {
    suggestions.push("Strengthen the summary so it quickly communicates your focus, value, and direction.");
  }

  if (cv.skills.length < 5) {
    suggestions.push("Add more relevant skills to reflect your technical stack and practical strengths.");
  }

  if (cv.projects.length === 0) {
    suggestions.push("Include at least one project to show evidence of initiative and hands-on ability.");
  }

  if (cv.workExperience.length === 0) {
    suggestions.push("Work experience is missing. Add volunteering, leadership, or campus roles if you have no formal job history yet.");
  }

  const hasActionVerb = cv.workExperience.some((item) =>
    /built|led|improved|created|delivered|supported|coordinated/i.test(
      item.highlights,
    ),
  );

  if (!hasActionVerb) {
    suggestions.push("Use stronger action verbs like built, led, improved, coordinated, or delivered.");
  }

  if (cv.references.length === 0) {
    suggestions.push("References are optional, but adding one can help your CV feel more complete for internship applications.");
  }

  return suggestions;
}

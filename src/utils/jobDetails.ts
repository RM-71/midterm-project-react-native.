const cleanHtmlText = (text: string) =>
  text
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

const splitIntoBullets = (text: string) =>
  text
    .split(/(?:\u2022|\n|;|\.\s+)/)
    .map((item) => item.trim())
    .filter((item) => item.length > 10)
    .slice(0, 6);

export const getWorkModel = (text: string) => {
  const lower = text.toLowerCase();
  if (lower.includes("hybrid")) return "Hybrid";
  if (lower.includes("remote")) return "Remote";
  if (lower.includes("on-site") || lower.includes("onsite")) return "On-site";
  return "Not specified";
};

export const getSeniority = (title: string, text: string) => {
  const lower = `${title} ${text}`.toLowerCase();
  if (lower.includes("principal")) return "Principal";
  if (lower.includes("lead")) return "Lead";
  if (lower.includes("senior")) return "Senior";
  if (lower.includes("mid")) return "Mid-level";
  if (lower.includes("junior")) return "Junior";
  if (lower.includes("intern")) return "Intern";
  return "Not specified";
};

export const extractSkills = (tags?: string[]) =>
  Array.isArray(tags) && tags.length > 0
    ? tags.filter((tag) => typeof tag === "string").slice(0, 8)
    : ["General"];

export const buildJobSections = (rawText: string) => {
  const cleaned = cleanHtmlText(rawText || "");
  const lower = cleaned.toLowerCase();

  const reqIdx = lower.search(/\brequirements?\b/);
  const benIdx = lower.search(/\bbenefits?\b/);

  const descSegment =
    reqIdx >= 0 ? cleaned.slice(0, reqIdx) : benIdx >= 0 ? cleaned.slice(0, benIdx) : cleaned;
  const reqSegment =
    reqIdx >= 0
      ? cleaned.slice(reqIdx + "requirements".length, benIdx >= 0 ? benIdx : undefined)
      : "";
  const benSegment = benIdx >= 0 ? cleaned.slice(benIdx + "benefits".length) : "";

  const description = descSegment.replace(/\bdescription\b:?/i, "").trim() || "Not specified.";
  const requirements = splitIntoBullets(reqSegment);
  const benefits = splitIntoBullets(benSegment);

  return {
    description,
    requirements:
      requirements.length > 0 ? requirements : ["Not clearly stated in the posting."],
    benefits: benefits.length > 0 ? benefits : ["Not clearly stated in the posting."],
    raw: cleaned,
  };
};

import { portfolio } from "@/data/portfolio";

export const siteUrl = `https://${portfolio.siteName}`;

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized === "/" ? "" : normalized}`;
}

export function sameAsLinks() {
  return portfolio.socials
    .filter((s) => s.icon !== "email")
    .map((s) => s.href);
}

/** JSON-LD for search engines and AI answer engines */
export function buildJsonLd() {
  const skills = portfolio.skillGroups.flatMap((g) => g.skills);
  const alumni = portfolio.education.find((e) => e.id === "djsce");

  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: portfolio.name,
    url: siteUrl,
    image: absoluteUrl("/profile.jpg"),
    email: portfolio.email,
    jobTitle: "Software Engineer",
    description: portfolio.seoDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: portfolio.location,
      addressCountry: "IN",
    },
    worksFor: {
      "@type": "Organization",
      name: "Veefin",
    },
    alumniOf: alumni
      ? {
          "@type": "CollegeOrUniversity",
          name: alumni.school,
        }
      : undefined,
    knowsAbout: [
      "FinTech",
      "Trade Finance",
      "Spring Boot",
      "Java",
      "Angular",
      "Flutter",
      "Kafka",
      "Artificial Intelligence",
      "Machine Learning",
      "Software Engineering",
      "Multi-tenant platforms",
      ...skills.slice(0, 24),
    ],
    sameAs: sameAsLinks(),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: portfolio.siteName,
    description: portfolio.seoDescription,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteUrl}/#person` },
  };

  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: `${portfolio.name} — Software Engineer · FinTech · AI/ML`,
    description: portfolio.seoDescription,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#person` },
    mainEntity: { "@id": `${siteUrl}/#person` },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [person, website, profilePage],
  };
}

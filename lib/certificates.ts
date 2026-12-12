export type Certificate = {
  slug: string;
  title: string;
  image?: string;
  issuer: string;
  issuedAt: string;
  credentialId?: string;
  verificationUrl?: string;
  skills: string[];
};

export const CERTIFICATES: Certificate[] = [
  {
    slug: "aws-simulearn-ai-practitioner",
    title: "AWS SimuLearn - AI Practitioner",
    image: "/certificates/aws.png",
    issuer: "AWS",
    issuedAt: "2026-08",
    credentialId: "1254c9c4-8e7e-45c7-bc3c-cfec5ed87b35",
    verificationUrl:
      "https://www.credly.com/earner/earned/badge/1254c9c4-8e7e-45c7-bc3c-cfec5ed87b35",
    skills: ["AI", "Machine Learning", "AWS"],
  },
  {
    slug: "front-end-web-development",
    title: "Front-End Web Development",
    image: "/certificates/frontend.png",
    issuer: "IBM",
    issuedAt: "2026-08",
    credentialId: "ec4a115f-c58d-4213-9906-5fb99c27a5ab",
    verificationUrl:
      "https://www.credly.com/earner/earned/badge/ec4a115f-c58d-4213-9906-5fb99c27a5ab",
    skills: ["Testing", "Deployment", "DevOps"],
  },
  {
    slug: "integration-of-databases",
    title: "Integration of Databases",
    image: "/certificates/database.png",
    issuer: "IBM",
    issuedAt: "2026-08",
    credentialId: "e0af506a-aa04-4423-a257-4496936ecc29",
    verificationUrl:
      "https://www.credly.com/earner/earned/badge/e0af506a-aa04-4423-a257-4496936ecc29",
    skills: ["Databases", "SQL", "Data Integration"],
  },
  {
    slug: "back-end-development",
    title: "Back-End Development",
    image: "/certificates/Backend.png",
    issuer: "IBM",
    issuedAt: "2026-08",
    credentialId: "4f997a0e-389c-4b58-b95d-a3638d5eaf21",
    verificationUrl:
      "https://www.credly.com/earner/earned/badge/4f997a0e-389c-4b58-b95d-a3638d5eaf21",
    skills: ["Backend", "Node.js", "APIs"],
  },
];

export const ALL_CERTIFICATE_SLUGS: string[] = CERTIFICATES.map(
  (cert) => cert.slug,
);

const LEGACY_CERTIFICATE_SLUGS: Record<string, string> = {
  "AWS SimuLearn - AI Practitioner": "aws-simulearn-ai-practitioner",
  "Front-End Web Development": "front-end-web-development",
  "Integration of Databases": "integration-of-databases",
  "Back-End Development": "back-end-development",
};

export function getCertificateBySlug(slug: string): Certificate | undefined {
  const canonicalSlug = LEGACY_CERTIFICATE_SLUGS[slug] ?? slug;
  return CERTIFICATES.find((cert) => cert.slug === canonicalSlug);
}

export function getOtherCertificates(currentSlug: string): Certificate[] {
  return CERTIFICATES.filter((cert) => cert.slug !== currentSlug);
}

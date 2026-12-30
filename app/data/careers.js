/** Open roles. The careers pages and the apply API read from here. */
export function getJobById(jobId) {
  return OPPORTUNITIES.find((job) => job.id === jobId) ?? null;
}

export const OPPORTUNITIES = [
  {
    id: "SDT-ENG-001",
    title: "Senior Product Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description:
      "Lead end-to-end product engineering for client platforms—from architecture and implementation to production deployment.",
  },
  {
    id: "SDT-ENG-002",
    title: "Cloud Infrastructure Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description:
      "Design and operate cloud-native infrastructure on AWS/GCP with Kubernetes, Terraform, and observability best practices.",
  },
  {
    id: "SDT-ENG-003",
    title: "AI Solutions Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description:
      "Build production AI systems—LLM pipelines, intelligent automation, and data products for enterprise clients.",
  },
  {
    id: "SDT-INT-001",
    title: "Product Engineering Intern",
    department: "Engineering",
    location: "Remote",
    type: "Internship",
    description:
      "Work alongside senior engineers on real client products. Ideal for students passionate about software and product thinking.",
  },
  {
    id: "SDT-INT-002",
    title: "AI/ML Engineering Intern",
    department: "Engineering",
    location: "Remote",
    type: "Internship",
    description:
      "Support the design and deployment of AI features, data pipelines, and automation workflows in production environments.",
  },
  {
    id: "SDT-INT-003",
    title: "UI/UX Design Intern",
    department: "Design",
    location: "Remote",
    type: "Internship",
    description:
      "Craft premium product experiences for SaaS and enterprise platforms in close collaboration with engineering teams.",
  },
  {
    id: "SDT-INT-004",
    title: "Growth Marketing Intern",
    department: "Business",
    location: "Remote",
    type: "Internship",
    description:
      "Help scale ScaleDesk's brand through content, campaigns, and go-to-market initiatives for a technical audience.",
  },
  {
    id: "SDT-INT-005",
    title: "Business Strategy Intern",
    department: "Business",
    location: "Remote",
    type: "Internship",
    description:
      "Support client discovery, market research, and strategic initiatives across product engineering engagements.",
  },
  {
    id: "SDT-INT-006",
    title: "Product Operations Intern",
    department: "Business",
    location: "Remote",
    type: "Internship",
    description:
      "Coordinate delivery workflows, documentation, and cross-functional operations for active engineering projects.",
  },
];

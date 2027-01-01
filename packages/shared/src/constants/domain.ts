/**
 * Core platform constants aligned with KING_VIRTUOUS_PROJECT_CONTEXT.md.
 */

export const BUSINESS_TIMEZONE = "Africa/Lagos" as const;
export const DEFAULT_REPORTING_CURRENCY = "USD" as const;

export const ENQUIRY_STATUSES = [
  "new",
  "reviewing",
  "contacted",
  "proposal_sent",
  "won",
  "lost",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const PROJECT_STATUSES = [
  "planning",
  "in_progress",
  "on_hold",
  "completed",
  "cancelled",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROPOSAL_STATUSES = [
  "draft",
  "sent",
  "viewed",
  "accepted",
  "rejected",
  "expired",
] as const;

export type ProposalStatus = (typeof PROPOSAL_STATUSES)[number];

export const SERVICE_GROUPS = [
  "business_websites",
  "ecommerce",
  "web_applications",
  "educational_platforms",
  "website_improvement",
] as const;

export type ServiceGroup = (typeof SERVICE_GROUPS)[number];

export const BLOG_CATEGORIES = [
  "development_tutorials",
  "project_breakdowns",
  "design_ui_ux",
  "software_engineering",
  "personal_learning",
  "industry_opinions",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

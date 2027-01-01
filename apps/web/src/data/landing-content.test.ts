import { describe, expect, it } from "vitest";
import { BLOG_CATEGORIES, SERVICE_GROUPS } from "@king-virtuous/shared";
import {
  INSIGHT_CATEGORIES,
  NAV_ITEMS,
  OWNER_PROFILE,
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  SERVICE_OFFERINGS,
} from "./landing-content.js";

describe("landing page content integrity", () => {
  it("includes all confirmed navbar destinations", () => {
    expect(NAV_ITEMS.map((item) => item.label)).toEqual([
      "Work",
      "About",
      "Services",
      "Insights",
      "Contact",
    ]);
  });

  it("exposes exactly the 5 confirmed service groups without graphic design as a standalone service", () => {
    expect(SERVICE_OFFERINGS.map((s) => s.id)).toEqual([...SERVICE_GROUPS]);
    expect(SERVICE_OFFERINGS).toHaveLength(5);
  });

  it("exposes all 6 planned blog categories", () => {
    expect(INSIGHT_CATEGORIES.map((c) => c.id)).toEqual([...BLOG_CATEGORIES]);
    expect(INSIGHT_CATEGORIES).toHaveLength(6);
  });

  it("contains valid project and social URLs", () => {
    for (const project of PORTFOLIO_PROJECTS) {
      expect(project.liveUrl.startsWith("https://")).toBe(true);
    }
    for (const social of OWNER_PROFILE.socials) {
      expect(social.href.startsWith("https://")).toBe(true);
    }
  });

  it("keeps the selected projects while excluding removed and graphic-design work", () => {
    expect(PORTFOLIO_PROJECTS.map((project) => project.id)).toEqual([
      "elevaro",
      "snaphire-ai",
      "nigeria-university-guide",
      "movie-watchlist",
    ]);
    expect(PORTFOLIO_FILTERS.map((filter) => filter.id)).not.toContain("design_brand");
  });
});

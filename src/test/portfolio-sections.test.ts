import { describe, expect, it } from "vitest";
import { categories, projects } from "@/pages/Portfolio";

describe("portfolio sections", () => {
  it("provides only Projects and Sewing", () => {
    expect(categories).toEqual([
      { id: "projects", name: "Projects" },
      { id: "sewing", name: "Sewing" },
    ]);
    expect([...new Set(projects.map((project) => project.category))].sort()).toEqual(["projects", "sewing"]);
  });
});

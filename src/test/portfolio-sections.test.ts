import { describe, expect, it } from "vitest";
import { categories, projects } from "@/pages/Portfolio";

describe("portfolio sections", () => {
  it("provides only Projects and Sewing", () => {
    expect(categories).toEqual([
      { id: "projects", name: "Projects" },
      { id: "sewing", name: "Sewing" },
    ]);
    expect(projects.every((project) => categories.some((category) => category.id === project.category))).toBe(true);
  });
  it("keeps the Projects section empty", () => {
    expect(projects.filter((project) => project.category === "projects")).toEqual([]);
  });

  it("retains all six Sewing collections", () => {
    expect(projects.map((project) => project.id)).toEqual([
      "non-textile-project", "bandhani-lehenga", "geometric-garment",
      "contemporary-top", "flared-skirt", "block-print-dress",
    ]);
  });
});

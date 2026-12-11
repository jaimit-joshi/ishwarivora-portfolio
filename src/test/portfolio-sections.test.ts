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
  it("includes all four uploaded PDFs with every page in order", () => {
    const uploadedProjects = projects.filter((project) => project.category === "projects");
    expect(uploadedProjects.map((project) => [project.id, project.images.length])).toEqual([
      ["safar", 12], ["bridal", 6], ["hive-colony", 7], ["levis-final", 14],
    ]);
    for (const project of uploadedProjects) {
      expect(project.coverImage).toBe(project.images[0]);
      project.images.forEach((image, index) => {
        expect(image.endsWith(`/${project.id}-page-${index + 1}.jpg`)).toBe(true);
      });
    }
  });

  it("retains all six Sewing collections", () => {
    expect(projects.filter((project) => project.category === "sewing").map((project) => project.id)).toEqual([
      "non-textile-project", "bandhani-lehenga", "geometric-garment",
      "contemporary-top", "flared-skirt", "block-print-dress",
    ]);
  });
});

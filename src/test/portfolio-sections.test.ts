import { describe, expect, it } from "vitest";
import { categories, imageLinks, projects } from "@/pages/Portfolio";

describe("portfolio sections", () => {
  it("provides only Projects and Sewing", () => {
    expect(categories).toEqual([
      { id: "projects", name: "Projects" },
      { id: "sewing", name: "Sewing" },
    ]);
    expect(projects.every((project) => categories.some((category) => category.id === project.category))).toBe(true);
  });
  it("includes all five uploaded PDFs with every page in order", () => {
    const uploadedProjects = projects.filter((project) => project.category === "projects" && project.id !== "non-textile-project");
    expect(uploadedProjects.map((project) => [project.id, project.images.length])).toEqual([
      ["safar", 12], ["bridal", 6], ["hive-colony", 6], ["levis-final", 13],
      ["texture-mapping", 5],
    ]);
    for (const project of uploadedProjects) {
      expect(project.coverImage).toBe(project.images[0]);
      project.images.forEach((image, index) => {
        expect(image.endsWith(`/${project.id}-page-${index + 1}.jpg`)).toBe(true);
      });
    }
  });

  it("replaces Animal Prints with all five Texture Mapping pages", () => {
    expect(projects.some((project) => project.id === "animal-print-pdf")).toBe(false);
    const replacement = projects.find((project) => project.id === "texture-mapping");
    expect(replacement?.images).toHaveLength(5);
    expect(replacement?.category).toBe("projects");
  });

  it("places The Non-Textile Project last in Projects with all three images", () => {
    const projectEntries = projects.filter((project) => project.category === "projects");
    expect(projectEntries.map((project) => project.id)).toEqual([
      "safar", "bridal", "hive-colony", "levis-final", "texture-mapping", "non-textile-project",
    ]);
    expect(projectEntries.at(-1)?.images).toHaveLength(3);
  });

  it("removes Bandhani Lehenga and retains the remaining four Sewing collections", () => {
    expect(projects.some((project) => project.id === "bandhani-lehenga")).toBe(false);
    expect(projects.filter((project) => project.category === "sewing").map((project) => project.id)).toEqual([
      "geometric-garment",
      "contemporary-top", "flared-skirt", "block-print-dress",
    ]);
  });

  it("links only page 13 of the Levis collection to the two tech pack files", () => {
    const levis = projects.find((project) => project.id === "levis-final");
    expect(Object.keys(imageLinks)).toEqual([levis?.images[12]]);
    expect(imageLinks[levis!.images[12]].map((link) => [link.label, link.href])).toEqual([
      ["Open Jeans tech pack file", "https://drive.google.com/file/d/1PvAQDgpG9yGHHUwLPcweoGFEtrCLnDIp/view?usp=sharing"],
      ["Open Jacket tech pack file", "https://drive.google.com/file/d/1XVguqeYCar28QNbCQoLpmE2s4QA-lXrK/view?usp=sharing"],
    ]);
  });
});

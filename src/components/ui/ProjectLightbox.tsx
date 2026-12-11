import { useState, useEffect, useCallback } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ImageLinkArea {
  href: string;
  label: string;
  /** Position and size as percentages of the rendered image. */
  left: number;
  top: number;
  width: number;
  height: number;
}

interface ProjectLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  projectTitle: string;
  initialIndex?: number;
  /** Clickable areas for specific pages, keyed by image URL. */
  imageLinks?: Record<string, ImageLinkArea[]>;
}

const ProjectLightbox = ({
  isOpen,
  onClose,
  images,
  projectTitle,
  initialIndex = 0,
  imageLinks,
}: ProjectLightboxProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, isOpen]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, goToPrevious, goToNext, onClose]);

  if (!images.length) return null;

  const currentLinks = imageLinks?.[images[currentIndex]];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[95vw] max-h-[95vh] w-full h-full p-0 border-0 bg-background/95 backdrop-blur-sm overflow-hidden">
        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close lightbox"
        >
          <X className="w-6 h-6" />
        </Button>

        {/* Project title and counter */}
        <div className="absolute top-6 left-6 right-20 z-50">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground font-body mb-1">
            {projectTitle}
          </p>
          <p className="text-xs tracking-[0.15em] text-muted-foreground font-body">
            {currentIndex + 1} / {images.length}
          </p>
        </div>

        {/* Main image container */}
        <div className="flex items-center justify-center w-full h-full p-4 md:px-16 md:py-20">
          {currentLinks?.length ? (
            // Wrapper shrinks to the rendered image so percentage link areas line up with it.
            <div className="relative max-w-full">
              <img
                src={images[currentIndex]}
                alt={`${projectTitle} - Image ${currentIndex + 1}`}
                className="block max-w-full max-h-[calc(100vh-180px)] w-auto h-auto object-contain transition-opacity duration-300"
              />
              {currentLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute z-10 block cursor-pointer"
                  style={{
                    left: `${link.left}%`,
                    top: `${link.top}%`,
                    width: `${link.width}%`,
                    height: `${link.height}%`,
                  }}
                />
              ))}
            </div>
          ) : (
            <img
              src={images[currentIndex]}
              alt={`${projectTitle} - Image ${currentIndex + 1}`}
              className="max-w-full max-h-[calc(100vh-180px)] w-auto h-auto object-contain transition-opacity duration-300"
            />
          )}
        </div>

        {/* Navigation arrows */}
        {images.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-muted-foreground hover:text-foreground transition-colors group"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-muted-foreground hover:text-foreground transition-colors group"
              aria-label="Next image"
            >
              <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
            </Button>
          </>
        )}

        {/* Thumbnail navigation */}
        {images.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex max-w-[calc(100%-2rem)] gap-3 overflow-x-auto py-1">
            {images.map((image, index) => (
              <Button
                variant="ghost"
                aria-label={`View page ${index + 1}`}
                aria-pressed={index === currentIndex}
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-12 h-12 shrink-0 rounded-none p-0 overflow-hidden border transition-all duration-300 ${
                  index === currentIndex
                    ? "border-primary opacity-100"
                    : "border-border opacity-50 hover:opacity-80"
                }`}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-contain"
                />
              </Button>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ProjectLightbox;

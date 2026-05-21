"use client";

/**
 * Description: Project Card component for Grid Row.
 * Function: Displays a project with an image gallery, technology list, and links to source/live demo.
 * Author: Emilio Torres
 */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { urlFor } from "@/sanity/lib/image";
import { stegaClean } from "@sanity/client/stega";

type GridProjectProps = {
  _key: string;
  project?: {
    _id: string;
    title?: string;
    slug?: string;
    description?: string;
    longDescription?: string;
    year?: string;
    category?: { title?: string };
    images?: any[];
    technologies?: string[];
    githubUrl?: string;
    liveUrl?: string;
  };
  color?: string;
};

export default function GridProject({ project, color }: GridProjectProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!project) return null;

  const {
    title,
    slug,
    description,
    longDescription,
    year,
    category,
    images,
    technologies,
    githubUrl,
    liveUrl,
  } = project;

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (images && images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (images && images.length > 0) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? images.length - 1 : prev - 1
      );
    }
  };

  const setIndex = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex(index);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="h-full overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-primary/20 bg-card/50 backdrop-blur-xl group flex flex-col">
        {/* Image Gallery */}
        <div className="relative aspect-video bg-muted overflow-hidden">
          {images && images[currentImageIndex] && (
            <Image
              src={urlFor(images[currentImageIndex]).url()}
              alt={stegaClean(images[currentImageIndex]?.alt) || `${title} - imagen ${currentImageIndex + 1}`}
              fill
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            />
          )}
          
          {images && images.length > 1 && (
            <>
              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-black/80 hover:scale-110 shadow-lg backdrop-blur-sm z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-black/80 hover:scale-110 shadow-lg backdrop-blur-sm z-10"
                aria-label="Next image"
              >
                <ChevronRight className="size-5" />
              </button>

              {/* Image Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => setIndex(e, index)}
                    className={cn(
                      "h-2 rounded-full transition-all shadow-md",
                      index === currentImageIndex
                        ? "bg-white w-8"
                        : "bg-white/50 hover:bg-white/80 w-2"
                    )}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Category Badge */}
          {category?.title && (
            <div className="absolute top-4 right-4 z-10">
              <Badge className="bg-primary text-primary-foreground border-0 shadow-lg backdrop-blur-sm">
                {category.title}
              </Badge>
            </div>
          )}

          {/* Year Badge */}
          {year && (
            <div className="absolute top-4 left-4 z-10">
              <Badge variant="secondary" className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm shadow-lg">
                {year}
              </Badge>
            </div>
          )}
        </div>

        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <CardTitle className="group-hover:text-primary transition-colors text-2xl font-bold">
                {title}
              </CardTitle>
              {description && <CardDescription className="mt-2 text-base line-clamp-1">{description}</CardDescription>}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 flex-1 flex flex-col">
          {longDescription && (
            <p className="text-muted-foreground line-clamp-2 text-sm">{longDescription}</p>
          )}

          {/* Technologies */}
          {technologies && technologies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {technologies.slice(0, 4).map((tech) => (
                <Badge key={tech} variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-colors border-primary/30">
                  {tech}
                </Badge>
              ))}
              {technologies.length > 4 && (
                <Badge variant="outline" className="border-primary/30">+{technologies.length - 4}</Badge>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4 mt-auto">
            {githubUrl && (
              <Button variant="outline" size="sm" asChild className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors border-primary/30">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="size-4 mr-2" />
                  Código
                </a>
              </Button>
            )}
            {liveUrl && (
              <Button size="sm" asChild className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground border-0 shadow-lg">
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-4 mr-2" />
                  Demo
                </a>
              </Button>
            )}
            {slug && (
              <Button 
                variant="secondary" 
                size="sm" 
                className="hover:bg-secondary/80 transition-colors"
                asChild
              >
                <Link href={`/projects/${slug}`}>
                  Ver más
                </Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

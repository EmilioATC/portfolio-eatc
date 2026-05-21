"use client";

/**
 * Description: Versatile Grid Card with support for Bento and Tech Arsenal styles.
 * Function: Displays content blocks with optional images, icons, and technology badges using glassmorphism.
 * Author: Emilio Torres
 */

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { Layout, Database, Cpu, Globe, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { stegaClean } from "@sanity/client/stega";

type GridCardProps = {
  _key: string;
  title?: string;
  excerpt?: string;
  image?: any;
  icon?: string;
  technologies?: string[];
  link?: { href?: string; target?: boolean; title?: string };
  color?: string;
};

export default function GridCard({
  title,
  excerpt,
  image,
  icon,
  technologies,
  link,
  color,
}: GridCardProps) {
  const getIcon = (iconName?: string) => {
    switch (stegaClean(iconName)) {
      case "layout": return <Layout className="size-8" />;
      case "database": return <Database className="size-8" />;
      case "cpu": return <Cpu className="size-8" />;
      case "globe": return <Globe className="size-8" />;
      case "sparkles": return <Sparkles className="size-8" />;
      default: return null;
    }
  };

  const Content = (
    <motion.div
      whileHover={{ y: -10 }}
      className={cn(
        "relative h-full overflow-hidden border-2 border-primary/20 rounded-3xl bg-card/50 backdrop-blur-xl hover:border-primary/50 hover:shadow-2xl transition-all group flex flex-col",
      )}
    >
      {/* Visual Header (Icon or Image) */}
      {image && image.asset?._id ? (
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={urlFor(image).url()}
            alt={image.alt || ""}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-60" />
        </div>
      ) : icon ? (
        <div className="p-8">
          <div className="inline-flex w-16 h-16 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-primary shadow-lg text-primary-foreground mb-2">
            {getIcon(icon)}
          </div>
        </div>
      ) : null}

      <div className="p-8 flex-1 flex flex-col">
        {title && (
          <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
            {title}
          </h4>
        )}
        
        {excerpt && (
          <p className="text-muted-foreground text-lg leading-relaxed mb-6 flex-1">
            {excerpt}
          </p>
        )}

        {technologies && technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto">
            {technologies.map((tech, i) => (
              <Badge 
                key={i} 
                variant="secondary" 
                className="bg-primary/10 text-primary border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all"
              >
                {tech}
              </Badge>
            ))}
          </div>
        )}

        {link?.href && (
          <div className="mt-6 flex items-center text-primary font-bold group-hover:translate-x-2 transition-transform">
            {link.title || "Ver más"}
            <ArrowRight className="ml-2 size-5" />
          </div>
        )}
      </div>
    </motion.div>
  );

  if (link?.href) {
    return (
      <Link href={link.href} target={link.target ? "_blank" : undefined} className="block h-full">
        {Content}
      </Link>
    );
  }

  return Content;
}

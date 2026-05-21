"use client";

/**
 * Description: High-impact Call to Action (CTA) block with glassmorphism and animated background.
 * Function: Encourages users to take specific actions with a modern, tech-focused visual appeal.
 * Author: Emilio Torres
 */

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import SectionContainer from "@/components/ui/section-container";
import Link from "next/link";
import { Rocket, Star, ArrowRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import { PAGE_QUERY_RESULT } from "@/sanity.types";
import { stegaClean } from "@sanity/client/stega";

type Cta1Props = Extract<
  NonNullable<NonNullable<PAGE_QUERY_RESULT>["blocks"]>[number],
  { _type: "cta-1" }
>;

export default function Cta1({
  padding,
  colorVariant = "slate",
  sectionWidth = "default",
  stackAlign = "center",
  tagLine,
  title = "¿Listo para Construir Algo Increíble?",
  body,
  links,
}: Cta1Props) {
  const isNarrow = stegaClean(sectionWidth) === "narrow";
  const alignCenter = stegaClean(stackAlign) === "center";

  return (
    <SectionContainer color={colorVariant} padding={padding}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={cn(
          "relative overflow-hidden border-2 border-primary/30 rounded-[2rem] bg-card/50 backdrop-blur-xl shadow-2xl mx-auto",
          isNarrow ? "max-w-[48rem]" : "max-w-7xl"
        )}
      >
        {/* Animated Background Pulse */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            style={{ backgroundSize: '200% 200%' }}
          />
        </div>

        <div className={cn(
          "p-12 relative z-10",
          alignCenter ? "text-center" : "text-left"
        )}>
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.6 }}
            className={cn(
              "inline-flex p-6 bg-gradient-to-br from-primary to-secondary rounded-full mb-8 shadow-xl text-primary-foreground",
              alignCenter ? "mx-auto" : ""
            )}
          >
            <Rocket className="size-12" />
          </motion.div>

          {tagLine && (
            <div className="mb-4">
              <span className="text-primary font-mono text-sm uppercase tracking-[0.2em] font-bold">
                {tagLine}
              </span>
            </div>
          )}

          <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground tracking-tight">
            <span className="bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
              {title}
            </span>
          </h3>

          {body && (
            <div className="text-muted-foreground text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              {/* Note: Simplified for now, in a real scenario we'd use PortableTextRenderer */}
              {title === "¿Listo para Construir Algo Increíble?" ? "Transformemos tu visión en una realidad digital extraordinaria" : "Transforming ideas into reality"}
            </div>
          )}

          {links && links.length > 0 && (
            <div className={cn(
              "flex flex-wrap gap-6",
              alignCenter ? "justify-center" : "justify-start"
            )}>
              {links.map((link, i) => (
                <Button 
                  key={link._key || i} 
                  size="lg" 
                  className={i === 0 
                    ? "bg-primary text-primary-foreground hover:bg-foreground hover:text-background hover:shadow-[0_0_20px_rgba(var(--primary),0.5)] transition-all duration-300 group px-10 py-7 text-lg font-bold" 
                    : "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground backdrop-blur-xl px-10 py-7 text-lg font-bold"} 
                  variant={i === 0 ? "default" : "outline"} 
                  asChild
                >
                  <Link href={link.href || "#"} target={link.target ? "_blank" : undefined}>
                    {i === 0 && <Star className="mr-2 size-5 group-hover:rotate-180 transition-transform duration-500" />}
                    {link.title}
                    <ArrowRight className="ml-2 size-5 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </Button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </SectionContainer>
  );
}

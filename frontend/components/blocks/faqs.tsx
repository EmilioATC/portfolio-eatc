"use client";

/**
 * Description: FAQ section using an accordion with glassmorphism and modern styling.
 * Function: Displays a list of frequently asked questions with expandable content.
 * Author: Emilio Torres
 */

import SectionContainer from "@/components/ui/section-container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PortableTextRenderer from "@/components/portable-text-renderer";
import { motion } from "motion/react";
import { HelpCircle } from "lucide-react";
import { PAGE_QUERY_RESULT } from "@/sanity.types";

type FAQProps = Extract<
  NonNullable<NonNullable<PAGE_QUERY_RESULT>["blocks"]>[number],
  { _type: "faqs" }
>;

export default function FAQs({ padding, colorVariant = "slate", faqs }: FAQProps) {
  return (
    <SectionContainer color={colorVariant} padding={padding}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-4"
      >
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-secondary rounded-2xl border border-primary/30 text-secondary-foreground">
            <HelpCircle className="size-8" />
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent">
            Preguntas Frecuentes
          </h3>
        </div>

        {faqs && faqs?.length > 0 && (
          <Accordion className="space-y-6" type="multiple">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq._id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <AccordionItem 
                  value={`item-${faq._id}`} 
                  className="border-2 border-primary/20 rounded-2xl bg-card/50 backdrop-blur-xl px-6 hover:border-primary/50 transition-all overflow-hidden shadow-xl"
                >
                  <AccordionTrigger className="text-xl text-foreground font-bold py-6 hover:no-underline hover:text-primary transition-colors">
                    {faq.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg leading-relaxed pb-6">
                    <PortableTextRenderer value={faq.body || []} />
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        )}
      </motion.div>
    </SectionContainer>
  );
}

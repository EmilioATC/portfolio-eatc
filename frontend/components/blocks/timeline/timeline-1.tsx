"use client";

/**
 * Description: Individual timeline item for experience/education displaying role, company, period and description.
 * Function: Renders a single modern timeline card with a gradient background hover effect.
 * Author: Emilio Torres
 */

import { motion } from "motion/react";
import { Briefcase, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { stegaClean } from "@sanity/client/stega";

type Timeline1Props = {
  _key: string;
  role?: string;
  company?: string;
  period?: string;
  description?: string;
  colorGradient?: string;
  index?: number;
  isLast?: boolean;
};

export default function Timeline1({
  role = "Role",
  company = "Company",
  period = "Period",
  description = "",
  colorGradient = "from-[#0A5F83] to-[#89CBD0]",
  index = 0,
  isLast = false,
}: Timeline1Props) {
  const gradient = stegaClean(colorGradient);

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ x: 10 }}
      className="relative"
    >
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary opacity-30" />
      )}
      
      <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-xl hover:border-primary/50 hover:shadow-[0_0_30px_rgba(var(--primary),0.2)] transition-all overflow-hidden group">
        <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
        <CardContent className="p-8 relative z-10">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-2xl bg-secondary border border-primary/30 flex items-center justify-center text-secondary-foreground shadow-xl group-hover:scale-110 transition-transform">
                <Briefcase className="size-7" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                <div>
                  <h4 className="text-2xl text-foreground font-bold mb-1 group-hover:text-primary transition-colors">{role}</h4>
                  <p className="text-primary font-semibold text-lg">{company}</p>
                </div>
                <Badge className="bg-primary text-primary-foreground font-bold px-4 py-1">
                  <Calendar className="size-4 mr-2" />
                  {period}
                </Badge>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed font-medium">{description}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

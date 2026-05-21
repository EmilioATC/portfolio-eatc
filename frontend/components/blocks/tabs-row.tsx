"use client";

/**
 * Description: Dynamic Tabs Section for Skills, Experience, or Education.
 * Function: Displays content in organized tabs with progress bars for skills and cards for timeline items.
 * Author: Emilio Torres
 */

import SectionContainer from "@/components/ui/section-container";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Calendar, Briefcase, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { stegaClean } from "@sanity/client/stega";

type TabsRowProps = {
  _key: string;
  padding?: any;
  colorVariant?: string;
  tabs?: Array<{
    _key: string;
    label?: string;
    type?: string;
    skills?: Array<{ _key: string; name?: string; level?: number }>;
    items?: Array<{ _key: string; title?: string; subtitle?: string; period?: string; description?: string }>;
  }>;
};

export default function TabsRow({
  padding,
  colorVariant = "slate",
  tabs = [],
}: TabsRowProps) {
  if (!tabs || tabs.length === 0) return null;

  return (
    <SectionContainer color={colorVariant} padding={padding}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20"
      >
        <Tabs defaultValue={tabs[0]._key} className="w-full">
          <TabsList className="flex flex-wrap justify-center gap-3 mb-16 bg-primary/5 border border-primary/20 h-auto p-3 rounded-[2rem]">
            {tabs.map((tab) => (
              <TabsTrigger 
                key={tab._key} 
                value={tab._key}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-xl text-foreground font-black py-4 px-8 rounded-2xl transition-all text-lg"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab._key} value={tab._key} className="mt-0 focus-visible:outline-none">
              {stegaClean(tab.type) === "skills" ? (
                <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-xl rounded-[3rem] overflow-hidden shadow-2xl">
                  <CardHeader className="p-10 md:p-16 pb-6">
                    <CardTitle className="text-4xl md:text-5xl font-black text-foreground mb-4">Habilidades Técnicas</CardTitle>
                    <CardDescription className="text-muted-foreground text-xl font-medium">
                      Nivel de competencia en tecnologías de vanguardia
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-10 md:p-16 pt-0 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                    {tab.skills?.map((skill, index) => (
                      <motion.div
                        key={skill._key}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="space-y-4"
                      >
                        <div className="flex justify-between items-center text-foreground font-black uppercase tracking-wider">
                          <span className="text-lg">{skill.name}</span>
                          <span className="text-primary text-xl">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-4 bg-primary/10" />
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  {tab.items?.map((item, index) => (
                    <motion.div
                      key={item._key}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-xl hover:border-primary/50 transition-all duration-500 rounded-[2.5rem] overflow-hidden group h-full shadow-xl">
                        <CardHeader className="p-10">
                          <div className="flex flex-col sm:flex-row items-start justify-between gap-6 mb-6">
                            <div className="p-4 bg-primary rounded-2xl text-primary-foreground group-hover:scale-110 transition-transform shadow-2xl shadow-primary/20">
                              {tab.label?.toLowerCase().includes("educa") ? <GraduationCap className="size-8" /> : <Briefcase className="size-8" />}
                            </div>
                            <Badge className="bg-primary/10 text-primary border-primary/20 font-black py-2 px-6 rounded-full text-sm uppercase tracking-widest">
                              <Calendar className="size-4 mr-2" />
                              {item.period}
                            </Badge>
                          </div>
                          <CardTitle className="text-3xl text-foreground font-black mb-2">{item.title}</CardTitle>
                          <CardDescription className="text-primary text-xl font-bold mt-1">
                            {item.subtitle}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-10 pt-0">
                          <p className="text-foreground/70 text-lg leading-relaxed font-medium">{item.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </motion.div>
    </SectionContainer>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { experiences } from "../constants";
import { AnimationProps } from "../types";

const Experience = ({ containerVariants, itemVariants }: AnimationProps) => {
  return (
    <section id="experience" className="py-20 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-12"
        >
          <motion.h2
            className="text-4xl font-bold mb-4"
            variants={itemVariants}
          >
            Experience
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="space-y-6"
        >
          {experiences.map((exp, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="bg-secondary border-border hover:bg-card-hover transition-colors">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">{exp.title}</h3>
                      <p className="text-accent font-medium">{exp.company}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-accent text-accent w-fit"
                    >
                      {exp.period}
                    </Badge>
                  </div>
                  {exp.description.map((description, i) => (
                    <p className="text-muted-foreground" key={i}>
                      {description}
                    </p>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

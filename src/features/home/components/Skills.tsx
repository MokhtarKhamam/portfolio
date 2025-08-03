import React from "react";
import { motion } from "framer-motion";
import { skills } from "../constants";
import { Badge } from "@/components/ui/badge";
import { AnimationProps } from "../types";

const Skills = ({ containerVariants, itemVariants }: AnimationProps) => {
  return (
    <section id="skills" className="py-20 px-4">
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
            Tech Stack
          </motion.h2>
          <motion.p
            className="text-muted-foreground max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Technologies I work with to create exceptional web experiences
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="flex flex-wrap gap-3 justify-center"
        >
          {skills.map((skill, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Badge
                variant="secondary"
                className="px-4 py-2 text-sm bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
              >
                {skill}
              </Badge>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

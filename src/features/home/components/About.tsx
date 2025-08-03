import React from "react";
import { motion } from "framer-motion";
import { Award, Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AnimationProps } from "../types";

const About = ({ containerVariants, itemVariants }: AnimationProps) => {
  return (
    <section id="about" className="py-20 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I&#39;m a dedicated Frontend Developer with a Master&#39;s in
              Computer Science and extensive experience in building modern web
              applications. Based in Damascus, Syria, I specialize in React.js,
              Next.js, and TypeScript development.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-accent" />
                <span>Damascus, Syria</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent" />
                <span>Mokhtar.khamam123@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent" />
                <span>+963 949386763</span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-2xl font-semibold mb-4">Education</h3>
            <Card className="bg-secondary border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Award className="h-6 w-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-semibold">
                      Master&#39; s in Computer Science
                    </h4>
                    <p className="text-accent">Syrian Virtual University</p>
                    <p className="text-sm text-muted-foreground">
                      2023 – Present
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Award className="h-6 w-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-semibold">
                      Bachelor&#39;s in Electronics & Communications Engineering
                    </h4>
                    <p className="text-accent">Damascus University</p>
                    <p className="text-sm text-muted-foreground">2014 – 2021</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

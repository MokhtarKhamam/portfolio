import React from "react";
import { motion } from "framer-motion";
import { AnimationProps } from "../types";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";

const Contact = ({ containerVariants, itemVariants }: AnimationProps) => {
  return (
    <section id="contact" className="py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h2
            className="text-4xl font-bold mb-8"
            variants={itemVariants}
          >
            Let&#39;s Get In Touch
          </motion.h2>
          <motion.p
            className="text-muted-foreground mb-12 text-lg"
            variants={itemVariants}
          >
            Ready to work together? Feel free to reach out!
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center"
            variants={itemVariants}
          >
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/80 text-accent-foreground"
              asChild
            >
              <a href="mailto:Mokhtar.khamam123@gmail.com?subject=Let%27s%20Work%20Together&body=Hi%20Mokhtar%2C%0D%0AI%27m%20interested%20in%20collaborating%20with%20you.%20Please%20get%20back%20to%20me%21">
                <Mail className="mr-2 h-5 w-5" />
                Send Email
              </a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              asChild
            >
              <a
                href="https://linkedin.com/in/mokhtar-khamam-232485240"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="mr-2 h-5 w-5" />
                LinkedIn
              </a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              asChild
            >
              <a
                href="https://github.com/MokhtarKhamam?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

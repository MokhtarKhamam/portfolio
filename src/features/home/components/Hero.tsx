import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { AnimationProps } from "../types";
import Counter from "@/components/ui/Counter";

const Hero = ({ containerVariants, itemVariants }: AnimationProps) => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section
      id="home"
      className="relative pt-20 min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("/hero.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      {/* Gradient overlay for text */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-primary/10 to-transparent" />

      <motion.div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent"
          variants={itemVariants}
        >
          MOKHTAR KHAMAM
        </motion.h1>

        <motion.div
          className="text-2xl md:text-4xl font-light mb-8"
          variants={itemVariants}
        >
          <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent font-semibold">
            EXPERT OF
          </span>{" "}
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            FRONTEND DEVELOPMENT
          </span>
        </motion.div>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          I am a passionate{" "}
          <span className="text-accent font-semibold">Frontend Developer</span>{" "}
          from Syria, ready to build & maintain your web applications with
          modern technologies.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          variants={itemVariants}
        >
          <Button
            size="lg"
            className="cursor-pointer bg-accent hover:bg-accent/80 text-accent-foreground px-8 py-6 text-lg"
            onClick={() => scrollToSection("projects")}
          >
            View My Projects
          </Button>
          <a href="/Mokhtar-khamam-cv.pdf" download>
            <Button
              variant="outline"
              size="lg"
              className="cursor-pointer border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg"
            >
              <Download className="mr-2 h-5 w-5" />
              Download CV
            </Button>
          </a>
        </motion.div>

        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          variants={itemVariants}
        >
          <div>
            <Counter target={4} />
            <div className="text-sm text-muted-foreground">
              Years Experience
            </div>
          </div>
          <div>
            <Counter target={15} />
            <div className="text-sm text-muted-foreground">
              Projects Completed
            </div>
          </div>
          <div>
            <Counter target={10} />
            <div className="text-sm text-muted-foreground">Technologies</div>
          </div>
          <div>
            <Counter target={5} />
            <div className="text-sm text-muted-foreground">Companies</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

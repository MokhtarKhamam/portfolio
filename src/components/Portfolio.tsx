"use client";
import Navbar from "./Navbar";
import Hero from "@/features/home/components/Hero";
import About from "@/features/home/components/About";
import Skills from "@/features/home/components/Skills";
import Experience from "@/features/home/components/Experience";
import Projects from "@/features/home/components/Projects";
import Contact from "@/features/home/components/Contact";

const Portfolio = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero containerVariants={containerVariants} itemVariants={itemVariants} />
      <About
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />
      <Skills
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />
      <Experience
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />
      <Projects
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />
      <Contact
        containerVariants={containerVariants}
        itemVariants={itemVariants}
      />
    </div>
  );
};

export default Portfolio;

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AnimationProps } from "../types";
// import VideoDialog from "./projects/VideoDialog";
import ProjectGalleryDialog from "./projects/ProjectGalleryDialog";
import { projects } from "../constants";

const Projects = ({ containerVariants, itemVariants }: AnimationProps) => {
  // const [setVideoDialog] = useState({
  //   isOpen: false,
  //   project: null as any,
  // });
  const [galleryDialog, setGalleryDialog] = useState({
    isOpen: false,
    project: null as any,
  });

  const handleProjectClick = (project: any) => {
    // if (project.type === "video") {
    //   setVideoDialog({ isOpen: true, project });

    // }
    if (project.type === "gallery") {
      setGalleryDialog({ isOpen: true, project });
    } else if (project.type === "link") {
      window.open(project.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="projects" className="py-20 px-4">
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
            Featured Projects
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 50,
                  scale: 0.9,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.6,
                    ease: "easeOut",
                  },
                },
              }}
              whileHover={{
                scale: 1.03,
                transition: { duration: 0.2 },
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleProjectClick(project)}
              className="cursor-pointer"
            >
              <Card className="bg-secondary border-border hover:bg-card-hover transition-all duration-300 h-full hover:shadow-lg hover:shadow-accent/20">
                <CardContent className="p-6">
                  <motion.div
                    className="flex items-start justify-between mb-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    <motion.div
                      whileHover={{ rotate: 45, scale: 1.2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ExternalLink className="h-5 w-5 text-accent" />
                    </motion.div>
                  </motion.div>
                  <motion.p
                    className="text-muted-foreground mb-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    {project.description}
                  </motion.p>
                  <motion.div
                    className="flex flex-wrap gap-2"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.4 }}
                  >
                    {project.tech.map((tech, techIndex) => (
                      <motion.div
                        key={techIndex}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Badge
                          variant="outline"
                          className="text-xs hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          {tech}
                        </Badge>
                      </motion.div>
                    ))}
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Video Dialog */}
      {/* <VideoDialog
        isOpen={videoDialog.isOpen}
        onClose={() => setVideoDialog({ isOpen: false, project: null })}
        title={videoDialog.project?.title || ""}
        videoUrl={videoDialog.project?.videoUrl || ""}
      /> */}

      {/* Gallery Dialog */}
      <ProjectGalleryDialog
        isOpen={galleryDialog.isOpen}
        onClose={() => setGalleryDialog({ isOpen: false, project: null })}
        title={galleryDialog.project?.title || ""}
        description={galleryDialog.project?.description || ""}
        tech={galleryDialog.project?.tech || []}
        images={galleryDialog.project?.images || []}
        details={
          galleryDialog.project?.details || { features: [], metrics: {} }
        }
      />
    </section>
  );
};

export default Projects;

"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Folder } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "Pen2Print",
    description:
      "Converted 150+ handwritten pages into editable text for 12+ departments, improving information accessibility.Achieved 90% accuracy and reduced manual data entry time by 60%.",
    image: "/pen2print.png",
    technologies: ["Python", "Flask", "Open CV", "Pytesseract", "GTTS", "Pillow", "ReportLab"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/maniharshitha19/Pen2Print",
    hasLive: true,
    hasCode: true,
    featured: true,
  },
  {
    title: "Leaf Recognition System",
    description:
      "Developed a web application to identify and name the plant leaves from images.Classified green and dried leaves with 75% accuracy on 1,000+ images.",
    image: "/Leaf Recognition System (2).png",
    technologies: ["Flask", "MySQL", "PyTorch", "Torchvision", "Scikit-learn", "Pandas"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project2",
    hasLive: true,
    hasCode: true,
    featured: true,
  },
  {
    title: "Automated Patch Management System",
    description:
      "Built a zero-touch automated Linux security patching system.Enabled automatic reboots, logging, and centralized status reporting.Delivered real-time patch visibility via a web dashboard",
    image: "/PatchManagement.png",
    technologies: ["Ansible", "Python", "Nginx", "Linux", "Cron", "SSH"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project3",
    hasLive: true,
    hasCode: true,
    featured: true,
  },
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio website showcasing my work and skills. Built with attention to accessibility and performance.",
    image: "/project-4.jpg",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project4",
    hasLive: true,
    hasCode: true,
    featured: false,
  },
  {
    title: "Shopease",
    description:
      "A full-stack e-commerce web application that enables users to browse products, add items to a cart, and complete a smooth checkout process. It features user authentication, session-based cart management that clears on logout, a responsive UI, styled checkout and success pages, and a clean, beginner-friendly project structure.",
    image: "/ShopEase.png",
    technologies: ["HTML", "CSS", "JS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project5",
    hasLive: true,
    hasCode: true,
    featured: false,
  },
  {
    title: "Crop Specific Nano-Fertilizers from Waste",
    description:
      "Executed a climate-tech project under SSCCA and OHI.Secured a $4,000 international grant for nano-fertilizer development.Represented the project at an international summit in Dubai (2026).",
    image: "/wastetoworth.jpeg",
    technologies: ["Research", "Sustainability", "Innovation"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project6",
    hasLive: false,
    hasCode: false,
    featured: false,
  },
  {
    title: "Zero Waste Journey – SSCCA (US)",
    description:
      "Selected for a US-funded sustainability initiative with a $700 stipend among 200+ teams all over the nation.Implemented biogas systems, composting pits, and conducted 10+ awareness sessions.",
    image: "/ZeroWasteJourney.png",
    technologies: ["Sustainability", "Biogas", "Waste Management"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername/project6",
    hasLive: false,
    hasCode: false,
    featured: false,
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">
            My work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Featured Projects */}
        <div className="space-y-12 mb-16">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <Card
                key={index}
                className="bg-card border-border overflow-hidden hover:border-primary/50 transition-colors"
              >
                <div className={`grid lg:grid-cols-2 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  {/* Project Image */}
                  <div className="relative h-64 lg:h-auto min-h-[300px] bg-secondary">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-contain"
                    />
                    <div className="absolute inset-0 bg-primary/10" />
                  </div>

                  {/* Project Info */}
                  <CardContent className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-4">
                      <Folder className="h-5 w-5 text-primary" />
                      <span className="text-primary text-sm font-medium">
                        Featured Project
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-secondary text-muted-foreground text-xs font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* ✅ CONDITIONAL BUTTONS */}
                    <div className="flex gap-4">
                      {project.hasLive && (
                        <Button asChild variant="default" size="sm">
                          <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Live Demo
                          </Link>
                        </Button>
                      )}

                      {project.hasCode && (
                        <Button asChild variant="outline" size="sm">
                          <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            Source Code
                          </Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
        </div>

        {/* Other Projects Grid */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Other Projects
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects
              .filter((p) => !p.featured)
              .map((project, index) => (
                <Card
                  key={index}
                  className="bg-card border-border hover:border-primary/50 transition-all hover:-translate-y-1 group"
                >
                  {/* Project Image */}
                  <div className="relative h-48 bg-secondary overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* ✅ CONDITIONAL ICONS */}
                    <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      {project.hasLive && (
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-primary text-primary-foreground rounded-full hover:scale-110 transition-transform"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </Link>
                      )}

                      {project.hasCode && (
                        <Link
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-foreground text-background rounded-full hover:scale-110 transition-transform"
                        >
                          <Github className="h-5 w-5" />
                        </Link>
                      )}
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <h4 className="text-lg font-semibold text-foreground mb-2">
                      {project.title}
                    </h4>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-secondary text-muted-foreground text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 text-muted-foreground text-xs">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
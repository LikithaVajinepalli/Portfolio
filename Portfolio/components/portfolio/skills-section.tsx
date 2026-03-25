"use client";

import { Card, CardContent } from "@/components/ui/card";

const skillCategories = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 95 },
      { name: "Latex", level: 85 },
      { name: "PHP", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML/CSS", level: 95 },
      { name: "JavaScript", level: 93 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Python", level: 80 },
      { name: "Java", level: 95 },
      { name: "C", level: 90 },
      { name: "MySQL", level: 98 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    category: "Tools & Others",
    skills: [
      { name: "Git", level: 75 },
      { name: "GitHub", level: 90 },
      { name: "AWS", level: 70 },
      { name: "Jupyter Notebook", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Linux", level: 80 },
    ],
  },
];

const technologies = [
  "React", "Cron", "Flask", "JavaScript", "Ansible", "Python",
  "Tailwind CSS", "SSH", "MySQL", "Java", "Pandas", "REST API",
  "NumPy", "AWS", "PyTorch", "Git", "Scikit-learn", "Django", "OpenCV",
  "Computer Networks", "Machine Learning", "Artificial Intelligence",
  "Tesseract OCR", "Cloud Computing", "DBMS", "C",
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">
            What I can do
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            My Skills
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-6 text-center">
                  {category.category}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Technologies Cloud */}
        <div className="text-center">
          <h3 className="text-xl font-bold text-foreground mb-8">
            Technologies I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

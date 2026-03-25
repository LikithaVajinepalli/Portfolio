"use client";

import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, Medal, ExternalLink } from "lucide-react";
import Link from "next/link";

const education = [
  {
    degree: "Bachelor of Technology",
    institution: "G Narayanamma Institute of Technology and Sciences",
    period: "2023 - 2027",
    description: "Specialized in Information Technology",
    gpa: "8.68/10",
  },
  {
    degree: "Higher Secondary Education",
    institution: "Bashyam Junior College",
    period: "2021 - 2023",
    description: "MPC stream as major. Achieved top grades in mathematics.",
    gpa: "95.5%",
  },
  {
    degree: "Secondary Education",
    institution: "Bashyam Higher School",
    period: "2020-2021",
    description: "BIEAP Exams in Andhra Pradesh Board",
    gpa: "10/10",
  },
  {
    institution: "NxtWave CCBP 4.0",
    period: "2024-Present",
    description: "Enrolled in an intensive, project-driven full-stack development program focused on building real-world applications. Gained hands-on experience in frontend and backend technologies, while strengthening problem-solving, debugging, and system design skills.",
  }
];

const achievements = [
  {
    title: "Best Project Award",
    organization: "G Narayanamma Institue of Technology and Sciences",
    description: "Recognized as the Best Project of the Year (2026) for Waste to Worth – Crop-Specific Nano Fertilizers from Plant Debris. Selected to represent the project at an international summit in Dubai conducted by Junicorns and the International Startup Foundation, and secured $4,000 in funding from the Open Hands Initiative.",
    year: "2026",
  },
  {
    title: "Swaralapana",
    organization: "G Narayanamma Institue of Technology and Sciences",
    description: "Represented Suswara Music Club as a solo performer during the college Annual Day; delivered multiple solo performances that earned widespread appreciation and spotlighted the club as a cultural pride of the institution.",
    year: "2026",
  },
  {
    title: "Finalist for The National Round ",
    organization: "SSCCA",
    description: "Selected as national finalists in the prestigious SSCCA competition, recognized for innovative climate action initiatives. Awarded a stipend of ₹70,000 to implement and scale a campus-wide zero-waste project, demonstrating leadership in sustainability and social impact at a national level.",
    year: "2025",
  },
  {
    title: "Secured First Prize in a music competition",
    organization: "G Narayanamma Institue of Technology and Sciences",
    description: "Secured First Prize in the Independence Day Music Competition, showcasing strong vocal performance, stage presence, and the ability to connect with the audience through expressive and technically sound musical delivery.",
    year: "2025",
  },
  {
    title: "7-7 Coding Challenge",
    organization: "NXTWAVE",
    description: "Successfully completed NxtWave’s 7-Day Coding Challenge by solving all daily problem statements,problem-solving skills, and coding discipline.",
    year: "2024",
  },
  {
    title: "SharkTank",
    organization: "Velagapudi Ramakrishna Siddhartha Engineering College",
    description: "We were selected as semi-finalists among 100+ teams at VR Siddhartha College for developing an AgriTech-focused technical solution.",
    year: "2023",
  },
];

const certifications = [
  {
    name: "AI Literacy (Earn a digital credential!)",
    issuer: "IBM Skills Build",
    date: "2026",
    credentialUrl: "https://drive.google.com/file/d/1Zqebjv79yWA3QCjJamKvmrJKf-a5aOUw/view?usp=drive_link",
  },
  {
    name: "Computer Networking Basics: How Computers Communicate",
    issuer: "IBM Skills Build",
    date: "2026",
    credentialUrl: "https://drive.google.com/file/d/1PHVjPghfI6Ct0vWpOFIepavk2hYMymcm/view?usp=sharing",
  },
  {
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    date: "2025",
    credentialUrl: "https://drive.google.com/file/d/1dz0C7P6xYM-LrtOUKEvtUb6iG3Vg5HCb/view?usp=sharing",
  },
  {
    name: "Introduction To Prompt Engineering",
    issuer: "Simpli Learn",
    date: "2025",
    credentialUrl: "https://drive.google.com/file/d/1QEZ-7a737DQyVfZvenCBxpNZ8NIV-rme/view?usp=sharing",
  },
  {
    name: "Goldman Sachs Interview Preparation",
    issuer: "Unstop",
    date: "2025",
    credentialUrl: "https://drive.google.com/file/d/1OpesU-Ej9sIDXhzVyTexRSt6oPRA6RJ6/view?usp=sharing",
  },
  {
    name: "Software Engineering",
    issuer: "Infosys",
    date: "2025",
    credentialUrl: "https://drive.google.com/file/d/16yNPr2FD6AdaJrE8ftgyRPFxk6ctrrrH/view?usp=sharing",
  },
  {
    name: "Google Arcade Program",
    issuer: "Google",
    date: "2025",
    credentialUrl: "",
  },
  {
    name: "Begin Python Programming in 7 Days",
    issuer: "Infosys",
    date: "2024",
    credentialUrl: "https://drive.google.com/file/d/1eg1jCDXU9pX4dGyC6b_6G844EwahqSSM/view?usp=sharing",
  },
  {
    name: "Database and SQL",
    issuer: "Infosys",
    date: "2024",
    credentialUrl: "https://drive.google.com/file/d/1i9HB6_gzgiWSM9ckGeC8UiwrA9VYCVZ-/view?usp=sharing",
  },
  {
    name: "Value Added Course On Profrssional Development",
    issuer: "Teenzclap Futureworks",
    date: "2023",
    credentialUrl: "https://drive.google.com/file/d/1Xgm-sLJC1z3IkSxycx-SNq9p1GbwI8Ue/view?usp=sharing",
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">
            My background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Education & Achievements
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Education Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
            <GraduationCap className="h-6 w-6 text-primary" />
            Education
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className={`relative pl-12 md:pl-0 ${index % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-auto"
                    }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-2.5 top-2 w-3 h-3 bg-primary rounded-full md:left-1/2 md:-translate-x-1/2" />

                  <Card
                    className={`bg-card border-border hover:border-primary/50 transition-colors ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                      } md:w-[calc(50%-2rem)]`}
                  >
                    <CardContent className="p-6">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-3">
                        {edu.period}
                      </span>
                      <h4 className="text-lg font-semibold text-foreground mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-primary font-medium text-sm mb-2">
                        {edu.institution}
                      </p>
                      <p className="text-muted-foreground text-sm mb-2">
                        {edu.description}
                      </p>
                      <p className="text-sm">
                        <span className="text-muted-foreground">GPA: </span>
                        <span className="text-foreground font-medium">{edu.gpa}</span>
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
            <Award className="h-6 w-6 text-primary" />
            Achievements
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                      <Medal className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-foreground">
                          {achievement.title}
                        </h4>
                        <span className="text-xs text-muted-foreground">
                          {achievement.year}
                        </span>
                      </div>
                      <p className="text-primary text-sm font-medium mb-1">
                        {achievement.organization}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
            <Award className="h-6 w-6 text-primary" />
            Certifications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-colors group"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-foreground text-sm mb-1 line-clamp-2">
                        {cert.name}
                      </h4>
                      <p className="text-muted-foreground text-xs mb-1">
                        {cert.issuer}
                      </p>
                      <p className="text-primary text-xs font-medium">
                        {cert.date}
                      </p>
                    </div>
                    <Link
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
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

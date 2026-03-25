"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Code2,
  Briefcase,
  Users,
  Heart,
  Music,
  TreePine,
  Palette,
  Code
} from "lucide-react";

import { } from "lucide-react";

const leadership = [
  {
    role: "Documentation Head",
    organization: "Suswara Music Club, GNITS",
    period: "2023 - Present",
    description: "Streamlined documentation processes and co-hosted cultural tech-art fusion events. Represented the club during college annual day with solo performances, spotlighting the club as the pride of the campus",
  },
  {
    role: "Co-ordinator",
    organization: "Women Conclave, GNITS",
    period: "2023",
    description: "Managed logistics and flow for 1000+ attendee women-centric conclave, ensuring smooth execution and impactful engagement.",
  },
  {
    role: "Lead Organizer",
    organization: "ISTE Technical Club, GNITS",
    period: "2024-Present",
    description: "Orchestrated college innovation fest with hackathons, speaker sessions, and live coding rounds; promoted technical collaboration and creativity",
  },
  {
    role: "Main Coordinator",
    organization: "GHMC SEEPC Initiative",
    period: "2025",
    description: "Mobilized student participation and ensured accurate data reporting for a city-wide civic initiative in collaboration with GHMC.",
  },
  {
    role: "Active Volunteer",
    organization: "NSS & Environmental Club",
    period: "2024-Present",
    description: "Contributed to outreach programs including blood donation drives, zero-waste campaigns, and sustainability awareness events.",
  },
  {
    role: "Event Volunteer",
    organization: "GNITS Moonlight Dinner",
    period: "2023",
    description: "Assisted in organizing GNITS’s cultural evening 'Moonlight Dinner'; supported event logistics and guest coordination, enhancing attendee experience.",
  },
];

const hobbies = [
  { icon: Music, name: "Singing", description: "Expressing through vocals and melodies" },
  { icon: TreePine, name: "Planting Trees", description: "Contributing to sustainability" },
  { icon: Palette, name: "Handmade Art Enthusiast", description: "Crafting creative artworks" },
  { icon: Code, name: "Coding", description: "Building and experimenting with tech" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">
            Get to know me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              I&apos;m an aspiring software engineer driven by full-stack development,
              sustainability-focused innovation, and building solutions with real-world
              impact. Currently pursuing Information Technology at GNITS and advancing
              through NxtWave CCBP 4.0, I&apos;ve developed projects spanning web
              development, machine learning, and zero-waste systems.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed">
              My technical foundation includes Python, JavaScript, MySQL, and modern
              frameworks like React, Node.js, and Flask. I&apos;ve built systems such as an
              automated Linux patch management platform, AI-powered handwriting-to-text
              conversion, and a leaf recognition application using deep learning,
              combining engineering precision with practical usability.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Beyond development, I actively lead and collaborate on impactful initiatives—from sustainability projects like zero-waste systems and nano-fertilizers to organizing AI-driven events and managing large-scale student programs. I continuously explore emerging technologies while building solutions that arenot just functional, but meaningful and scalable.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-card border-border">
              <CardContent className="p-6 text-center">
                <Code2 className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="text-3xl font-bold text-foreground mb-1">Fresher</h3>
                <p className="text-muted-foreground text-sm">Open to Work</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-6 text-center">
                <Briefcase className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="text-3xl font-bold text-foreground mb-1">15+</h3>
                <p className="text-muted-foreground text-sm">Projects Completed</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="text-3xl font-bold text-foreground mb-1">1000+</h3>
                <p className="text-muted-foreground text-sm">Problems solved in CodeChef</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-6 text-center">
                <Heart className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="text-3xl font-bold text-foreground mb-1">$4700</h3>
                <p className="text-muted-foreground text-sm">Seed Grant Secured</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Leadership */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
            <Users className="h-6 w-6 text-primary" />
            Leadership
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {leadership.map((item, index) => (
              <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold text-foreground mb-1">{item.role}</h4>
                  <p className="text-primary text-sm font-medium mb-2">{item.organization}</p>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Hobbies & Interests */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
            <Heart className="h-6 w-6 text-primary" />
            Hobbies & Interests
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {hobbies.map((hobby, index) => (
              <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors group">
                <CardContent className="p-6 text-center">
                  <hobby.icon className="h-10 w-10 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-foreground mb-1">{hobby.name}</h4>
                  <p className="text-muted-foreground text-xs">{hobby.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

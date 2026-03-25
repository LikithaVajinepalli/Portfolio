"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  { name: "GitHub", icon: Github, href: "https://github.com/LikithaVajinepalli" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/likitha-vajinepalli-3a54a6293/" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com/yourusername" },
  { name: "Email", icon: Mail, href: "mailto:likithavajinepalli@gmail.com" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid md:grid-cols-3 gap-12">
          {/* About */}
          <div className="space-y-4">
            <Link
              href="#home"
              className="text-2xl font-bold text-primary inline-block"
            >
              {"Likitha Vajinepalli"}
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              A detail-driven developer focused on building seamless, high-performance digital experiences.Turning ideas into scalable solutions, one line of code at a time.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <span className="block text-foreground font-medium">Email</span>
                <Link
                  href="mailto:likithavajinepalli@gmail.com"
                  className="hover:text-primary transition-colors"
                >
                  likithavajinepalli@gmail.com
                </Link>
              </li>
              <li>
                <span className="block text-foreground font-medium">Phone</span>
                <Link
                  href="tel:+91 9603931243"
                  className="hover:text-primary transition-colors"
                >
                  +91 9603931243
                </Link>
              </li>
              <li>
                <span className="block text-foreground font-medium">Location</span>
                <span>Hyderabad, Telangana, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> by Likitha Vajinepalli
            <span className="mx-2">•</span>
            &copy; {new Date().getFullYear()} All rights reserved
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={scrollToTop}
            className="group"
          >
            <ArrowUp className="h-4 w-4 mr-2 group-hover:-translate-y-0.5 transition-transform" />
            Back to top
          </Button>
        </div>
      </div>
    </footer>
  );
}

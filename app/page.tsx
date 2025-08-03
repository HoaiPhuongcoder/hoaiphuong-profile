"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  Code,
  Palette,
  Smartphone,
  Star,
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  Facebook,
} from "lucide-react";
import Image from "next/image";
import { FloatingParticles } from "@/components/floating-particles";
import { TypingText } from "@/components/typing-text";
import { ScrollReveal } from "@/components/scroll-reveal";

export default function Portfolio() {
  const skills = [
    "React",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Shadcn UI",
    "Zustand",
    "React Query",
    "React Router",
    "React Hook Form",
    "Zod",
    "SCSS",
    "Node.js",
    "Express.js",
    "JWT",
    "O2Auth",
    "SQL server",
    "MongoDB",
    "Git",
    "Vercel",
    "Figma",
    "Responsive Design",
    "REST APIs",
  ];

  const education = [
    {
      degree: "Bachelor of Computer Science",
      school: "University of Technology",
      location: "Ho Chi Minh City, Vietnam",
      period: "2019 - 2023",
      gpa: "3.8/4.0",
      description:
        "Specialized in Software Engineering with focus on Web Development and User Interface Design.",
      achievements: [
        "Dean's List (4 semesters)",
        "Best Final Project Award",
        "Programming Contest Winner",
      ],
    },
    {
      degree: "Frontend Development Bootcamp",
      school: "TechMaster Academy",
      location: "Online",
      period: "2022",
      gpa: "Completed with Distinction",
      description:
        "Intensive 6-month program covering modern frontend technologies and industry best practices.",
      achievements: [
        "Top 5% of cohort",
        "Capstone Project Excellence",
        "Peer Mentoring Award",
      ],
    },
  ];

  const certifications = [
    {
      name: "React Developer Certification",
      issuer: "Meta",
      date: "2023",
      credentialId: "META-REACT-2023-001",
      image: "/placeholder.svg?height=60&width=60",
      skills: ["React", "JSX", "Hooks", "State Management"],
      link: "https://www.example.com/react-cert", // Example link
    },
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2023",
      credentialId: "AWS-CCP-2023-456",
      image: "/placeholder.svg?height=60&width=60",
      skills: ["Cloud Computing", "AWS Services", "Security", "Pricing"],
      link: "https://www.example.com/aws-cert", // Example link
    },
    {
      name: "Google UX Design Certificate",
      issuer: "Google",
      date: "2022",
      credentialId: "GOOGLE-UX-2022-789",
      image: "/placeholder.svg?height=60&width=60",
      skills: ["User Research", "Wireframing", "Prototyping", "Figma"],
      link: "https://www.example.com/google-ux-cert", // Example link
    },
    {
      name: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "2022",
      credentialId: "FCC-JS-2022-123",
      image: "/placeholder.svg?height=60&width=60",
      skills: [
        "JavaScript",
        "Algorithms",
        "Data Structures",
        "Problem Solving",
      ],
      link: "https://www.example.com/fcc-js-cert", // Example link
    },
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A modern e-commerce platform built with React and Next.js, featuring payment integration and product management.",
      image: "/placeholder.svg?height=200&width=300",
      tech: ["React", "Next.js", "TypeScript", "Stripe"],
      github: "#",
      demo: "#",
      featured: true,
    },
    {
      title: "Task Management App",
      description:
        "Intuitive task management application with drag & drop functionality and real-time collaboration.",
      image: "/placeholder.svg?height=200&width=300",
      tech: ["Vue.js", "Node.js", "Socket.io", "MongoDB"],
      github: "#",
      demo: "#",
      featured: true,
    },
    {
      title: "Weather Dashboard",
      description:
        "Interactive weather dashboard with charts, 7-day forecast, and beautiful responsive interface.",
      image: "/placeholder.svg?height=200&width=300",
      tech: ["React", "D3.js", "OpenWeather API", "Tailwind"],
      github: "#",
      demo: "#",
      featured: false,
    },
  ];

  const typingTexts = [
    "Frontend Developer",
    "UI/UX Enthusiast",
    "React Specialist",
    "Creative Coder",
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      <FloatingParticles />

      {/* Background Gradient Mesh */}
      <div className="fixed inset-0 bg-gradient-mesh pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full glass-effect z-50 border-b border-purple-500/20">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold gradient-text animate-glow">
            HoaiPhuong
          </h1>
          <div className="hidden md:flex space-x-6">
            {[
              "About",
              "Skills",
              "Education",
              "Certifications",
              "Projects",
              "Contact",
            ].map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById(item.toLowerCase());
                  if (element) {
                    element.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }}
                className="hover:text-purple-400 transition-all duration-300 hover:scale-110 relative group cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 min-h-screen flex items-center relative">
        <div className="container mx-auto text-center relative z-10">
          <ScrollReveal animation="scale-in">
            <div className="mb-8">
              <div className="relative inline-block mb-6 p-3 rounded-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 shadow-xl">
                <Image
                  src="/placeholder.svg?height=150&width=150"
                  alt="Profile"
                  width={150}
                  height={150}
                  className="rounded-full mx-auto border-6 border-purple-500/70 animate-glow animate-float"
                />
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-green-500 rounded-full animate-pulse border-2 border-white flex items-center justify-center">
                  <span className="sr-only">Online status</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-slide-up">
                Hello, I'm{" "}
                <span className="gradient-text">Nguyen Hoai Phuong</span>
              </h1>

              <div className="text-xl md:text-2xl text-purple-300 mb-8 h-8">
                <TypingText texts={typingTexts} className="font-semibold" />
              </div>

              <ScrollReveal animation="fade-in" delay={800}>
                <p className="text-lg max-w-2xl mx-auto mb-8 text-gray-300 leading-relaxed">
                  I am a Frontend Developer passionate about creating amazing
                  web experiences with clean code and beautiful design. While
                  specializing in React and modern frontend technologies, I also
                  have a solid understanding of Node.js and Express.js to build
                  full-stack solutions.
                </p>
              </ScrollReveal>

              <ScrollReveal animation="slide-up" delay={1000}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 animate-glow"
                  >
                    <Download className="w-4 h-4" />
                    Download CV
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="gap-2 glass-effect border-purple-500/50 hover:bg-purple-500/20 transform hover:scale-105 transition-all duration-300 bg-transparent"
                  >
                    <Mail className="w-4 h-4" />
                    Contact Me
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="gap-2 glass-effect border-purple-500/50 hover:bg-purple-500/20 transform hover:scale-105 transition-all duration-300 bg-transparent"
                    asChild
                  >
                    <a
                      href="https://github.com/your-github"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="gap-2 glass-effect border-purple-500/50 hover:bg-purple-500/20 transform hover:scale-105 transition-all duration-300 bg-transparent"
                    asChild
                  >
                    <a
                      href="https://facebook.com/your-facebook"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Facebook className="w-4 h-4" />
                      Facebook
                    </a>
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-purple-500/20 rounded-full animate-float blur-xl"></div>
        <div className="absolute top-1/3 right-10 w-32 h-32 bg-pink-500/20 rounded-full animate-float-delayed blur-xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-blue-500/20 rounded-full animate-float blur-xl"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 relative">
        <div className="container mx-auto">
          <ScrollReveal animation="slide-up">
            <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
              About Me
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Code,
                title: "Clean Code",
                desc: "Writing maintainable, scalable code following industry best practices and standards.",
                delay: 0,
              },
              {
                icon: Palette,
                title: "UI/UX Design",
                desc: "Creating intuitive user interfaces and exceptional user experiences.",
                delay: 200,
              },
              {
                icon: Smartphone,
                title: "Responsive Design",
                desc: "Building responsive web applications that work seamlessly across all devices.",
                delay: 400,
              },
            ].map((item, index) => (
              <ScrollReveal key={index} animation="slide-up" delay={item.delay}>
                <Card className="glass-effect border-purple-500/30 hover:border-purple-400/50 transition-all duration-300 hover:transform hover:scale-105 group">
                  <CardHeader>
                    <item.icon className="w-8 h-8 text-purple-400 mb-2 group-hover:scale-110 transition-transform duration-300" />
                    <CardTitle className="text-white group-hover:text-purple-300 transition-colors duration-300">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 relative">
        <div className="container mx-auto">
          <ScrollReveal animation="slide-up">
            <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
              Technical Skills
            </h2>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-4 justify-center">
              {skills.map((skill, index) => (
                <ScrollReveal
                  key={index}
                  animation="scale-in"
                  delay={index * 50}
                >
                  <Badge
                    variant="secondary"
                    className="text-base py-3 px-6 glass-effect border-2 border-purple-500/50 hover:border-purple-400/80 hover:bg-purple-500/30 transition-all duration-300 hover:scale-110 cursor-default font-semibold text-white hover:text-purple-100 shadow-lg hover:shadow-purple-500/25"
                  >
                    {skill}
                  </Badge>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 px-4 relative">
        <div className="container mx-auto">
          <ScrollReveal animation="slide-up">
            <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
              Education
            </h2>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto space-y-8">
            {education.map((edu, index) => (
              <ScrollReveal
                key={index}
                animation="slide-in-left"
                delay={index * 200}
              >
                <Card className="glass-effect border-purple-500/30 hover:border-purple-400/50 transition-all duration-300 hover:transform hover:scale-[1.02] group">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between flex-wrap gap-4">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-300 border border-purple-500/30">
                          <GraduationCap className="w-8 h-8 text-purple-400" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300 mb-1">
                            {edu.degree}
                          </CardTitle>
                          <p className="text-lg text-purple-300 font-semibold mb-2">
                            {edu.school}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span className="font-medium">{edu.period}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span>{edu.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        <Badge
                          variant="outline"
                          className="border-2 border-green-500/60 text-green-400 bg-green-500/10 px-3 py-1 text-sm font-semibold"
                        >
                          GPA: {edu.gpa}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="mb-6">
                      <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed text-base">
                        {edu.description}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-purple-300 mb-3 flex items-center gap-2">
                        <Award className="w-4 h-4" />
                        Key Achievements
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {edu.achievements.map((achievement, achIndex) => (
                          <div
                            key={achIndex}
                            className="flex items-center gap-2 p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 transition-colors duration-300"
                          >
                            <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                            <span className="text-sm text-gray-300 font-medium">
                              {achievement}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-16 px-4 relative">
        <div className="container mx-auto">
          <ScrollReveal animation="slide-up">
            <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
              Certifications
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <ScrollReveal
                key={index}
                animation="slide-up"
                delay={index * 150}
              >
                <Card className="glass-effect border-purple-500/30 hover:border-purple-400/50 transition-all duration-300 hover:transform hover:scale-105 group h-full">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <Image
                          src={cert.image || "/placeholder.svg"}
                          alt={cert.issuer}
                          width={60}
                          height={60}
                          className="rounded-lg border border-purple-500/30 group-hover:border-purple-400/50 transition-colors duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-white group-hover:text-purple-300 transition-colors duration-300 text-lg flex items-center justify-between">
                          {cert.name}
                          {cert.link && (
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-purple-400 hover:text-purple-300 transition-colors duration-300 ml-2 p-1 rounded-full hover:bg-purple-500/20"
                              aria-label={`View ${cert.name} credential`}
                            >
                              <ExternalLink className="w-5 h-5" />
                            </a>
                          )}
                        </CardTitle>
                        <p className="text-purple-300 font-semibold">
                          {cert.issuer}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {cert.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <Award className="w-4 h-4" />
                            ID: {cert.credentialId}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <h4 className="text-sm font-semibold text-purple-300 mb-2">
                        Skills Covered:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill, skillIndex) => (
                          <Badge
                            key={skillIndex}
                            variant="outline"
                            className="text-xs border-purple-500/50 text-purple-300 hover:bg-purple-500/20 transition-colors duration-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 relative">
        <div className="container mx-auto">
          <ScrollReveal animation="slide-up">
            <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
              Featured Projects
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <ScrollReveal
                key={index}
                animation="slide-up"
                delay={index * 200}
              >
                <Card className="glass-effect border-purple-500/30 hover:border-purple-400/50 overflow-hidden group hover:transform hover:scale-105 transition-all duration-500 relative">
                  {project.featured && (
                    <div className="absolute top-4 right-4 z-10">
                      <Star className="w-5 h-5 text-yellow-400 fill-current animate-pulse" />
                    </div>
                  )}

                  <div className="aspect-video relative overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  <CardHeader>
                    <CardTitle className="flex items-center justify-between text-white group-hover:text-purple-300 transition-colors duration-300">
                      {project.title}
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="hover:bg-purple-500/20"
                          asChild
                        >
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="hover:bg-purple-500/20"
                          asChild
                        >
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      </div>
                    </CardTitle>
                    <CardDescription className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                      {project.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="outline"
                          className="text-sm py-1.5 px-3 border-purple-500/60 text-purple-200 hover:bg-purple-500/30 transition-colors duration-300 font-medium"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 relative">
        <div className="container mx-auto text-center">
          <ScrollReveal animation="slide-up">
            <h2 className="text-3xl font-bold mb-8 gradient-text">
              Get In Touch
            </h2>
          </ScrollReveal>

          <ScrollReveal animation="fade-in" delay={200}>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              I'm always open to discussing new projects and opportunities. Feel
              free to reach out through any of the channels below!
            </p>
          </ScrollReveal>

          <ScrollReveal animation="slide-up" delay={400}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              {[
                {
                  icon: Mail,
                  text: "alex.johnson@example.com",
                  href: "mailto:alex.johnson@example.com",
                },
                { icon: Github, text: "GitHub", href: "https://github.com" },
                {
                  icon: Linkedin,
                  text: "LinkedIn",
                  href: "https://linkedin.com",
                },
              ].map((contact, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="lg"
                  className="gap-2 glass-effect border-purple-500/50 hover:bg-purple-500/20 hover:border-purple-400/70 transform hover:scale-105 transition-all duration-300 bg-transparent"
                  asChild
                >
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <contact.icon className="w-4 h-4" />
                    {contact.text}
                  </a>
                </Button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-purple-500/30 glass-effect">
        <div className="container mx-auto text-center text-gray-400">
          <ScrollReveal animation="fade-in">
            <p>&copy; 2024 Alex Johnson. All rights reserved.</p>
          </ScrollReveal>
        </div>
      </footer>
    </div>
  );
}

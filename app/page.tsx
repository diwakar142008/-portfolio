"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
  ChevronRight,
  Award,
  Briefcase,
  GraduationCap,
  Terminal,
  Brain,
  MessageSquare,
  Search,
  Bot,
  FlaskConical,
  Cpu,
  FileText,
  Sparkles,
  Target,
  BookOpen,
} from "lucide-react";
import { Typewriter } from "@/components/typewriter";
import { NeuralNetwork } from "@/components/neural-network";
import { ParticleSystem } from "@/components/particle-system";
import { SkillRadarChart } from "@/components/skill-radar-chart";
import { LanguagesChart } from "@/components/languages-chart";
import { ActivityChart } from "@/components/activity-chart";
import { AIChat } from "@/components/ai-chat";

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setScrollProgress(scrollPercent);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main className="relative min-h-screen">
      {/* Scroll Progress */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Mouse Glow */}
      <div
        className="mouse-gow"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
        }}
      />

      {/* Aurora Background */}
      <div className="aurora" />

      {/* Particle System */}
      <ParticleSystem />

      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
      >
        <canvas id="neural-canvas" className="absolute inset-0 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1">
              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="gradient-text">DIWAKAR P</span>
              </motion.h1>

              <motion.p
                className="text-xl sm:text-2xl text-muted-foreground mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Building AI Systems That Solve Real Problems
              </motion.p>

              <div className="text-2xl sm:text-3xl font-semibold mb-8 h-12">
                <Typewriter
                  texts={[
                    "AI Engineer",
                    "ML Engineer",
                    "Open Source Contributor",
                    "Prompt Engineer",
                    "Hackathon Builder",
                  ]}
                />
              </div>

              <motion.div
                className="flex flex-wrap gap-4 mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Button variant="default" size="lg" asChild>
                  <a href="#projects">
                    View Projects
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="secondary" size="lg" asChild>
                  <a href="#" download>
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
                <Button variant="secondary" size="lg" asChild>
                  <a href="#contact">Contact Me</a>
                </Button>
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <StatCard value="9.4" label="CGPA / 10" />
                <StatCard value="Top 5%" label="Academic Rank" />
                <StatCard value="GSSoC" label="Contributor 2026" />
              </motion.div>
            </div>

            <div className="flex-1 flex justify-center">
              <ProfileCard />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Skills Section */}
      <SkillsSection />

      {/* Projects Section */}
      <ProjectsSection />

      {/* Experience Section */}
      <ExperienceSection />

      {/* Achievements Section */}
      <AchievementsSection />

      {/* Research Section */}
      <ResearchSection />

      {/* Certifications Section */}
      <CertificationsSection />

      {/* GitHub Section */}
      <GitHubSection />

      {/* Contact Section */}
      <ContactSection />

      {/* AI Assistant */}
      <AIChat />
    </main>
  );
}

// Navigation Component
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = document.querySelectorAll("section");
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#achievements", label: "Achievements" },
    { href: "#research", label: "Research" },
    { href: "#certifications", label: "Certifications" },
    { href: "#github", label: "GitHub" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full glass transition-all duration-300 ${scrolled ? "shadow-2xl" : ""}`}
    >
      <div className="flex items-center gap-6 flex-wrap justify-center">
        <a href="#home" className="text-xl font-bold gradient-text">
          DP
        </a>
        <div className="nav-items flex gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link px-3 py-1 rounded-full text-sm transition-all ${
                activeSection === item.href.slice(1)
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

// Stat Card Component
function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass-card px-6 py-4">
      <div className="text-2xl font-bold text-primary">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

// Profile Card Component
function ProfileCard() {
  return (
    <motion.div
      className="glass-card p-8 max-w-sm relative overflow-hidden"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 animate-shimmer" />
      <div className="relative">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center text-3xl font-bold">
          DP
        </div>
        <h3 className="text-2xl font-bold text-center mb-2">Diwakar P</h3>
        <p className="text-center text-muted-foreground mb-6">AI Engineer</p>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Location:</span>
            <span>Kanchipuram, TN</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Education:</span>
            <span>B.Tech AI&DS</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">College:</span>
            <span>Panimalar EC</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Year:</span>
            <span>2025-2029</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// About Section
function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 gradient-text">
            About Me
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Passionate about building intelligent systems that make a difference
          </p>

          <div className="glass-card p-8 mb-12">
            <p className="text-lg leading-relaxed text-muted-foreground mb-6">
              I'm a 2nd-year{" "}
              <span className="text-primary font-semibold">
                AI & Data Science
              </span>{" "}
              student at Panimalar Engineering College with a CGPA of{" "}
              <span className="text-primary font-semibold">9.4/10</span>,
              ranking in the{" "}
              <span className="text-primary font-semibold">top 5%</span> of my
              cohort. My journey in AI began with a fascination for how machines
              can learn and make decisions, and has evolved into a deep passion
              for building practical AI solutions.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I specialize in{" "}
              <span className="text-secondary font-semibold">
                Generative AI
              </span>
              ,{" "}
              <span className="text-secondary font-semibold">
                Large Language Models
              </span>
              ,{" "}
              <span className="text-secondary font-semibold">
                RAG pipelines
              </span>
              , and{" "}
              <span className="text-secondary font-semibold">AI Agents</span>. I
              believe in learning by building, which is why I've contributed to
              open source, participated in hackathons, and developed projects
              that solve real-world problems.
            </p>
          </div>

          <h3 className="text-2xl font-bold mb-8 text-center">
            Current Interests
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <InterestCard
              icon={<Brain />}
              title="Generative AI"
              description="Exploring LLMs, diffusion models, and creative AI applications"
            />
            <InterestCard
              icon={<MessageSquare />}
              title="NLP & LLMs"
              description="Building intelligent conversational systems and text analysis tools"
            />
            <InterestCard
              icon={<Search />}
              title="RAG Systems"
              description="Creating retrieval-augmented generation pipelines for knowledge bases"
            />
            <InterestCard
              icon={<Bot />}
              title="AI Agents"
              description="Developing autonomous agents that can reason and take actions"
            />
            <InterestCard
              icon={<Target />}
              title="Prompt Engineering"
              description="Mastering the art of crafting effective prompts for LLMs"
            />
            <InterestCard
              icon={<BookOpen />}
              title="Deep Learning"
              description="Neural networks, CNNs, RNNs, and transformer architectures"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InterestCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      className="glass-card p-6"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-3xl mb-3 text-primary">{icon}</div>
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-muted-foreground text-sm">{description}</p>
    </motion.div>
  );
}

// Skills Section
function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Programming",
      icon: <Terminal className="w-6 h-6" />,
      skills: [
        { name: "Python", level: 95 },
        { name: "JavaScript", level: 85 },
        { name: "C/C++", level: 80 },
      ],
    },
    {
      title: "AI & Machine Learning",
      icon: <Brain className="w-6 h-6" />,
      skills: [
        { name: "Machine Learning", level: 90 },
        { name: "Deep Learning", level: 85 },
        { name: "NLP", level: 88 },
        { name: "Generative AI / LLMs", level: 92 },
        { name: "RAG / LangChain", level: 87 },
      ],
    },
    {
      title: "Frontend",
      icon: <Sparkles className="w-6 h-6" />,
      skills: [
        { name: "HTML/CSS", level: 90 },
        { name: "React", level: 85 },
        { name: "Tailwind CSS", level: 88 },
      ],
    },
    {
      title: "Backend & Tools",
      icon: <FlaskConical className="w-6 h-6" />,
      skills: [
        { name: "Flask", level: 85 },
        { name: "Git/GitHub", level: 90 },
        { name: "AWS / Cloud", level: 75 },
        { name: "Supabase / Twilio", level: 80 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 gradient-text">
            Skills & Technologies
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.title}
                className="glass-card p-6"
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="text-primary">{category.icon}</div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="glass-card p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">
              Skill Overview
            </h3>
            <SkillRadarChart />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref}>
      <div className="flex justify-between mb-2">
        <span className="font-medium">{name}</span>
        <span className="text-primary">{level}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-secondary"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

// Projects Section
function ProjectsSection() {
  const [filter, setFilter] = useState("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "VoteBot — AI Election Assistant",
      description:
        "Intelligent election assistant powered by Llama 4 Scout via Groq API. Helps voters make informed decisions with real-time candidate information and election data analysis.",
      tech: ["React", "Vite", "Groq API", "Llama 4", "Render"],
      category: ["ai", "web"],
      achievement: "PromptWars Virtual Challenge 2 Runner-Up",
      emoji: "🗳️",
    },
    {
      title: "CarbonTrack — AI Sustainability Platform",
      description:
        "AI-powered sustainability platform that tracks and analyzes carbon footprint using machine learning algorithms.",
      tech: ["Python", "ML", "Data Analysis", "Visualization"],
      category: ["ai", "web"],
      emoji: "🌱",
    },
    {
      title: "RAG-Based Document Assistant",
      description:
        "Intelligent document Q&A system using RAG architecture with LangChain, FAISS vector database, and Ollama.",
      tech: ["Python", "LangChain", "FAISS", "Ollama", "RAG"],
      category: ["ai"],
      emoji: "📄",
    },
    {
      title: "AI Scheme Finder",
      description:
        "NLP-powered application that helps users discover relevant government schemes using natural language processing.",
      tech: ["Flask", "NLP", "Scikit-learn", "Python"],
      category: ["ai", "web"],
      emoji: "🏛️",
    },
    {
      title: "FireGuard — IoT Fire Detection",
      description:
        "IoT-based emergency fire risk detection system using ESP32, Supabase, and Twilio for instant SMS alerts.",
      tech: ["ESP32", "Supabase", "Twilio", "IoT"],
      category: ["iot", "ai"],
      achievement: "Conference Paper — PECTEAM 2K26",
      emoji: "🔥",
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category.includes(filter));

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            AI-powered solutions I've built to solve real-world problems
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {["all", "ai", "web", "iot"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-full transition-all ${
                  filter === f
                    ? "bg-primary text-background"
                    : "glass hover:border-primary"
                }`}
              >
                {f === "all"
                  ? "All Projects"
                  : f === "ai"
                    ? "AI/ML"
                    : f === "web"
                      ? "Web Dev"
                      : "IoT"}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                className="glass-card overflow-hidden group"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-6xl">
                  {project.emoji}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {project.achievement && (
                    <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <p className="text-yellow-400 text-xs font-semibold">
                        🏆 {project.achievement}
                      </p>
                    </div>
                  )}
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="text-primary hover:text-accent transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    {project.title.includes("VoteBot") && (
                      <a
                        href="#"
                        className="text-primary hover:text-accent transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Experience Section
function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      year: "2026",
      title: "GirlScript Summer of Code",
      role: "Open Source Contributor",
      description:
        "Selected from 35,000+ applicants to contribute to open source projects. Working on real-world projects with mentorship from industry experts.",
      tags: ["Open Source", "GitHub", "Collaboration"],
    },
    {
      year: "2025 - Present",
      title: "AI Research & Development",
      role: "Independent Researcher",
      description:
        "Conducting research in LLMs, RAG systems, and AI agents. Building practical applications and contributing to the AI community through open source.",
      tags: ["Research", "AI/ML"],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 gradient-text">
            Experience
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            My journey in open source and professional development
          </p>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary to-secondary" />
            <div className="space-y-12">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={exp.title}
                  className={`relative flex items-center ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: idx * 0.2 }}
                >
                  <div className="glass-card p-6 w-full md:w-5/12">
                    <div className="text-primary font-semibold mb-2">
                      {exp.year}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
                    <p className="text-secondary mb-3">{exp.role}</p>
                    <p className="text-muted-foreground text-sm mb-4">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Achievements Section
function AchievementsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const achievements = [
    {
      icon: "🏆",
      title: "GSSoC 2026 Contributor",
      description:
        "Selected from 35,000+ applicants for GirlScript Summer of Code 2026",
    },
    {
      icon: "🥈",
      title: "PromptWars Runner-Up",
      description:
        "Virtual Challenge 2 Runner-Up for AI-powered election assistant (VoteBot)",
    },
    {
      icon: "🥈",
      title: "EDGEX Hackathon Runner-Up",
      description: "Recognition for innovative IoT and AI solution development",
    },
    {
      icon: "📄",
      title: "Conference Paper Presenter",
      description:
        "Presented research on IoT-Based Emergency Fire Risk Detection at PECTEAM 2K26",
    },
    {
      icon: "☁️",
      title: "AWS Certified",
      description:
        "Multiple AWS certifications in cloud computing and AI services",
    },
    {
      icon: "🎓",
      title: "Top 5% Academic Rank",
      description: "Maintaining 9.4 CGPA in B.Tech AI & Data Science program",
    },
  ];

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 gradient-text">
            Achievements
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Milestones and recognition in my journey
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={achievement.title}
                className="glass-card p-6 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <h3 className="text-lg font-bold mb-2">{achievement.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <CounterCard target={5} label="Projects Built" />
            <CounterCard target={35000} label="GSSoC Applicants" />
            <CounterCard target={4} label="Hackathons" />
            <CounterCard target={10} label="Certifications" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CounterCard({ target, label }: { target: number; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current < target) {
          setCount(Math.ceil(current));
        } else {
          setCount(target);
          clearInterval(timer);
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-bold text-primary mb-2">
        {count.toLocaleString()}
      </div>
      <div className="text-muted-foreground text-sm">{label}</div>
    </div>
  );
}

// Research Section
function ResearchSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="research" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 gradient-text">
            AI Research & Innovation
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Exploring the frontiers of artificial intelligence
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">
                Research Interests
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: <Brain />,
                    title: "Large Language Models",
                    desc: "Exploring architecture, training, and fine-tuning of modern LLMs",
                  },
                  {
                    icon: <Search />,
                    title: "Retrieval-Augmented Generation",
                    desc: "Building efficient RAG pipelines for knowledge-intensive tasks",
                  },
                  {
                    icon: <MessageSquare />,
                    title: "Natural Language Processing",
                    desc: "Text understanding, generation, and semantic analysis",
                  },
                  {
                    icon: <Bot />,
                    title: "AI Agents",
                    desc: "Autonomous systems that can reason, plan, and execute tasks",
                  },
                  {
                    icon: <Target />,
                    title: "Prompt Engineering",
                    desc: "Advanced techniques for LLM interaction and optimization",
                  },
                ].map((item, idx) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="text-2xl text-primary">{item.icon}</div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">
                Conference Paper
              </h3>
              <div className="mb-6">
                <div className="text-5xl mb-4">📄</div>
                <h4 className="text-xl font-bold mb-3">
                  IoT-Based Emergency Fire Risk Detection
                </h4>
                <p className="text-muted-foreground mb-4">
                  Novel IoT system for early fire detection and risk assessment
                  using sensor networks and AI-powered analysis.
                </p>
              </div>
              <div className="p-4 bg-secondary/10 border border-secondary/30 rounded-lg">
                <p className="text-secondary font-semibold">Presented at</p>
                <p className="text-xl font-bold mt-1">PECTEAM 2K26</p>
                <p className="text-muted-foreground text-sm mt-2">
                  International Conference on Emerging Technologies
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Certifications Section
function CertificationsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certifications = [
    {
      badge: "🎓",
      title: "RAG for Beginners",
      issuer: "AWS + Kyndryl",
      description:
        "Learn fundamentals of Retrieval-Augmented Generation and build production-ready RAG applications",
    },
    {
      badge: "🚀",
      title: "AI Ascend 2026",
      issuer: "Industry Certification",
      description:
        "Comprehensive AI and machine learning certification program",
    },
    {
      badge: "💻",
      title: "Python & Excel",
      issuer: "Infosys",
      description: "Python programming and Excel data analysis certification",
    },
    {
      badge: "⚙️",
      title: "C++ Programming",
      issuer: "Professional Certification",
      description:
        "Advanced C++ programming and object-oriented design principles",
    },
  ];

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 gradient-text">
            Certifications
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Professional certifications and courses completed
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                className="glass-card p-6 relative overflow-hidden group"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-2xl mb-4">
                    {cert.badge}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{cert.title}</h3>
                  <p className="text-primary text-sm mb-3">{cert.issuer}</p>
                  <p className="text-muted-foreground text-xs mb-4">
                    {cert.description}
                  </p>
                  <a
                    href="#"
                    className="text-primary hover:text-accent text-sm transition-colors"
                  >
                    Verify Certificate →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// GitHub Section
function GitHubSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="github" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 gradient-text">
            GitHub Activity
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            My open source contributions and coding activity
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <StatCard value="15+" label="Repositories" />
            <StatCard value="500+" label="Contributions" />
            <StatCard value="10+" label="Pull Requests" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-6 text-center">
                Languages Used
              </h3>
              <LanguagesChart />
            </div>
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-6 text-center">
                Contribution Activity
              </h3>
              <ActivityChart />
            </div>
          </div>

          <div className="text-center">
            <Button variant="default" size="lg" asChild>
              <a
                href="https://github.com/diwakar142008142008"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 h-4 w-4" />
                View GitHub Profile
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 gradient-text">
            Get In Touch
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Let's collaborate and build something amazing together
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <form className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    required
                  />
                </div>
                <Button variant="default" size="lg" className="w-full">
                  Send Message
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>

            <div className="space-y-6">
              <div className="glass-card p-6">
                <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-primary">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground text-sm">Email</p>
                      <a
                        href="mailto:diwakar142008@gmail.com"
                        className="text-primary hover:text-accent"
                      >
                        diwakar142008@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary/10 border border-secondary/30 rounded-lg flex items-center justify-center text-secondary">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground text-sm">LinkedIn</p>
                      <a
                        href="https://www.linkedin.com/in/diwakar142008142008/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-secondary hover:text-accent"
                      >
                        linkedin.com/in/diwakar
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent/10 border border-accent/30 rounded-lg flex items-center justify-center text-accent">
                      <Github className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-muted-foreground text-sm">GitHub</p>
                      <a
                        href="https://github.com/diwakar142008"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:text-primary"
                      >
                        github.com/diwakar
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-xl font-bold mb-4">Location</h3>
                <div className="flex items-start gap-4">
                  <div className="text-2xl">📍</div>
                  <div>
                    <p className="text-foreground">Kanchipuram, Tamil Nadu</p>
                    <p className="text-muted-foreground text-sm">India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

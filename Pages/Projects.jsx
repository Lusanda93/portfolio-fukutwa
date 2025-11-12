
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Sparkles, FileText, BarChart3, ArrowRight, MessageCircle, Users } from "lucide-react";
import { motion } from "framer-motion";
import NextPageButton from "@/components/NextPageButton";

export default function Projects() {
  const projects = [
    {
      title: "Custom Content Generator",
      icon: Sparkles,
      description: "An intuitive tool designed to help users generate tailored content based on selected parameters.",
      longDescription: "Ideal for marketers, writers, and educators looking to streamline their creative process. This tool leverages multiple AI models to create high-quality content with precision and consistency.",
      tools: ["ChatGPT", "Claude", "Gemini"],
      githubUrl: "https://github.com/Lusanda93",
      detailsUrl: createPageUrl("ProjectContentGenerator"),
      demoUrl: "https://lovable.dev/projects/442667cb-d97c-4a9c-a6b8-c81e8f1a14a3",
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "AI Resume Builder",
      icon: FileText,
      description: "A smart resume builder that uses AI to craft impactful resumes tailored to job roles and industries.",
      longDescription: "It simplifies the process while enhancing professional presentation. GPT-4 provides intelligent content generation while ensuring ATS-friendly formatting for maximum success.",
      tools: ["GPT-4", "PDF.co", "HTML/CSS"],
      githubUrl: "https://github.com/Lusanda93",
      detailsUrl: createPageUrl("ProjectResumeBuilder"),
      demoUrl: "https://studio-liart-two.vercel.app/",
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Sentiment Analysis Dashboard",
      icon: BarChart3,
      description: "A real-time dashboard that analyzes user-generated content to detect sentiment trends.",
      longDescription: "Useful for brands, researchers, and analysts tracking public opinion. By comparing multiple NLP models, it provides comprehensive insights into emotional tone and sentiment patterns.",
      tools: ["Hugging Face", "AWS Comprehend", "VaderSentiment", "Streamlit"],
      githubUrl: "https://github.com/Lusanda93",
      detailsUrl: createPageUrl("ProjectSentimentDashboard"),
      demoUrl: "https://sentiment-ai-1682327a.base44.app/",
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "AI Concept Chatbot",
      icon: MessageCircle,
      description: "A conversational AI prototype built to simulate human-like interactions.",
      longDescription: "It demonstrates natural language understanding and can be adapted for customer service or education. The chatbot answers foundational AI questions with accessibility and clarity for beginners.",
      tools: ["Dialogflow", "ChatGPT API", "Microsoft Bot Framework"],
      githubUrl: "https://github.com/Lusanda93",
      detailsUrl: "https://landbot.online/v3/H-3158721-8RT63U43IP36BDKN/index.html",
      color: "from-cyan-500 to-blue-600",
      sprint: "Sprint 1 | 22-26 September 2025",
      type: "Solo Project | No-Code AI"
    },
    {
      title: "Sector-Specific AI Prototype",
      icon: Users,
      description: "A Figma-based interactive prototype tailored for youth empowerment initiatives.",
      longDescription: "It showcases how AI can be customized for specific sectors and social impact. The project emphasized ethical considerations such as bias, fairness, and transparency in AI systems.",
      tools: ["Teachable Machine", "Lobe.ai", "Hugging Face Spaces", "Figma"],
      githubUrl: "https://github.com/Lusanda93",
      detailsUrl: "https://www.figma.com/proto/JHN39GavsiQxhZcvp4OgKV/Youth-in-Power-Teachable-Machine?node-id=1-4&t=7uQalgkrmz0ywgOD-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A4&show-proto-sidebar=1",
      color: "from-orange-500 to-red-600",
      sprint: "Week 2 | 29 September - 3 October 2025",
      type: "Group Project | Ethical AI"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-white text-gray-900 py-32 px-6 relative overflow-hidden border-b border-gray-200">
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 rounded-full border border-gray-200 mb-8">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <p className="text-sm font-medium tracking-wide text-gray-700">CAPACITI AI BOOTCAMP PROJECTS</p>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-8">AI Projects Portfolio</h1>
            <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
              Real-world AI projects demonstrating my growth in prompt engineering, 
              machine learning, and solution design. All available on GitHub.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid - Horizontal Layout */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="card-hover border-border/50 overflow-hidden bg-card/80 backdrop-blur-sm shadow-xl h-full flex flex-col">
                  {/* Icon Section */}
                  <div className={`bg-gradient-to-br ${project.color} p-12 flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent)]" />
                    <div className="relative w-24 h-24 bg-white/20 backdrop-blur-sm rounded-[2rem] flex items-center justify-center shadow-2xl">
                      <project.icon className="w-12 h-12 text-white" />
                    </div>
                  </div>

                  {/* Content Section */}
                  <CardHeader className="border-b border-border/60 p-6">
                    <CardTitle className="text-2xl font-bold text-foreground mb-3">
                      {project.title}
                    </CardTitle>
                    {project.sprint && (
                      <div className="mb-3">
                        <Badge className="bg-primary/10 text-primary border-primary/20 text-xs mb-2">
                          {project.sprint}
                        </Badge>
                        <Badge className="bg-accent/10 text-accent border-accent/20 text-xs ml-2">
                          {project.type}
                        </Badge>
                      </div>
                    )}
                    <p className="text-base text-muted-foreground leading-relaxed">{project.description}</p>
                  </CardHeader>

                  <CardContent className="p-6 space-y-6 flex-1 flex flex-col">
                    {/* Overview */}
                    <div className="flex-1">
                      <p className="text-muted-foreground leading-relaxed">{project.longDescription}</p>
                    </div>

                    {/* Tools */}
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <Badge key={tool} className="bg-primary/15 text-primary border-primary/30 px-3 py-1 text-xs font-semibold">
                          {tool}
                        </Badge>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3">
                      {project.demoUrl ? (
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="block">
                          <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-105">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </Button>
                        </a>
                      ) : project.detailsUrl.startsWith("http") ? (
                        <a href={project.detailsUrl} target="_blank" rel="noopener noreferrer" className="block">
                          <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-105">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Project
                          </Button>
                        </a>
                      ) : (
                        <Link to={project.detailsUrl}>
                          <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-105">
                            View Details
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      )}
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="block">
                        <Button size="sm" variant="outline" className="w-full font-semibold rounded-xl border-2 hover:bg-muted/50 transition-all hover:scale-105">
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl font-bold text-foreground">
              Want to see more or collaborate?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Check out my full portfolio on GitHub or get in touch to discuss opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
              <a href="https://github.com/Lusanda93" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-foreground hover:bg-foreground/90 text-background gap-3 px-10 py-7 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  <Github className="w-6 h-6" />
                  Visit GitHub Profile
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <NextPageButton currentPageName="Projects" />
    </div>
  );
}

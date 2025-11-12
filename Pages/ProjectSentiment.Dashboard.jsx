import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Github, BarChart3, CheckCircle, Lightbulb, Code } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectSentimentDashboard() {
  const tools = [
    {
      name: "Hugging Face",
      description: "Repository of pre-trained machine learning models",
      use: "Access to state-of-the-art NLP models for sentiment analysis"
    },
    {
      name: "AWS Comprehend",
      description: "NLP service for sentiment and entity analysis",
      use: "Cloud-based sentiment analysis with enterprise-grade reliability"
    },
    {
      name: "VaderSentiment",
      description: "Rule-based sentiment analysis tool for social media",
      use: "Specialized analysis for social media text and informal language"
    },
    {
      name: "Streamlit",
      description: "Python framework for building interactive ML apps",
      use: "Creating an intuitive, interactive dashboard interface"
    }
  ];

  const features = [
    "Real-time sentiment analysis of text inputs",
    "Comparison across multiple NLP models",
    "Visual dashboard with interactive charts",
    "Model accuracy comparison reports",
    "Support for batch text processing",
    "Export functionality for analysis results"
  ];

  const learnings = [
    {
      title: "NLP Model Comparison",
      description: "Learned to evaluate and compare different NLP models, understanding their strengths, weaknesses, and appropriate use cases."
    },
    {
      title: "Data Visualization",
      description: "Gained experience in presenting complex ML results through clear, interactive visualizations that make insights accessible."
    },
    {
      title: "Model Performance",
      description: "Developed understanding of how to measure and communicate model accuracy, precision, and recall in real-world applications."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-6xl mx-auto">
          <Link to={createPageUrl("Projects")}>
            <Button variant="ghost" className="text-white hover:bg-white/10 mb-8 -ml-2">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Projects
            </Button>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-8 shadow-2xl">
              <BarChart3 className="w-12 h-12 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Sentiment Analysis Dashboard</h1>
            <p className="text-2xl text-white/90 max-w-3xl font-light leading-relaxed">
              An interactive dashboard that analyzes sentiment from text using multiple NLP tools 
              and provides comprehensive model accuracy comparisons.
            </p>
            
            <div className="flex flex-wrap gap-3 mt-8">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm">
                NLP
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm">
                Sentiment Analysis
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm">
                Data Visualization
              </Badge>
            </div>

            <div className="flex gap-4 mt-8">
              <a href="https://github.com/Lusanda93" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-white text-green-700 hover:bg-white/95 font-semibold px-8 py-6 rounded-xl shadow-xl">
                  <Github className="w-5 h-5 mr-2" />
                  View on GitHub
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-4xl font-bold text-foreground mb-6">Project Overview</h2>
                <div className="prose prose-lg max-w-none space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    The Sentiment Analysis Dashboard is an exploration into the world of Natural Language 
                    Processing (NLP) and how different models interpret emotional tone in text. This project 
                    demonstrates the practical application of multiple NLP services working in concert.
                  </p>
                  <p>
                    By integrating Hugging Face's transformer models, AWS Comprehend's enterprise-grade NLP, 
                    and VaderSentiment's social media-optimized analysis, the dashboard provides a comprehensive 
                    view of sentiment across different analytical approaches. This multi-model strategy reveals 
                    both consensus and disagreement, offering deeper insights into text sentiment.
                  </p>
                  <p>
                    The project taught me that sentiment analysis is not a one-size-fits-all solution. Different 
                    models excel in different contexts: VaderSentiment shines with social media text, while AWS 
                    Comprehend offers more nuanced analysis for formal writing. Understanding these distinctions 
                    is crucial for building effective NLP applications.
                  </p>
                  <p>
                    Built with Streamlit, the interactive dashboard allows users to input text, compare model 
                    outputs side-by-side, and visualize sentiment trends. The comparison reports include accuracy 
                    metrics validated against manually labeled datasets, providing transparency into model performance.
                  </p>
                </div>
              </motion.div>

              {/* Key Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h2 className="text-4xl font-bold text-foreground mb-6">Key Features</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <Card key={index} className="border-border/50 bg-card/80 backdrop-blur-sm">
                      <CardContent className="p-6 flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                        <p className="text-muted-foreground">{feature}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>

              {/* Tools & Technologies */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h2 className="text-4xl font-bold text-foreground mb-6">Tools & Technologies</h2>
                <div className="space-y-6">
                  {tools.map((tool, index) => (
                    <Card key={index} className="card-hover border-border/50 bg-card/80 backdrop-blur-sm">
                      <CardContent className="p-8">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                            <Code className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-xl text-foreground mb-2">{tool.name}</h3>
                            <p className="text-muted-foreground mb-3">{tool.description}</p>
                            <p className="text-sm text-primary font-medium">Use Case: {tool.use}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>

              {/* Key Learnings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <h2 className="text-4xl font-bold text-foreground mb-6">Key Learnings</h2>
                <div className="space-y-6">
                  {learnings.map((learning, index) => (
                    <Card key={index} className="border-border/50 bg-card/80 backdrop-blur-sm">
                      <CardContent className="p-8">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                            <Lightbulb className="w-6 h-6 text-accent" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xl text-foreground mb-2">{learning.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{learning.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-xl sticky top-6">
                  <CardHeader>
                    <CardTitle className="text-2xl">Project Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Program</h4>
                      <p className="text-muted-foreground">CAPACITI AI Bootcamp</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Duration</h4>
                      <p className="text-muted-foreground">2024</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Category</h4>
                      <p className="text-muted-foreground">NLP & Data Science</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Deliverables</h4>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-primary mt-1">✓</span>
                          <span>Interactive Streamlit application</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-primary mt-1">✓</span>
                          <span>Accuracy comparison report</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-primary mt-1">✓</span>
                          <span>Model performance analysis</span>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-4 space-y-3">
                      <a href="https://github.com/Lusanda93" target="_blank" rel="noopener noreferrer" className="block">
                        <Button className="w-full bg-foreground hover:bg-foreground/90 text-background">
                          <Github className="w-4 h-4 mr-2" />
                          View Source Code
                        </Button>
                      </a>
                      <Link to={createPageUrl("Contact")} className="block">
                        <Button variant="outline" className="w-full">
                          Discuss This Project
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
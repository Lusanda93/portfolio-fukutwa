
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Wrench, Wifi, Cable, AlertTriangle, Users, MessageSquare, 
  Shield, Lightbulb, Target, Brain, Code, Database, Sparkles, BarChart3, Cpu, Layers
} from "lucide-react";
import { motion } from "framer-motion";
import NextPageButton from "@/components/NextPageButton";

export default function Skills() {

  const technicalSkills = [
    { name: "WiFi Installation & Configuration", icon: Wifi, level: "Expert" },
    { name: "RJ45 Coding & Cable Management", icon: Cable, level: "Expert" },
    { name: "Fault Finding & Troubleshooting", icon: AlertTriangle, level: "Expert" },
    { name: "Electrical Systems", icon: Wrench, level: "Advanced" },
  ];

  const aiToolingSkills = [
    { name: "Prompt Engineering", icon: Sparkles, level: "Advanced" },
    { name: "NLP", icon: Brain, level: "Intermediate" },
    { name: "Dashboard Design", icon: BarChart3, level: "Intermediate" },
    { name: "API Integration", icon: Layers, level: "Intermediate" },
  ];

  const softSkills = [
    { name: "Team Leadership", icon: Users, description: "Led technical teams to successful project completion" },
    { name: "Mentoring & Training", icon: MessageSquare, description: "Trained and mentored new hires for long-term success" },
    { name: "Communication", icon: MessageSquare, description: "Clear communication with teams and stakeholders" },
    { name: "Safety Awareness", icon: Shield, description: "Committed to workplace safety and best practices" },
    { name: "Problem Solving", icon: Lightbulb, description: "Creative solutions to complex technical challenges" },
    { name: "Goal-Oriented", icon: Target, description: "Focused on delivering results and meeting objectives" },
  ];

  const coreValues = [
    {
      title: "Integrity",
      description: "Maintaining the highest ethical standards in all professional endeavors",
      icon: Shield,
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Precision",
      description: "Attention to detail and commitment to excellence in every task",
      icon: Target,
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Community Impact",
      description: "Using technology to serve and empower communities",
      icon: Users,
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "Lifelong Learning",
      description: "Continuous growth through education and hands-on experience",
      icon: Lightbulb,
      color: "from-amber-500 to-orange-600"
    }
  ];

  return (
    <div className="min-h-screen">
      
      {/* Header */}
      <section className="bg-white text-gray-900 py-32 px-6 relative overflow-hidden border-b border-gray-200">
        <div className="relative max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Skills & Expertise</h1>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto font-light">
              A blend of hands-on technical mastery and people-first leadership
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
              <p className="text-sm font-semibold text-primary tracking-wide">TECHNICAL CAPABILITIES</p>
            </div>
            <h2 className="text-5xl font-bold text-foreground mb-4">Technical Skills</h2>
            <p className="text-xl text-muted-foreground font-light">
              Electrical systems and hardware expertise
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technicalSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="card-hover border-border/50 h-full bg-card/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex flex-col items-center text-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-lg">
                        <skill.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground mb-3 leading-tight">{skill.name}</h3>
                        <Badge className="bg-primary/15 text-primary border-primary/30 px-3 py-1.5 font-semibold">
                          {skill.level}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI & Tooling Skills */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="inline-block px-4 py-2 bg-accent/10 rounded-full border border-accent/20 mb-6">
              <p className="text-sm font-semibold text-accent tracking-wide">AI & TOOLING</p>
            </div>
            <h2 className="text-5xl font-bold text-foreground mb-4">AI & Tooling</h2>
            <p className="text-xl text-muted-foreground font-light">
              Modern AI technologies and development tools
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {aiToolingSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="card-hover border-border/50 h-full bg-card/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex flex-col items-center text-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent/80 rounded-2xl flex items-center justify-center shadow-lg">
                        <skill.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground mb-3 leading-tight">{skill.name}</h3>
                        <Badge className="bg-accent/15 text-accent border-accent/30 px-3 py-1.5 font-semibold">
                          {skill.level}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Soft Skills */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
              <p className="text-sm font-semibold text-primary tracking-wide">PEOPLE & LEADERSHIP</p>
            </div>
            <h2 className="text-5xl font-bold text-foreground mb-4">Soft Skills</h2>
            <p className="text-xl text-muted-foreground font-light">
              Building teams and fostering growth
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="card-hover border-border/50 h-full bg-card/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-5">
                      <div className="w-16 h-16 bg-primary/15 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <skill.icon className="w-8 h-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-2xl text-foreground mb-3">{skill.name}</h3>
                        <p className="text-muted-foreground leading-relaxed text-lg">{skill.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Core Values</h2>
            <p className="text-xl text-muted-foreground font-light max-w-3xl mx-auto">
              The principles that guide my work and life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="card-hover border-border/50 h-full bg-card/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-8 text-center">
                    <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${value.color} flex items-center justify-center shadow-lg`}>
                      <value.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="font-bold text-2xl text-foreground mb-4">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Summary */}
      <section className="py-24 px-6 bg-white relative overflow-hidden border-t border-gray-200">
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900">Continuous Learning</h2>
            <p className="text-2xl text-gray-600 leading-relaxed font-light max-w-4xl mx-auto">
              My skill set continues to evolve through hands-on projects, professional development, 
              and a commitment to staying current with industry best practices. From electrical 
              systems to AI engineering, I bring both depth and breadth to every challenge.
            </p>
          </motion.div>
        </div>
      </section>

      <NextPageButton currentPageName="Skills" />
    </div>
  );
}

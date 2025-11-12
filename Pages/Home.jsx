import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Zap, Users, Shield, Award, Lightbulb, Target, Sparkles, Trophy, GraduationCap, UserCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useAutoScrollToNextPage } from "@/components/AutoScrollToNextPage";
import NextPageButton from "@/components/NextPageButton";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";

export default function Home() {
  useAutoScrollToNextPage("Home");

  const { data: profiles = [] } = useQuery({
    queryKey: ['userProfiles'],
    queryFn: () => base44.entities.UserProfile.list(),
  });

  const profile = profiles[0] || {};

  const featuredSkills = [
  { icon: Zap, title: "WiFi Installation", color: "from-emerald-500 to-teal-600" },
  { icon: Users, title: "Team Leadership", color: "from-blue-500 to-indigo-600" },
  { icon: Shield, title: "Safety & Integrity", color: "from-amber-500 to-orange-600" },
  { icon: Lightbulb, title: "Problem Solving", color: "from-purple-500 to-pink-600" }];


  const achievements = [
  {
    year: "2022",
    title: "Award of Integrity",
    org: "TooMuchWifi",
    icon: Trophy,
    description: "Recognized for ethical work practices and commitment to excellence"
  },
  {
    year: "2024",
    title: "CAPACITI AI Bootcamp",
    org: "Completed",
    icon: GraduationCap,
    description: "Mastered prompt engineering, ML workflows, and AI solution design"
  },
  {
    year: "2024",
    title: "Professional Development",
    org: "CAPACITI",
    icon: GraduationCap,
    description: "Enhanced communication, leadership, and career advancement skills"
  },
  {
    year: "2023",
    title: "Team Leadership Success",
    org: "WiFi Projects",
    icon: Users,
    description: "Led technician teams to successful project completion"
  },
  {
    year: "2023",
    title: "Mentorship Program",
    org: "Training Initiative",
    icon: UserCheck,
    description: "Trained and mentored new hires for long-term success"
  }];


  return (
    <div className="min-h-screen">
      
      {/* Hero Section */}
      <section className="relative bg-white text-gray-900 overflow-hidden border-b border-gray-200">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white" />
        
        <div className="relative max-w-7xl mx-auto px-6 py-32 md:py-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center space-y-8">

            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 rounded-full border border-gray-200 mb-6">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <p className="text-sm font-medium tracking-wide text-gray-700">Electrical Technician | WiFi Specialist | Team Leader</p>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold leading-tight">
              Rooted in Craft.<br />
              <span className="text-blue-600">
                Rising with Purpose.
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              The journey of a technician evolving into a leader, driven by precision, integrity, and a passion for technology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link to={createPageUrl("Projects")}>
                <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 font-semibold px-10 py-7 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  Explore My Work
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to={createPageUrl("Contact")}>
                <Button size="lg" variant="outline" className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-10 py-7 text-lg rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-105">
                  Get In Touch
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Skills */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16">

            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Core Strengths</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
              A blend of technical expertise and people-first leadership
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredSkills.map((skill, index) =>
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}>

                <Card className="group card-hover border-border/50 cursor-pointer overflow-hidden bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-8 text-center">
                    <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${skill.color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                      <skill.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="font-semibold text-xl text-foreground">{skill.title}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}>

              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-[2.5rem] blur-2xl group-hover:blur-3xl transition-all duration-300 opacity-60" />
                <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden shadow-2xl">
                  {profile.profile_photo_url ? (
                    <img 
                      src={profile.profile_photo_url} 
                      alt="Lusanda Fukutwa"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary to-primary/80">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent)]" />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6">

              <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
                <p className="text-sm font-semibold text-primary tracking-wide">ABOUT ME</p>
              </div>
              
              <h2 className="text-5xl font-bold text-foreground leading-tight">
                Building Connections,<br />Leading with Purpose
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hi, I'm Lusanda Fukutwa — a technician with a passion for precision and people. 
                From the streets of Khayelitsha to leading teams at TooMuchWifi, I've built my career 
                on integrity, hands-on skill, and a drive to learn.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                I believe technology should serve communities, and I'm proud to bring connectivity 
                and craftsmanship to every project I touch.
              </p>
              
              <Link to={createPageUrl("About")}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 mt-4">
                  Read My Story
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements & Milestones */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16">

            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Achievements & Milestones</h2>
            <p className="text-xl text-muted-foreground font-light max-w-3xl mx-auto">
              Recognition, growth, and impact throughout my professional journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}>

                <Card className="card-hover border-border/50 bg-card/50 backdrop-blur-sm h-full">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-6 shadow-lg">
                      <achievement.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-sm font-semibold text-primary mb-3 tracking-wide">{achievement.year}</div>
                    <h3 className="font-bold text-2xl text-foreground mb-3 leading-tight">{achievement.title}</h3>
                    <p className="text-sm font-medium text-muted-foreground mb-3">{achievement.org}</p>
                    <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-white border-t border-gray-200 relative overflow-hidden">
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8">

            <h2 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900">Let's Build Something Meaningful</h2>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
              Whether it's a technical challenge or a team leadership opportunity, I'm ready to contribute.
            </p>
            <Link to={createPageUrl("Contact")}>
              <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 font-semibold px-10 py-7 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 mt-6">
                Start a Conversation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <NextPageButton currentPageName="Home" />
    </div>
  );
}
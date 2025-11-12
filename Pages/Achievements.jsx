
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Award, Users, GraduationCap, UserCheck } from "lucide-react";
import { motion } from "framer-motion";
import NextPageButton from "@/components/NextPageButton";

export default function Achievements() {
  const achievements = [
    {
      title: "Award of Integrity",
      year: "2022",
      organization: "TooMuchWifi",
      description: "Recognized for ethical work practices, commitment to excellence, and maintaining the highest standards of integrity in all professional endeavors.",
      icon: Trophy,
      color: "from-amber-500 to-orange-600"
    },
    {
      title: "Led Technician Teams to Successful Project Completion",
      year: "2023",
      organization: "WiFi Installation Projects",
      description: "Successfully led multiple technical teams through complex WiFi installation projects, ensuring on-time delivery, quality standards, and team coordination.",
      icon: Users,
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Trained and Mentored New Hires",
      year: "2023",
      organization: "Training & Development Initiative",
      description: "Developed and delivered comprehensive training programs for new technicians, fostering their growth and ensuring long-term success in the organization.",
      icon: UserCheck,
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "Completed CAPACITI AI Bootcamp",
      year: "2024",
      organization: "CAPACITI",
      description: "Successfully completed intensive AI training program covering prompt engineering, machine learning workflows, and AI solution design with hands-on project experience.",
      icon: GraduationCap,
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Completed CAPACITI Professional Development",
      year: "2024",
      organization: "CAPACITI",
      description: "Enhanced professional skills through comprehensive development program focused on communication, leadership, career advancement, and workplace effectiveness.",
      icon: Award,
      color: "from-red-500 to-rose-600"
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
            <div className="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-gray-200">
              <Trophy className="w-12 h-12 text-blue-600" />
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Achievements</h1>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto font-light">
              Recognition, milestones, and professional growth throughout my career journey
            </p>
          </motion.div>
        </div>
      </section>

      {/* Achievements Grid - Horizontal Layout */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="card-hover border-border/50 overflow-hidden bg-card/80 backdrop-blur-sm shadow-lg h-full">
                  <div className="flex flex-col">
                    {/* Icon Section */}
                    <div className={`bg-gradient-to-br ${achievement.color} p-10 flex items-center justify-center relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent)]" />
                      <div className="relative w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl">
                        <achievement.icon className="w-10 h-10 text-white" />
                      </div>
                    </div>

                    {/* Content Section */}
                    <CardContent className="p-8">
                      <div className="inline-block px-3 py-1 bg-primary/10 rounded-full mb-4">
                        <p className="text-sm font-semibold text-primary">{achievement.year}</p>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 leading-tight">
                        {achievement.title}
                      </h2>
                      <p className="text-base font-medium text-muted-foreground mb-4">
                        {achievement.organization}
                      </p>
                      <p className="text-base text-muted-foreground leading-relaxed">
                        {achievement.description}
                      </p>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section className="py-24 px-6 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Continuous Growth & Excellence
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              These achievements reflect my commitment to technical excellence, ethical practice, 
              team leadership, and continuous learning. Each milestone represents not just personal 
              success, but the impact of collaboration, mentorship, and dedication to serving communities 
              through technology.
            </p>
          </motion.div>
        </div>
      </section>

      <NextPageButton currentPageName="Achievements" />
    </div>
  );
}

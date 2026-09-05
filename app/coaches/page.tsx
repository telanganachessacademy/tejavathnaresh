"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Star,
  Users,
  Calendar,
  Medal,
  GraduationCap,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CoachesPage() {
  const coaches = [
    {
      name: "Tejavath Naresh",
      title: "Head Coach & Founder",
      image: "/naresh.jpg", // Ensure this image exists in public folder
      rating: "2200", 
      specialization: ["Opening Theory", "Endgame Mastery", "Tournament Preparation"],
      achievements: ["FIDE Arbiter", "FIDE Rated Player", "Chess Coach"],
      experience: "15+ Years",
      students: "200+",
      bio: "Tejavath Naresh is the visionary founder of our academy with over 15 years of coaching excellence. He specializes in building a strong foundation for future grandmasters.",
      color: "blue", // Mapped to Indigo
    },
    {
      name: "Tejavath Aruna",
      title: "Senior Coach",
      rating: "2450",
      image: "/coach.png",
      specialization: ["Tactical Training", "Youth Development", "Women's Chess"],
      achievements: ["FIDE Rated Player", "Women's Title Holder"],
      experience: "12+ Years",
      students: "150+",
      bio: "Tejavath Aruna specializes in developing young talent and has coached multiple national champions with a focus on tactical sharpness.",
      color: "green", // Mapped to Emerald
    },
    {
      name: "Ranghanathan K S",
      title: "Junior Coach",
      rating: "2400",
      image: "/coach.png",
      specialization: ["Beginner Training", "School Programs", "Online Coaching"],
      achievements: ["International FIDE Rated"],
      experience: "8+ Years",
      students: "100+",
      bio: "Ranghanathan K S brings innovative teaching methods and excels in online chess education, making complex concepts easy to understand.",
      color: "purple", // Mapped to Purple
    },
    {
      name: "Kethavath Lokesh",
      title: "Assistant Coach",
      rating: "2300",
      image: "/coach.png",
      specialization: ["Puzzle Solving", "Pattern Recognition", "Rapid Chess"],
      achievements: ["International FIDE Rated"],
      experience: "6+ Years",
      students: "80+",
      bio: "Kethavath Lokesh is known for expertise in tactical training and rapid chess improvement, helping students spot combinations instantly.",
      color: "pink", // Mapped to Rose
    },
  ];

  // Helper to map color names to Tailwind Dark Mode classes
  const getThemeStyles = (color: string) => {
    switch (color) {
      case "blue":
        return {
          badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
          icon: "text-indigo-600",
          border: "group-hover:border-indigo-400",
          glow: "group-hover:shadow-indigo-500/10",
          tag: "border-indigo-200 text-indigo-700 bg-indigo-50"
        };
      case "green":
        return {
          badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
          icon: "text-emerald-600",
          border: "group-hover:border-emerald-400",
          glow: "group-hover:shadow-emerald-500/10",
          tag: "border-emerald-200 text-emerald-700 bg-emerald-50"
        };
      case "purple":
        return {
          badge: "bg-purple-50 text-purple-700 border-purple-200",
          icon: "text-purple-600",
          border: "group-hover:border-purple-400",
          glow: "group-hover:shadow-purple-500/10",
          tag: "border-purple-200 text-purple-700 bg-purple-50"
        };
      case "pink":
        return {
          badge: "bg-rose-50 text-rose-700 border-rose-200",
          icon: "text-rose-600",
          border: "group-hover:border-rose-400",
          glow: "group-hover:shadow-rose-500/10",
          tag: "border-rose-200 text-rose-700 bg-rose-50"
        };
      default: return {};
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-indigo-500/30 selection:text-indigo-900">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3"></div>
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-100 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3"></div>
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 brightness-100 contrast-150 mix-blend-overlay"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-widest shadow-sm mb-6">
            <GraduationCap className="w-3.5 h-3.5 fill-indigo-600 text-indigo-600" />
            <span>World-Class Faculty</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-4xl font-extrabold mb-6 text-slate-900 tracking-tight leading-tight">
            Meet Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600">Mentors</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed border-t border-slate-200 pt-6 mt-6">
            Grandmasters, International Masters, and FIDE-certified experts dedicated to shaping the next generation of Telangana's champions.
          </p>
        </div>
      </section>

      {/* --- COACHES GRID --- */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 gap-12">
            {coaches.map((coach, index) => {
              const styles = getThemeStyles(coach.color);

              return (
                <div 
                  key={index} 
                  className={`group relative bg-slate-50/80 backdrop-blur-md rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 ${styles.border} ${styles.glow} flex flex-col md:flex-row`}
                >
                  
                  {/* Image Column */}
                  <div className="relative w-full md:w-2/5 h-80 md:h-auto overflow-hidden">
                    <Image
                      src={coach.image}
                      alt={coach.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    {/* Gradient Overlay to Blend Image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-slate-50/80"></div>
                    
                    {/* Floating Rating Badge */}
                    <div className="absolute bottom-6 left-6 md:left-8 bg-slate-900/80 backdrop-blur-xl border border-white/20 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg">
                      <Trophy className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span>{coach.rating} ELO</span>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="p-8 md:p-12 md:w-3/5 flex flex-col relative">
                    {/* Top Info */}
                    <div className="mb-6">
                      <div className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 border ${styles.badge}`}>
                        {coach.title}
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{coach.name}</h3>
                    </div>

                    <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8 flex-grow">
                      {coach.bio}
                    </p>

                    {/* Stats Row */}
                    <div className="grid grid-cols-2 gap-4 mb-8 py-6 border-t border-slate-200 border-b border-slate-200 bg-white rounded-xl px-4 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-slate-100 text-slate-600">
                          <Calendar className={`w-5 h-5 ${styles.icon}`} />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Experience</p>
                          <p className="text-base font-bold text-slate-900">{coach.experience}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                         <div className="p-2.5 rounded-lg bg-slate-100 text-slate-600">
                          <Users className={`w-5 h-5 ${styles.icon}`} />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Students</p>
                          <p className="text-base font-bold text-slate-900">{coach.students}</p>
                        </div>
                      </div>
                    </div>

                    {/* Footer: Specs & Achievements */}
                    <div className="space-y-6">
                      <div>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-3">Specialization</p>
                        <div className="flex flex-wrap gap-2">
                          {coach.specialization.map((spec, i) => (
                            <span key={i} className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border uppercase tracking-wide transition-colors ${styles.tag}`}>
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4">
                        {coach.achievements.map((ach, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                            <CheckCircle2 className={`w-4 h-4 ${styles.icon}`} />
                            {ach}
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section className="py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">The Telangana Advantage</h2>
            <p className="text-slate-600 text-lg">Why thousands of students trust their chess journey with our faculty.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Star,
                title: "Proven Methodology",
                desc: "Our curriculum is designed by GMs to ensure steady progress from beginner to master level.",
                color: "text-amber-600",
                bg: "bg-amber-50",
                border: "border-amber-200"
              },
              {
                icon: Users,
                title: "Personalized Mentorship",
                desc: "We don't believe in one-size-fits-all. Every student gets a tailored roadmap based on their playstyle.",
                color: "text-indigo-600",
                bg: "bg-indigo-50",
                border: "border-indigo-200"
              },
              {
                icon: Trophy,
                title: "Tournament Focus",
                desc: "Regular internal leagues and preparation for official FIDE tournaments to build competitive spirit.",
                color: "text-rose-600",
                bg: "bg-rose-50",
                border: "border-rose-200"
              },
            ].map((feature, i) => (
              <div key={i} className="bg-white border border-slate-200 backdrop-blur-sm p-8 rounded-3xl hover:border-slate-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className={`mb-6 w-16 h-16 rounded-2xl flex items-center justify-center border ${feature.bg} ${feature.border}`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="relative bg-gradient-to-br from-indigo-50 via-slate-50 to-emerald-50 rounded-[3rem] p-12 md:p-20 border border-indigo-100 overflow-hidden shadow-xl">
            {/* Glow effects */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-200/50 rounded-full blur-[100px] pointer-events-none"></div>
            
            <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">Train with the Best</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
                  Don't just play chess, master it. Book a free 1-on-1 assessment with our head coach today.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="/contact">
                    <Button className="h-14 px-8 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg shadow-lg shadow-indigo-200 transition-all hover:scale-105">
                      Book Free Assessment
                    </Button>
                  </Link>
                  <Link href="/courses">
                    <Button variant="outline" className="h-14 px-8 rounded-xl border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-bold text-lg transition-all">
                      Explore Courses
                    </Button>
                  </Link>
                </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
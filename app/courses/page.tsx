"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Star,
  Users,
  Clock,
  BookOpen,
  Target,
  Crown,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Zap,
  Sparkles
} from "lucide-react";
import Link from "next/link";

export default function CoursesPage() {
  const [expandedCourses, setExpandedCourses] = useState<{ [key: number]: boolean }>({});

  const toggleFeatures = (index: number) => {
    setExpandedCourses((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const courses = [
    {
      title: "Beginner Level – 1",
      level: "Beginner",
      duration: "3 Months",
      price: "₹15,000",
      students: "50+",
      rating: "4.9",
      icon: BookOpen,
      color: "blue",
      description: "Perfect for complete beginners. Learn the rules, movements, and basic checkmates to start playing confidently.",
      features: [
        "Intro to Chess Board & Pieces",
        "Movement & Value of Pieces",
        "Rules: Castling, En Passant",
        "Basic Checkmates & Stalemate",
        "Files, Ranks, Diagonals",
        "Center Control Basics",
      ],
      schedule: "2 classes/week (1.5 hrs)",
      ageGroup: "6+ years",
      classSize: "8-10 students",
    },
    {
      title: "Beginner Level – 2",
      level: "Beginner",
      duration: "3 Months",
      price: "₹15,000",
      students: "45+",
      rating: "4.8",
      icon: BookOpen,
      color: "blue",
      description: "Builds on basics. Focus on elementary checkmates, simple tactics like pins and forks, and piece coordination.",
      features: [
        "King + Queen/Rook Checkmates",
        "Checkmate in 1 & 2 moves",
        "Tactics: Pin, Fork (Basic)",
        "Discovered Checks",
        "Simple Combinations",
        "Attacking the King",
      ],
      schedule: "2 classes/week (1.5 hrs)",
      ageGroup: "6+ years",
      classSize: "8-10 students",
    },
    {
      title: "Intermediate Level – 1",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "40+",
      rating: "4.8",
      icon: Target,
      color: "orange",
      description: "Introduction to advanced tactics. Learn absolute pins, forks, double attacks, and calculating deeper mates.",
      features: [
        "Absolute vs Relative Pins",
        "Knight Forks & Double Attacks",
        "Checkmate in 3 & 4 moves",
        "Discovered Check Tactics",
        "Removing the Defender",
        "Decoy Sacrifices",
      ],
      schedule: "3 classes/week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      title: "Intermediate Level – 2",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "40+",
      rating: "4.8",
      icon: Target,
      color: "orange",
      description: "Master opening principles. Develop pieces effectively, control the center, and study the Giuoco Piano.",
      features: [
        "Opening Principles & Development",
        "Good vs Bad Bishop",
        "Coordination of Pieces",
        "King Pawn Openings (Giuoco Piano)",
        "Advanced Combinations",
        "Mating Nets",
      ],
      schedule: "3 classes/week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      title: "Intermediate Level – 3",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "35+",
      rating: "4.8",
      icon: Target,
      color: "orange",
      description: "Deepen tactical understanding. Learn complex motifs like X-rays, interference, and overloading.",
      features: [
        "Discovered Attacks",
        "X-Ray Attacks",
        "Interference Tactics",
        "Overloaded Pieces",
        "Attraction & Deflection",
        "Clearance Sacrifices",
      ],
      schedule: "3 classes/week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      title: "Intermediate Level – 4",
      level: "Intermediate",
      duration: "4 Months",
      price: "₹20,000",
      students: "35+",
      rating: "4.8",
      icon: Target,
      color: "orange",
      description: "Strategic mastery. Understand pawn structures, open files, and positional concepts like zugzwang.",
      features: [
        "Pawn Structures & Chains",
        "Isolated & Backward Pawns",
        "Open Files & Outposts",
        "Zugzwang & Traps",
        "Passed Pawns",
        "Opening Repertoire Building",
      ],
      schedule: "3 classes/week (2 hrs)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
    },
    {
      title: "Advanced Level – 1",
      level: "Advanced",
      duration: "6 Months",
      price: "₹30,000",
      students: "25+",
      rating: "4.9",
      icon: Trophy,
      color: "purple",
      description: "Intensive training for competitive players. Deep opening analysis, endgame theory, and positional sacrifices.",
      features: [
        "Dynamic vs Static Centers",
        "Pawn & Knight Endgames",
        "Advanced Opening Repertoire",
        "Space Advantage & Prophylaxis",
        "Attacking Themes (Greek Gift)",
        "Positional Sacrifices",
      ],
      schedule: "4 classes/week (2.5 hrs)",
      ageGroup: "12+ years",
      classSize: "4-6 students",
    },
    {
      title: "Advanced Level – 2",
      level: "Expert",
      duration: "6 Months",
      price: "₹30,000",
      students: "20+",
      rating: "4.9",
      icon: Crown,
      color: "purple",
      description: "Elite training for aspiring masters. Focus on tournament discipline, psychology, and rigorous practice.",
      features: [
        "Tournament Psychology",
        "Calculation Visualization",
        "Complex Endgames",
        "Grandmaster Game Analysis",
        "Opening Preparation",
        "Competitive Homework",
      ],
      schedule: "4 classes/week (2.5 hrs)",
      ageGroup: "12+ years",
      classSize: "4-6 students",
    },
  ];

  // Dynamic Theme Helper
  const getThemeStyles = (color: string) => {
    switch (color) {
      case "blue":
        return {
          cardBg: "bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-blue-500/15 border-blue-200/80 hover:border-blue-400",
          iconBg: "bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25",
          btn: "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20",
          check: "text-blue-600",
          durationBadge: "bg-blue-100 text-blue-800 border-blue-200"
        };
      case "orange":
        return {
          cardBg: "bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-orange-500/15 border-orange-200/80 hover:border-orange-400",
          iconBg: "bg-gradient-to-br from-orange-600 to-red-600 text-white shadow-lg shadow-orange-500/25",
          btn: "bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white shadow-md shadow-orange-500/20",
          check: "text-orange-600",
          durationBadge: "bg-amber-100 text-amber-900 border-amber-300"
        };
      case "purple":
        return {
          cardBg: "bg-gradient-to-br from-purple-500/10 via-fuchsia-500/5 to-purple-500/15 border-purple-200/80 hover:border-purple-400",
          iconBg: "bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/25",
          btn: "bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20",
          check: "text-purple-600",
          durationBadge: "bg-purple-100 text-purple-800 border-purple-200"
        };
      default: return {};
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-indigo-500/30 selection:text-indigo-900">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Background Ambience */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3"></div>
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-50/50 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge className="mb-6 bg-indigo-50 text-indigo-700 border-indigo-200 px-4 py-1.5 text-xs font-bold uppercase tracking-widest shadow-sm">
            Curriculum
          </Badge>
          <h1 className="text-4xl md:text-6xl lg:text-4xl font-extrabold mb-6 text-slate-900 tracking-tight">
            Master the Game at <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600">Every Level</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed border-t border-slate-200 pt-6">
            From your first move to your first tournament win. Our structured curriculum is designed to take you from beginner to expert.
          </p>
        </div>
      </section>

      {/* --- LEVEL SELECTOR --- */}
      <section className="relative z-20 -mt-12 px-4 pb-12">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { level: "Beginner", desc: "Foundations & Rules", color: "text-indigo-600", border: "border-indigo-400", bg: "bg-indigo-50" },
              { level: "Intermediate", desc: "Tactics & Strategy", color: "text-orange-600", border: "border-orange-400", bg: "bg-orange-50" },
              { level: "Advanced", desc: "Competition & Mastery", color: "text-purple-600", border: "border-purple-400", bg: "bg-purple-50" },
            ].map((item, idx) => (
              <div 
                key={idx} 
                className={`bg-white backdrop-blur-md rounded-2xl shadow-lg p-8 border-t-4 hover:-translate-y-2 transition-transform duration-300 border border-slate-200 ${item.border}`}
                style={{borderTopColor: "inherit"}}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl mb-4 border border-slate-100 ${item.bg} ${item.color}`}>
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{item.level}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- COURSES LIST --- */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-8">
            {courses.map((course, index) => {
              const styles = getThemeStyles(course.color)!;

              return (
                <div 
                  key={index} 
                  className={`group backdrop-blur-md rounded-[2.2rem] border overflow-hidden transition-all duration-500 hover:-translate-y-1 flex flex-col shadow-sm hover:shadow-2xl ${styles.cardBg}`}
                >
                  
                  {/* Card Header */}
                  <div className="p-8 pb-4">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${styles.iconBg}`}>
                        <course.icon className="w-8 h-8" />
                      </div>
                      <div className="text-right">
                        <span className="block text-3xl font-black text-slate-900">{course.price}</span>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">/ course</span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 mb-3">{course.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6 border-l-2 border-slate-300 pl-4 font-medium">{course.description}</p>

                    {/* Meta Stats Row (Glass Strip) */}
                    <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-slate-200 bg-white/80 rounded-xl px-3 shadow-sm">
                       <div className="flex items-center gap-2 justify-center lg:justify-start">
                          <Clock className="w-4 h-4 text-indigo-600 shrink-0" />
                          <div>
                            <p className="hidden sm:block text-[10px] uppercase text-slate-400 font-bold tracking-wider">Duration</p>
                            <p className={`text-xs sm:text-sm font-black px-2.5 py-0.5 rounded-lg border ${styles.durationBadge}`}>{course.duration}</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-2 justify-center lg:justify-start">
                          <Users className="w-4 h-4 text-slate-400" />
                          <div>
                            <p className="hidden sm:block text-[10px] uppercase text-slate-400 font-bold tracking-wider">Size</p>
                            <p className="text-xs sm:text-sm font-bold text-slate-800">{course.classSize}</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-2 justify-center lg:justify-start">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <div>
                            <p className="hidden sm:block text-[10px] uppercase text-slate-400 font-bold tracking-wider">Rating</p>
                            <p className="text-xs sm:text-sm font-bold text-slate-800">{course.rating}</p>
                          </div>
                       </div>
                    </div>
                  </div>

                  {/* Syllabus / Features */}
                  <div className="px-8 py-6 bg-white/40 flex-grow">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Syllabus Highlights
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                      {course.features.slice(0, 4).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                          <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${styles.check}`} />
                          <span className="leading-tight">{feature}</span>
                        </li>
                      ))}
                      
                      {/* Expanded View */}
                      {expandedCourses[index] && course.features.slice(4).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700 font-medium animate-in fade-in slide-in-from-top-2 duration-300">
                          <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${styles.check}`} />
                          <span className="leading-tight">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {course.features.length > 4 && (
                      <button 
                        onClick={() => toggleFeatures(index)}
                        className="mt-6 flex items-center gap-1 text-xs font-extrabold text-indigo-600 hover:text-indigo-800 transition-colors uppercase tracking-wide"
                      >
                        {expandedCourses[index] ? (
                          <>Show Less <ChevronUp className="w-3 h-3" /></>
                        ) : (
                          <>View Full Syllabus <ChevronDown className="w-3 h-3" /></>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="p-8 pt-4 flex gap-4 mt-auto">
                    <Link href="/contact" className="flex-1">
                      <Button className={`w-full h-12 rounded-xl font-bold text-base shadow-lg transition-all hover:scale-[1.02] active:scale-95 ${styles.btn}`}>
                        Enroll Now
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button variant="outline" className="h-12 w-full rounded-xl font-bold border-slate-200 bg-white/80 text-slate-700 hover:bg-slate-50">
                        Details
                      </Button>
                    </Link>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section className="py-20 bg-slate-50 relative overflow-hidden border-t border-slate-200">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>

         <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-12">Why Train With Us?</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Users, title: "Small Batches", desc: "We limit class sizes to ensure every student gets personal attention from the coach.", color: "text-indigo-600" },
                { icon: Trophy, title: "Proven Success", desc: "Our structured curriculum has produced state champions and rated players consistently.", color: "text-amber-600" },
                { icon: Zap, title: "Interactive Learning", desc: "We use modern tools, puzzles, and game analysis to make learning engaging.", color: "text-emerald-600" },
              ].map((item, i) => (
                <div key={i} className="bg-white backdrop-blur-sm p-8 rounded-3xl border border-slate-200 hover:border-slate-300 transition-colors shadow-sm hover:shadow-lg">
                  <item.icon className={`w-12 h-12 mx-auto mb-6 ${item.color}`} />
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
         </div>
      </section>

    </div>
  );
}
"use client";

import { Award, Star, Trophy, CheckCircle2, Linkedin, Twitter, Share2, Medal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function TeamSection() {
  const teamMembers = [
    {
      name: "Tejavath Naresh",
      role: "Head Coach & Founder",
      title: "Head Coach & Founder",
      rating: "2200 ELO",
      image: "/naresh.jpg",
      achievements: ["FIDE Arbiter", "FIDE Rated Player", "15+ Years Experience"],
      color: "blue",
    },
    {
      name: "Tejavath Aruna",
      role: "Senior Coach",
      title: "Senior Coach",
      rating: "2450 ELO",
      image: "/coach.png",
      achievements: ["FIDE Rated Player", "Women's Title Holder", "12+ Years Experience"],
      color: "green",
    },
    {
      name: "Ranghanathan K S",
      role: "Junior Coach",
      title: "Junior Coach",
      rating: "2400 ELO",
      image: "/coach.png",
      achievements: ["International FIDE Rated", "Online Coaching Expert", "8+ Years Experience"],
      color: "purple",
    },
    {
      name: "Kethavath Lokesh",
      role: "Assistant Coach",
      title: "Assistant Coach",
      rating: "2300 ELO",
      image: "/coach.png",
      achievements: ["International FIDE Rated", "Rapid Chess Expert", "6+ Years Experience"],
      color: "pink",
    },
  ];

  // Helper for dynamic colors
  const getColors = (color: string) => {
    switch(color) {
      case "blue": return { border: "border-blue-400", glow: "shadow-blue-200/30", text: "text-blue-600", bg: "bg-blue-600" };
      case "green": return { border: "border-emerald-400", glow: "shadow-emerald-200/30", text: "text-emerald-600", bg: "bg-emerald-600" };
      case "purple": return { border: "border-purple-400", glow: "shadow-purple-200/30", text: "text-purple-600", bg: "bg-purple-600" };
      case "pink": return { border: "border-rose-400", glow: "shadow-rose-200/30", text: "text-rose-600", bg: "bg-rose-600" };
      default: return {};
    }
  }

  return (
    <section id="team" className="py-24 bg-slate-50 relative overflow-hidden">
      
      {/* --- Background Ambience --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-indigo-50/50 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-50/40 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* --- Header --- */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-200 bg-indigo-50 backdrop-blur-md text-indigo-700 text-xs font-bold uppercase tracking-widest shadow-sm">
            <Medal className="w-3.5 h-3.5 fill-indigo-500 text-indigo-500" />
            <span>The Grandmasters</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Meet Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-600">Mentors</span>
          </h2>
          
          <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Our faculty consists of FIDE-rated professionals and champions who don't just teach chess—they live it.
          </p>
        </div>

        {/* --- Team Grid --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => {
            const colors = getColors(member.color);
            
            return (
              <div
                key={index}
                className="group relative bg-white rounded-[2rem] overflow-hidden border border-slate-200 hover:border-slate-300 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl shadow-sm"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-300"></div>
                  
                  {/* Floating Role Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/80 backdrop-blur-md border border-white/50 text-slate-700 text-[10px] font-bold rounded-full uppercase tracking-widest shadow-sm">
                      {member.role}
                    </span>
                  </div>

                  {/* Social Actions (Slide in on hover) */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300 delay-100">
                    <button className="p-2.5 bg-white/80 backdrop-blur-md border border-white/50 rounded-full text-slate-600 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button className="p-2.5 bg-white/80 backdrop-blur-md border border-white/50 rounded-full text-slate-600 hover:text-white hover:bg-sky-500 hover:border-sky-400 transition-colors">
                      <Twitter className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Info Overlay (Bottom) */}
                  <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                    <p className={`text-sm font-medium mb-4 ${colors.text} brightness-150`}>{member.title}</p>
                    
                    {/* Rating Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-500/20 border border-yellow-400/30 rounded-lg text-yellow-300 text-xs font-bold mb-4">
                      <Trophy className="w-3.5 h-3.5" />
                      {member.rating}
                    </div>

                    {/* Achievements (Reveal on hover) */}
                    <div className="space-y-2.5 pt-4 border-t border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75 transform translate-y-4 group-hover:translate-y-0">
                      {member.achievements.map((ach, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-white/80">
                          <CheckCircle2 className={`w-3.5 h-3.5 text-emerald-300 mt-0.5 shrink-0`} />
                          <span>{ach}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom colored line */}
                <div className={`h-1 w-full ${colors.bg} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link href="/coaches" className="inline-flex items-center text-slate-500 hover:text-slate-900 font-semibold transition-colors group text-sm uppercase tracking-wider">
            See all coaches <Share2 className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Clock, MapPin, ArrowRight, CheckCircle, Globe, Headphones, Monitor, Crown, ShieldCheck, ExternalLink, Sparkles, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";

export default function OnlineCoachingPage() {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedCoach, setSelectedCoach] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  const packages = [
    { name: "Single Evaluation", price: "₹800", duration: "60 minutes", description: "Ideal for game analysis, skill assessment, and personalized advice.", features: ["1-on-1 video call", "Stockfish engine analysis", "Targeted puzzle homework", "Game PGN report"], color: "from-blue-600 to-indigo-600", popular: false },
    { name: "Monthly Standard", price: "₹2,800", duration: "4 sessions", description: "Structured weekly coaching to build calculation habits and opening strategy.", features: ["4 live sessions (1/wk)", "LMS Portal access", "Customized study plan", "WhatsApp coach Q&A"], color: "from-emerald-600 to-teal-600", popular: true },
    { name: "Competitive Intensive", price: "₹5,200", duration: "8 sessions", description: "Twice-weekly rigorous training for active tournament participants.", features: ["8 live sessions (2/wk)", "Opening repertoire prep", "Endgame technique drills", "24/7 priority support"], color: "from-purple-600 to-pink-600", popular: false },
    { name: "Grandmaster Path", price: "₹9,600", duration: "12 sessions", description: "Elite mentorship program designed for aspiring title contenders.", features: ["12 sessions (3/wk)", "Deep positional analysis", "Tournament psychology", "Direct Naresh Sir desk"], color: "from-amber-500 to-orange-600", popular: false },
  ];

  const coaches = [
    { name: "Tejavath Naresh (Head Coach)", rating: "2200 ELO", price: "₹1,000/hr", speciality: "Opening & Tournament Strategy" },
    { name: "Tejavath Aruna (Senior Coach)", rating: "2450 ELO", price: "₹850/hr", speciality: "Tactical & Youth Development" },
    { name: "Ranghanathan K S (Master Trainer)", rating: "2400 ELO", price: "₹750/hr", speciality: "Endgame Principles" },
    { name: "Kethavath Lokesh (Tactics Coach)", rating: "2300 ELO", price: "₹650/hr", speciality: "Rapid Calculation & Puzzles" },
  ];

  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"];

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-500/30 selection:text-indigo-900">
      
      {/* Hero Section */}
      <section className="relative pt-36 pb-20 bg-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-50/70 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <Badge className="mb-6 bg-emerald-50 text-emerald-700 border-emerald-200 px-4 py-1.5 text-xs font-bold uppercase tracking-widest shadow-sm">
            <Globe className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
            Global Virtual Academy
          </Badge>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 text-slate-900 tracking-tight leading-tight">
            Learn Chess Online With <br/>
            <span className="gradient-text">World-Class FIDE Coaches</span>
          </h1>
          
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium mb-8">
            Interactive 1-on-1 and small group live video sessions powered by Chesslang LMS technology. Learn from the comfort of your home anywhere in the world.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="https://app.chesslang.com" target="_blank">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl h-14 px-8 shadow-lg shadow-emerald-500/20">
                Enter Student Classroom <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white border-t border-slate-200">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Why Train Online With Us?
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Globe, title: "Learn Anywhere", description: "Access elite training from any device with high-speed video & board sync." },
              { icon: Clock, title: "Flexible Timings", description: "Morning, evening, and weekend slots tailored for global time zones." },
              { icon: Monitor, title: "Interactive Board", description: "Real-time move notation, engine evaluation, and instant puzzle feedback." },
              { icon: Headphones, title: "1-on-1 Mentorship", description: "Personalized attention tailored to your exact rating & strategic goals." },
            ].map((f, i) => (
              <div key={i} className="glass-card p-6 rounded-3xl border border-slate-200 hover:border-indigo-300 transition-all hover:-translate-y-1 shadow-sm text-left">
                <div className="w-12 h-12 mb-4 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-slate-900">{f.title}</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Online Coaching Packages
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, i) => (
              <div key={i} className={`relative glass-card border rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 shadow-lg ${pkg.popular ? "border-emerald-400 ring-2 ring-emerald-400/50" : "border-slate-200"}`}>
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-emerald-600 text-white px-3.5 py-1 rounded-bl-2xl font-bold text-[10px] uppercase tracking-wider shadow-md">
                    Most Popular
                  </div>
                )}
                <div>
                  <div className={`h-1.5 w-full rounded-full bg-gradient-to-r ${pkg.color} mb-6`} />
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{pkg.name}</h3>
                  <div className="text-3xl font-black text-slate-900 mb-1">{pkg.price}</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">{pkg.duration}</div>
                  <p className="text-xs text-slate-500 mb-6 leading-relaxed font-medium">{pkg.description}</p>

                  <div className="space-y-3 mb-6 pt-4 border-t border-slate-200">
                    {pkg.features.map((f, fi) => (
                      <div key={fi} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button 
                  className={`w-full bg-gradient-to-r ${pkg.color} text-white font-bold h-11 rounded-xl shadow-md`}
                  onClick={() => setSelectedPackage(pkg.name)}
                >
                  Select Package
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 px-4 bg-white border-t border-slate-200">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-900">Book A Free Assessment Session</h2>
            <p className="text-slate-500 text-sm mt-2">Fill in your details to schedule a live 1-on-1 evaluation with our head coach desk.</p>
          </div>

          <div className="glass-card rounded-[2.5rem] p-8 sm:p-12 border border-slate-200 shadow-2xl">
            {isBooked ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">Session Request Received!</h3>
                <p className="text-slate-500 text-sm max-w-md mx-auto">
                  Our administrative desk will contact you via WhatsApp/Email to confirm your calendar slot link.
                </p>
                <Button onClick={() => setIsBooked(false)} variant="outline" className="mt-4 border-slate-300">
                  Book Another Session
                </Button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setIsBooked(true); }} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label className="block font-bold text-xs uppercase tracking-wider text-slate-600 mb-2">Student Name *</Label>
                    <Input required placeholder="John Doe" className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900" />
                  </div>
                  <div>
                    <Label className="block font-bold text-xs uppercase tracking-wider text-slate-600 mb-2">Email Address *</Label>
                    <Input required type="email" placeholder="john@example.com" className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label className="block font-bold text-xs uppercase tracking-wider text-slate-600 mb-2">Phone Number *</Label>
                    <Input required placeholder="+91 9864646481" className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900" />
                  </div>
                  <div>
                    <Label className="block font-bold text-xs uppercase tracking-wider text-slate-600 mb-2">Preferred Coach</Label>
                    <Select value={selectedCoach} onValueChange={setSelectedCoach}>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900">
                        <SelectValue placeholder="Choose coach" />
                      </SelectTrigger>
                      <SelectContent>
                        {coaches.map((c, i) => (
                          <SelectItem key={i} value={c.name}>{c.name} ({c.rating})</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label className="block font-bold text-xs uppercase tracking-wider text-slate-600 mb-2">Select Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button className="w-full h-12 justify-start rounded-xl bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100" variant="outline">
                          <CalendarIcon className="mr-2 h-4 w-4 text-indigo-600" />
                          {selectedDate ? format(selectedDate, 'PPP') : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent>
                        <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label className="block font-bold text-xs uppercase tracking-wider text-slate-600 mb-2">Chess Level</Label>
                    <Select>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900">
                        <SelectValue placeholder="Select current level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner (0 - 1000 ELO)</SelectItem>
                        <SelectItem value="intermediate">Intermediate (1000 - 1500 ELO)</SelectItem>
                        <SelectItem value="advanced">Advanced (1500 - 2000 ELO)</SelectItem>
                        <SelectItem value="expert">Rated / Expert (2000+ ELO)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label className="block font-bold text-xs uppercase tracking-wider text-slate-600 mb-2">Specific Goals / Comments</Label>
                  <Textarea placeholder="Share your tournament goals or current rating details..." className="rounded-xl bg-slate-50 border-slate-200 min-h-[100px] text-slate-900" />
                </div>

                <Button type="submit" size="lg" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-14 rounded-xl text-base shadow-lg shadow-indigo-200">
                  Confirm Free Booking <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}


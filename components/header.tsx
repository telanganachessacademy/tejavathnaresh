"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, ExternalLink, Sparkles, ChevronRight, Crown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface NavItem {
  name: string;
  href: string;
  isExternal?: boolean;
  isHighlight?: boolean;
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { name: "HOME", href: "/" },
    { name: "CLASSROOM", href: "https://app.chesslang.com", isExternal: true },
    { name: "EVENTS", href: "/events" },
    { name: "COURSE", href: "/courses" },
    { name: "OUR COACHES", href: "/coaches" },
    { name: "GALLERY", href: "/gallery" },
    { name: "BLOGS", href: "/blogs" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <header className="fixed w-full z-50 top-0 left-0 font-sans transition-all duration-300">
      
      {/* --- TOP ANNOUNCEMENT BAR --- */}
      <div className={`transition-all duration-300 ${isScrolled ? "h-0 opacity-0 overflow-hidden" : "h-auto bg-slate-900 text-slate-300 py-1.5 border-b border-slate-800"}`}>
        <div className="container mx-auto max-w-7xl px-4 flex flex-col sm:flex-row justify-between items-center text-xs">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider">
              <Crown className="w-3 h-3" /> FIDE Certified
            </span>
            <a href="tel:+919864646481" className="flex items-center hover:text-white transition-colors font-medium">
              <Phone className="w-3 h-3 mr-1.5 text-indigo-400" /> +91 9864646481
            </a>
            <span className="hidden sm:inline text-slate-700">|</span>
            <a href="mailto:telanganachessinstitute@gmail.com" className="hidden sm:flex items-center hover:text-white transition-colors font-medium">
              <Mail className="w-3 h-3 mr-1.5 text-emerald-400" /> telanganachessinstitute@gmail.com
            </a>
          </div>
          <div className="hidden lg:flex items-center gap-3 font-semibold text-[11px] text-slate-400">
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              Admissions 2026 Open
            </span>
            <span>•</span>
            <Link href="/quick-pay" className="hover:text-amber-400 transition-colors">Quick Fee Payment</Link>
          </div>
        </div>
      </div>

      {/* --- MAIN GLASS NAVIGATION BAR --- */}
      <div className={`transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-xl shadow-lg border-b border-slate-200/80 py-3" : "bg-white/70 backdrop-blur-md py-4 border-b border-slate-200/50"}`}>
        <div className="container mx-auto max-w-7xl px-4 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 p-0.5 shadow-md transition-transform group-hover:scale-105">
              <Image
                src="/logo.jpeg"
                alt="Telangana Chess Institute"
                width={50}
                height={50}
                className="object-cover w-full h-full rounded-lg"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-none group-hover:text-indigo-600 transition-colors">
                Telangana Chess <span className="text-indigo-600">Institute</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5">
                Checkmate Your Limits
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              if (item.isExternal) {
                return (
                  <Link 
                    key={item.name} 
                    href={item.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 rounded-xl transition-all flex items-center gap-1"
                  >
                    {item.name}
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </Link>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors border border-slate-200"
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* --- MOBILE NAVIGATION DRAWER --- */}
      <div 
        className={`fixed inset-x-0 top-[110px] bg-white/95 backdrop-blur-2xl border-t border-slate-200 shadow-2xl transition-all duration-300 ease-in-out lg:hidden overflow-hidden ${
          isMobileMenuOpen ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-5 space-y-2 overflow-y-auto max-h-[75vh]">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              target={item.isExternal ? "_blank" : "_self"}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-between ${
                item.isHighlight
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30"
                  : pathname === item.href
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <span>{item.name}</span>
              {item.isExternal ? <ExternalLink className="w-4 h-4 opacity-70" /> : <ChevronRight className="w-4 h-4 opacity-40" />}
            </Link>
          ))}
          
          <div className="pt-6 mt-4 border-t border-slate-200 grid grid-cols-2 gap-3">
             <a href="tel:+919864646481" className="flex flex-col items-center justify-center p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors">
                <Phone className="w-5 h-5 mb-1.5 text-indigo-600" />
                <span>Call Desk</span>
             </a>
             <a href="mailto:telanganachessinstitute@gmail.com" className="flex flex-col items-center justify-center p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors">
                <Mail className="w-5 h-5 mb-1.5 text-emerald-600" />
                <span>Email Us</span>
             </a>
          </div>
        </div>
      </div>
    </header>
  );
}


"use client";

import { FileText, Shield, CreditCard, CheckCircle, Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const termsSection = [
  {
    id: "general",
    title: "General Governance & Terms",
    icon: FileText,
    content: [
      "Telangana Chess Institute reserves all right to change, deny, or reschedule any class batch (both online and offline) in the best interest of student progression.",
      "Governing Law (Jurisdiction): This Agreement shall be governed by and construed in accordance with the laws of Telangana (Hyderabad jurisdiction), India.",
      "Class Termination: Sessions may be terminated mutually once the agreed training package period has ended.",
      "Intellectual Property: Telangana Chess Institute retains proprietary ownership over its proprietary curriculum, workbook materials, and training assets.",
    ],
  },
  {
    id: "refunds",
    title: "Refunds & Cancellation Policy",
    icon: CreditCard,
    content: [
      "No refunds or cancellations once course fees are paid and classroom/tournament slots are booked.",
      "Attendance is mandatory for booked training sessions to ensure steady rating progression.",
      "In case of emergency absence, students may request makeup sessions subject to coach availability.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy & Data Protection",
    icon: Shield,
    content: [
      "We collect and process personal data in accordance with applicable Indian IT laws and privacy standards.",
      "Student information is strictly confidential and never sold to third-party advertisers.",
      "Photos and videos of tournament victories or classroom moments may be used for institute announcements unless explicitly opted out in writing.",
      "We implement 256-bit SSL encryption across all digital payment portals.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-500/30 selection:text-indigo-900">
      
      {/* Header */}
      <section className="relative pt-36 pb-20 bg-white border-b border-slate-200 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <Badge className="mb-4 bg-indigo-50 text-indigo-700 border-indigo-200 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
            <Scale className="w-3.5 h-3.5 mr-1.5 text-indigo-600" />
            Legal Governance
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Terms of Service & <span className="gradient-text">Privacy Policy</span>
          </h1>
          <p className="text-slate-500 text-sm sm:text-base font-medium">
            Clear guidelines ensuring transparency, fairness, and safety across all Telangana Chess Institute programs.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl space-y-8">
          {termsSection.map(({ id, title, icon: Icon, content }) => (
            <div key={id} className="glass-card rounded-[2.5rem] p-8 border border-slate-200 shadow-xl space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-black text-slate-900">{title}</h2>
              </div>

              <ul className="space-y-3">
                {content.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed font-medium">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}


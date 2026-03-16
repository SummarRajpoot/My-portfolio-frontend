"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { 
  Award, 
  Shield,
  CheckCircle, 
  CheckCircle2, 
  ExternalLink, 
  BadgeCheck,
  Building2,
  ChevronRight,
  Eye
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// ─── Data ────────────────────────────────────────────────────────────────────

// Certificate images: save to public/images/certificates/
// cybersecurity-cert.jpg
// networking-cert.jpg

type Certificate = {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  platformIcon: "shield" | "network";
  platformColor: string;
  credentialUrl: string;
  skills: string[];
  date: string;
  grade: string;
  type: string;
  hasImage: boolean;
  imagePath: string;
};

const CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    platform: "Credly / Cisco NetAcad",
    platformIcon: "shield",
    platformColor: "from-blue-500 to-blue-700",
    credentialUrl: "https://www.credly.com/badges/911181a6-72ff-4176-a12f-85218794e845/public_url",
    skills: ["Cybersecurity", "Network Security", "Threat Detection", "Cisco"],
    date: "2024",
    grade: "Passed",
    type: "Professional",
    hasImage: true,
    imagePath: "/images/certificates/cybersecurity-cert.jpg",
  },
  {
    id: "cert-2",
    title: "Networking Devices and Initial Configuration",
    issuer: "Cisco",
    platform: "Credly / Cisco NetAcad",
    platformIcon: "network",
    platformColor: "from-cyan-500 to-blue-600",
    credentialUrl: "https://www.credly.com/badges/c7eb25c4-d29e-410b-aa92-26bbb343ac7b/public_url",
    skills: ["Networking", "Cisco IOS", "Router Configuration", "Switch Config"],
    date: "2024",
    grade: "Passed",
    type: "Professional",
    hasImage: true,
    imagePath: "/images/certificates/networking-cert.jpg",
  },
];

// ─── Sub-components ─────────────────────────────────────────────────────────

function StatCard({ 
  icon, 
  value, 
  label, 
  delay 
}: { 
  icon: React.ReactNode; 
  value: string; 
  label: string; 
  delay: number 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 text-center backdrop-blur-sm lg:flex-row lg:text-left lg:p-5"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
        {icon}
      </div>
      <div>
        <p className="font-syne text-xl font-bold text-white">{value}</p>
        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">{label}</p>
      </div>
    </motion.div>
  );
}

function CertificateCard({ cert, index }: { cert: Certificate; index: number }) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20"
    >
      {/* Top Image Section - Background Image Fix */}
      <div 
        className="relative w-full h-48 overflow-hidden bg-slate-900"
        style={{
          backgroundImage: `url('${cert.imagePath}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Overlay Badges */}
        <div className="absolute left-4 top-4 z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md border border-white/10">
            {cert.platform}
          </span>
        </div>
        <div className="absolute right-4 top-4 z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md border border-white/10">
            {cert.date}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 z-10">
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-500 px-2 py-0.5 text-[9px] font-bold uppercase text-white shadow-lg">
            {cert.type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-5 p-6 pt-6">
        <div className="space-y-4">
          <h3 className="font-syne text-xl font-bold leading-tight text-white transition-colors group-hover:text-blue-400">
            {cert.title}
          </h3>
          
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Building2 className="h-4 w-4" />
            <span>Issued by {cert.issuer}</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {cert.skills.map(skill => (
              <span key={skill} className="rounded-md border border-slate-800 bg-slate-900/50 px-2 py-0.5 text-[11px] font-medium text-slate-300 transition-colors group-hover:border-slate-700">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-auto space-y-3">
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full block"
          >
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              <ExternalLink className="mr-2 h-4 w-4"/>
              View Certificate
            </Button>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block"
            >
              <Button variant="outline" className="w-full">
                <BadgeCheck className="mr-2 h-4 w-4"/>
                Verify on Credly
              </Button>
            </a>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger>
                <div onClick={() => setIsModalOpen(true)}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full h-9 gap-1.5 border-slate-800 bg-slate-900/20 text-[11px] font-medium transition-all hover:bg-slate-800"
                  >
                    <Eye className="h-3.5 w-3.5 text-slate-400" />
                    View Image
                  </Button>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl border-slate-800 bg-slate-950 p-2 overflow-hidden">
                <DialogHeader className="p-4 mb-0">
                  <DialogTitle className="text-center font-syne text-lg text-white">
                    {cert.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="relative flex justify-center overflow-hidden rounded-lg bg-slate-900">
                  <img
                    src={cert.imagePath}
                    alt={cert.title}
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      borderRadius: "0.5rem",
                    }}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex items-center justify-center gap-1.5 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-emerald-500">
            <CheckCircle2 className="h-3 w-3" />
            Verified by Credly
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function CertificatesSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-15% 0px" });

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative overflow-hidden bg-slate-950 py-20 text-white md:py-32"
    >
      {/* Background Decor */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/2 h-80 w-80 rounded-full bg-blue-600/5 blur-[120px]" />
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-purple-600/5 blur-[100px]" />
      </div>

      <div className="container relative mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 space-y-4 text-center md:mb-20"
        >
          <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/5 px-3 py-1">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">
              — CERTIFICATIONS
            </span>
          </div>
          <h2 className="font-syne text-4xl font-black tracking-tight md:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              Certificates
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-slate-400">
            Professional certifications and achievements that validate my technical expertise
            in networking and cybersecurity.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <div className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mb-24">
          <StatCard 
            icon={<Award />} 
            value="2+" 
            label="Certificates Earned" 
            delay={0.1}
          />
          <StatCard 
            icon={<Shield />} 
            value="Cisco" 
            label="Verified Issuer" 
            delay={0.2}
          />
          <StatCard 
            icon={<CheckCircle />} 
            value="2024" 
            label="Recently Earned" 
            delay={0.3}
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {CERTIFICATES.map((cert, index) => (
            <CertificateCard key={cert.id} cert={cert} index={index} />
          ))}
        </div>

        {/* Bottom Badge */}
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.6 }}
           className="mt-16 flex flex-col items-center gap-3 text-slate-500"
        >
          <div className="h-px w-24 bg-slate-800" />
          <p className="text-xs font-medium uppercase tracking-[0.2em]">Verified credentials</p>
        </motion.div>
      </div>
    </section>
  );
}

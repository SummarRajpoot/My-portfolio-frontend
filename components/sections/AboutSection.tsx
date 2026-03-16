"use client";

import { motion } from "framer-motion";
import { Download, MessageCircle, Trophy, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const infoItems: { label: string; value: string }[] = [
  { label: "Location", value: "Faisalabad, Pakistan" },
  { label: "Languages", value: "Urdu, English" },
  { label: "Availability", value: "Open to Work" },
  { label: "Experience", value: "1+ Year" },
  { label: "Focus", value: "Full Stack + AI" },
  { label: "Education", value: "BS Software Engineering" },
];

function AboutSection() {
  return (
    <section
      id="about"
      className="bg-slate-950 py-20 text-white md:py-32"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-10 space-y-2"
        >
          <p className="text-sm font-medium tracking-[0.3em] text-blue-400">
            — ABOUT ME
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="space-y-3">
              <h2 className="font-syne text-4xl font-bold tracking-tight md:text-5xl">
                <span className="block">Passionate About Building</span>
                <span className="block bg-gradient-to-r from-blue-400 via-sky-400 to-purple-400 bg-clip-text text-transparent">
                  &amp; Teaching Tech
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-400">
              <p>
                I am a Software Engineer with hands-on experience in full stack
                web development, machine learning, and cloud technologies. I
                love building products that solve real-world problems.
              </p>
              <p>
                Beyond coding, I am deeply passionate about education. I have
                taught thousands of students through online platforms, helping
                them transition into tech careers. My goal is to bridge the gap
                between industry and education.
              </p>
            </div>

            <div className="grid gap-4 border border-slate-800/80 bg-slate-900/60 p-5 text-sm shadow-sm backdrop-blur-lg sm:grid-cols-2 sm:gap-5 sm:rounded-2xl">
              {infoItems.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-slate-100">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="/cv/Muhammad-Summar-Usman-Nasir-CV.pdf"
                download="Muhammad-Summar-Usman-Nasir-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg">
                  <Download className="mr-2 h-4 w-4"/>
                  Download CV
                </Button>
              </a>
              <button
                onClick={() => {
                  document.getElementById('contact')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center rounded-md bg-transparent border border-slate-600 px-6 py-3 text-sm font-medium text-slate-100 shadow-sm transition-colors hover:bg-slate-800/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
              >
                <MessageCircle className="mr-2 h-4 w-4"/>
                Let's Talk
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="space-y-6"
          >
            <div className="relative mx-auto h-[360px] w-full max-w-sm rounded-2xl bg-gradient-to-br from-blue-500 via-sky-400 to-purple-500 p-[3px] shadow-xl shadow-blue-900/40 md:h-[420px]">
              <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-slate-950 overflow-hidden">
                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden">
                  <Image
                    src="/images/summar-photo.jpg"
                    alt="Muhammad Summar Usman Nasir — Software Engineer"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>

                <div className="absolute -right-3 top-4 rounded-full border border-blue-400/40 bg-blue-500/10 px-4 py-1.5 text-xs font-medium text-blue-200 backdrop-blur z-10">
                  1+ Yr Experience
                </div>
              </div>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20% 0px" }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1 },
                },
              }}
              className="grid gap-3 sm:grid-cols-3"
            >
              <AchievementCard
                icon={<Trophy className="h-4 w-4 text-blue-400" />}
                value="2+"
                label="Projects"
              />
              <AchievementCard
                icon={<Users className="h-4 w-4 text-blue-400" />}
                value="100+"
                label="Students"
              />
              <AchievementCard
                icon={<Star className="h-4 w-4 text-yellow-400" />}
                value="5.0"
                label="Rating"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

type AchievementCardProps = {
  icon: React.ReactNode;
  value: string;
  label: string;
};

function AchievementCard({ icon, value, label }: AchievementCardProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3 shadow-sm backdrop-blur"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800/80">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-100">{value}</p>
        <p className="text-xs text-slate-400">{label}</p>
      </div>
    </motion.div>
  );
}

export default AboutSection;


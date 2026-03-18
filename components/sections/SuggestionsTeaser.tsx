"use client";

import { motion } from "framer-motion";
import { Lightbulb, ArrowRight, ThumbsUp, Code2, BookOpen } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function SuggestionsTeaser() {
  return (
    <section className="py-24 bg-[#0F172A] relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-[2rem] p-8 md:p-16 backdrop-blur-sm overflow-hidden relative group">
          {/* Subtle line pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-widest">
                  <div className="h-px w-8 bg-blue-400" />
                  Shape the future
                </div>
                <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-white">
                  Got a <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Great Idea?</span>
                </h2>
                <p className="text-slate-400 text-lg max-w-md">
                  I build projects and create courses based on community feedback. Submit your suggestions or upvote existing ones!
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex flex-wrap gap-4"
              >
                <Link href="/suggestions">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white rounded-full px-8 h-14 text-base font-bold shadow-lg shadow-blue-900/40 group">
                    Share Suggestion
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/suggestions#community">
                  <Button variant="outline" size="lg" className="border-slate-700 hover:bg-slate-800 text-white rounded-full px-8 h-14 text-base font-bold">
                    View Community Ideas
                  </Button>
                </Link>
              </motion.div>
            </div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                <FloatingIconCard 
                  icon={Code2} 
                  label="Project Ideas" 
                  color="text-emerald-400" 
                  delay={0}
                />
                <FloatingIconCard 
                  icon={BookOpen} 
                  label="Course Topics" 
                  color="text-blue-400" 
                  delay={0.1}
                />
                <FloatingIconCard 
                  icon={ThumbsUp} 
                  label="Upvote & Vote" 
                  color="text-yellow-400" 
                  delay={0.2}
                />
                <FloatingIconCard 
                  icon={Lightbulb} 
                  label="Help me Grow" 
                  color="text-purple-400" 
                  delay={0.3}
                />
              </motion.div>

              {/* Decorative Circle */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-blue-500/10 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FloatingIconCardProps {
  icon: any;
  label: string;
  color: string;
  delay: number;
}

function FloatingIconCard({ icon: Icon, label, color, delay }: FloatingIconCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="bg-slate-950/50 border border-slate-800 p-6 rounded-2xl flex flex-col items-center text-center gap-3 group/card"
    >
      <div className={cn("p-4 rounded-xl bg-slate-900 group-hover/card:scale-110 transition-transform", color)}>
        <Icon size={28} />
      </div>
      <span className="text-sm font-bold text-slate-300 uppercase tracking-tighter">{label}</span>
    </motion.div>
  );
}

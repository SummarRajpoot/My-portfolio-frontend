"use client";

import React, { useEffect, useState } from "react";
import { 
  Star, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  Plus, 
  User, 
  Building2, 
  Globe,
  Loader2,
  MoreVertical,
  Quote,
  Clock,
  ExternalLink
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter 
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { adminApi } from "@/lib/api/admin-api";
import { motion, AnimatePresence } from "framer-motion";

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("pending");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    company: "",
    country: "",
    message: "",
    avatar_url: "",
  });

  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getAllTestimonials();
      setTestimonials(data);
    } catch (err) {
      console.error("Failed to fetch testimonials", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleApprove = async (id: number) => {
    try {
      await adminApi.approveTestimonial(id);
      setTestimonials(testimonials.map(t => t.id === id ? { ...t, approved: true } : t));
    } catch (err) {
      alert("Failed to approve");
    }
  };

  const handleReject = async (id: number) => {
    try {
      await adminApi.rejectTestimonial(id);
      setTestimonials(testimonials.map(t => t.id === id ? { ...t, approved: false } : t));
    } catch (err) {
      alert("Failed to reject");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this testimonial?")) return;
    try {
      await adminApi.deleteTestimonial(id);
      setTestimonials(testimonials.filter(t => t.id !== id));
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const filtered = testimonials.filter(t => {
    if (activeTab === "pending") return !t.approved;
    if (activeTab === "approved") return t.approved;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-syne tracking-tight">Testimonials</h1>
          <p className="text-slate-400 text-sm">Review and approve feedback from clients and students</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setIsDialogOpen(true)} disabled>
          <Plus className="h-4 w-4 mr-2" />
          Add Manually
        </Button>
      </div>

      <div className="flex gap-2 bg-slate-900 w-fit p-1 rounded-xl border border-slate-800">
        {['pending', 'approved', 'all'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
              activeTab === tab 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" 
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {tab}
            <span className="ml-2 text-[10px] opacity-70">
              ({testimonials.filter(t => {
                if (tab === "pending") return !t.approved;
                if (tab === "approved") return t.approved;
                return true;
              }).length})
            </span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="h-64 bg-slate-900 animate-pulse rounded-2xl border border-slate-800" />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="h-full flex flex-col group hover:border-blue-500/50 transition-all duration-300">
                  <CardHeader className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-slate-800 overflow-hidden relative border border-slate-700">
                          {item.avatar_url ? (
                            <img src={item.avatar_url} alt={item.name} className="object-cover w-full h-full" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">
                              <User className="h-6 w-6" />
                            </div>
                          )}
                        </div>
                        <div>
                          <CardTitle className="text-base truncate max-w-[150px]">{item.name}</CardTitle>
                          <p className="text-xs text-slate-500 truncate max-w-[150px]">{item.role}</p>
                        </div>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         {Array(5).fill(0).map((_, i) => (
                           <Star key={i} className={`h-3 w-3 ${i < 5 ? 'fill-yellow-500 text-yellow-500' : 'text-slate-700'}`} />
                         ))}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="px-6 flex-1">
                    <div className="relative">
                      <Quote className="h-8 w-8 text-blue-600/10 absolute -top-2 -left-2" />
                      <p className="text-slate-300 text-sm italic line-clamp-4 pl-4 border-l-2 border-slate-800">
                        "{item.message}"
                      </p>
                    </div>
                    <div className="mt-6 space-y-2">
                       <div className="flex items-center gap-2 text-[11px] text-slate-500">
                         <Building2 className="h-3 w-3" />
                         {item.company}
                       </div>
                       <div className="flex items-center gap-2 text-[11px] text-slate-500">
                         <Globe className="h-3 w-3" />
                         {item.country}
                       </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-between gap-2 rounded-b-2xl">
                    <div className="flex gap-2">
                      {!item.approved ? (
                        <Button 
                          size="sm" 
                          className="bg-emerald-600 hover:bg-emerald-700 h-8"
                          onClick={() => handleApprove(item.id)}
                        >
                          <CheckCircle className="h-3.5 w-3.5 mr-1" />
                          Approve
                        </Button>
                      ) : (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="border-amber-600/30 text-amber-500 hover:bg-amber-600/10 h-8"
                          onClick={() => handleReject(item.id)}
                        >
                          <XCircle className="h-3.5 w-3.5 mr-1" />
                          Revoke
                        </Button>
                      )}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-red-400 hover:bg-red-500/10 h-8"
                      onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-32 text-center rounded-3xl border-2 border-dashed border-slate-800 bg-slate-900/20">
           <Star className="h-12 w-12 text-slate-700 mx-auto mb-4" />
           <h3 className="text-xl font-syne font-bold text-slate-300">No testimonials found</h3>
           <p className="text-slate-500 mt-1">Feedback from clients will appear here for your approval.</p>
        </div>
      )}

      {/* Manual Add Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
         <DialogContent>
            <DialogHeader>
               <DialogTitle>Add Testimonial</DialogTitle>
               <DialogDescription>Manually create a testimonial from a client or student.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
               {/* Form Fields - Placeholder for now as the manual add is secondary to approval */}
               <div className="col-span-2">
                 <p className="text-center py-10 text-slate-500">Manual creation coming soon. Focus is on approving submitted feedback.</p>
               </div>
            </div>
            <DialogFooter>
               <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
               <Button disabled className="bg-blue-600">Save Testimonial</Button>
            </DialogFooter>
         </DialogContent>
      </Dialog>
    </div>
  );
}

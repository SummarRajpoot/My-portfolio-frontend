"use client";

import React, { useEffect, useState } from "react";
import { 
  Lightbulb, 
  Search, 
  Trash2, 
  Eye, 
  CheckCircle, 
  Clock, 
  Loader2,
  Filter,
  ThumbsUp,
  X,
  MessageSquare,
  Shield,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableHead, 
  TableRow, 
  TableCell 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { suggestionsApi, type SuggestionResponse } from "@/lib/api/suggestions-api";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AdminSuggestionsPage() {
  const [suggestions, setSuggestions] = useState<SuggestionResponse[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedSuggestion, setSelectedSuggestion] = useState<SuggestionResponse | null>(null);
  const [adminNote, setAdminNote] = useState("");

  const fetchSuggestions = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token") || "";
      const res = await suggestionsApi.getAll({
        token,
        type: filterType === "all" ? undefined : filterType,
        status: filterStatus === "all" ? undefined : filterStatus,
        search: search || undefined,
        limit: 100
      });
      setSuggestions(res.suggestions);
      
      const statsRes = await suggestionsApi.getStats(token);
      setStats(statsRes);
    } catch (err) {
      console.error("Failed to fetch suggestions", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, [filterType, filterStatus]);

  const handleUpdate = async (id: number, data: any) => {
    try {
      const token = localStorage.getItem("token") || "";
      const updated = await suggestionsApi.update(id, data, token);
      setSuggestions(suggestions.map(s => s.id === id ? updated : s));
      if (selectedSuggestion?.id === id) {
        setSelectedSuggestion(updated);
      }
      // Refresh stats
      const statsRes = await suggestionsApi.getStats(token);
      setStats(statsRes);
    } catch (err) {
      alert("Failed to update suggestion");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this suggestion?")) return;
    try {
      const token = localStorage.getItem("token") || "";
      await suggestionsApi.delete(id, token);
      setSuggestions(suggestions.filter(s => s.id !== id));
      if (selectedSuggestion?.id === id) setSelectedSuggestion(null);
    } catch (err) {
      alert("Failed to delete suggestion");
    }
  };

  const saveAdminNote = () => {
    if (!selectedSuggestion) return;
    handleUpdate(selectedSuggestion.id, { admin_note: adminNote });
  };

  useEffect(() => {
    if (selectedSuggestion) {
      setAdminNote(selectedSuggestion.admin_note || "");
    }
  }, [selectedSuggestion]);

  const typeLabels: Record<string, string> = {
    course_topic: "Course",
    blog_topic: "Blog",
    project_idea: "Project",
    general_feedback: "Feedback",
    bug_report: "Bug",
  };

  const statusColors: Record<string, string> = {
    pending: "bg-slate-800 text-slate-400",
    reviewing: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    accepted: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    implemented: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    rejected: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  const priorityColors: Record<string, string> = {
    low: "bg-slate-800 text-slate-400",
    normal: "bg-blue-600/10 text-blue-400",
    high: "bg-red-600/10 text-red-400",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-syne tracking-tight">Suggestions</h1>
          <p className="text-slate-400 text-sm">Manage community ideas and feedback</p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchSuggestions} disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Clock className="h-4 w-4 mr-2" />}
          Refresh
        </Button>
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard title="Total" value={stats.total} icon={Lightbulb} color="text-yellow-400" />
          <StatCard title="Pending" value={stats.by_status.pending} icon={Clock} color="text-slate-400" />
          <StatCard title="Accepted" value={stats.by_status.accepted} icon={CheckCircle} color="text-emerald-400" />
          <StatCard title="Implemented" value={stats.by_status.implemented} icon={ArrowRight} color="text-purple-400" />
        </div>
      )}

      <Card className="border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <Input 
              placeholder="Search by title, name, email..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchSuggestions()}
              className="pl-10 h-10"
            />
          </div>
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-md px-3 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            <option value="course_topic">Courses</option>
            <option value="blog_topic">Blog</option>
            <option value="project_idea">Projects</option>
            <option value="general_feedback">Feedback</option>
            <option value="bug_report">Bugs</option>
          </select>
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-md px-3 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="reviewing">Reviewing</option>
            <option value="accepted">Accepted</option>
            <option value="implemented">Implemented</option>
            <option value="rejected">Rejected</option>
          </select>
        </CardContent>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>From</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Public</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array(5).fill(0).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={7} className="py-8 text-center">
                    <div className="h-4 bg-slate-800 animate-pulse rounded w-3/4 mx-auto" />
                  </TableCell>
                </TableRow>
              ))
            ) : suggestions.length > 0 ? (
              suggestions.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{item.name}</span>
                      <span className="text-[10px] text-slate-500 truncate max-w-[120px]">{item.email}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs font-medium text-slate-400">{typeLabels[item.type]}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-slate-200 line-clamp-1 max-w-[180px]">{item.title}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("text-[10px] uppercase font-bold border-none", priorityColors[item.priority] || "")}>
                      {item.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("text-[10px] uppercase font-bold", statusColors[item.status.toLowerCase()] || "")}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Switch 
                      checked={item.is_public} 
                      onCheckedChange={(checked) => handleUpdate(item.id, { is_public: checked })}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => setSelectedSuggestion(item)} className="text-blue-400">
                        <Eye size={16} />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="text-red-400">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="py-20 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Lightbulb className="h-10 w-10 text-slate-700" />
                    <p>No suggestions found matching your criteria</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      <AnimatePresence>
        {selectedSuggestion && (
          <div className="fixed inset-0 z-[100] flex items-center justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSuggestion(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-2xl h-full bg-slate-900 border-l border-slate-800 shadow-2xl overflow-y-auto"
            >
              <div className="p-8 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-yellow-500/10 flex items-center justify-center">
                      <Lightbulb size={24} className="text-yellow-500" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold font-syne">{selectedSuggestion.title}</h2>
                      <p className="text-slate-400 text-sm">{selectedSuggestion.name} ({selectedSuggestion.email})</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedSuggestion(null)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <DetailItem label="Type" value={typeLabels[selectedSuggestion.type]} icon={Lightbulb} color="text-blue-400" />
                  <DetailItem label="Priority" value={selectedSuggestion.priority} icon={Shield} color="text-red-400" />
                  <DetailItem label="Upvotes" value={selectedSuggestion.upvotes} icon={ThumbsUp} color="text-yellow-400" />
                  <DetailItem label="Date" value={new Date(selectedSuggestion.created_at).toLocaleDateString()} icon={Clock} color="text-emerald-400" />
                </div>

                <div className="space-y-4">
                  <h3 className="text-[10px] text-slate-500 uppercase font-bold tracking-widest px-1">Description</h3>
                  <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-800 text-slate-300 leading-relaxed font-inter">
                    {selectedSuggestion.description}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-[10px] text-slate-500 uppercase font-bold tracking-widest px-1">Admin Note</h3>
                  <Textarea 
                    value={adminNote} 
                    onChange={(e) => setAdminNote(e.target.value)}
                    placeholder="Add an internal note (only visible to you)..."
                    rows={4}
                  />
                  <Button onClick={saveAdminNote} size="sm" className="bg-blue-600">Save Note</Button>
                </div>

                <div className="pt-8 border-t border-slate-800 flex flex-wrap gap-2">
                  <StatusButton status="reviewing" current={selectedSuggestion.status} onClick={(s: string) => handleUpdate(selectedSuggestion.id, { status: s })} color="bg-blue-600" />
                  <StatusButton status="accepted" current={selectedSuggestion.status} onClick={(s: string) => handleUpdate(selectedSuggestion.id, { status: s })} color="bg-emerald-600" />
                  <StatusButton status="implemented" current={selectedSuggestion.status} onClick={(s: string) => handleUpdate(selectedSuggestion.id, { status: s })} color="bg-purple-600" />
                  <StatusButton status="rejected" current={selectedSuggestion.status} onClick={(s: string) => handleUpdate(selectedSuggestion.id, { status: s })} color="bg-red-600" />
                  
                  <Button 
                    variant="destructive" 
                    onClick={() => handleDelete(selectedSuggestion.id)}
                    className="ml-auto"
                  >
                    <Trash2 size={16} className="mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: { title: string; value: string | number; icon: any; color: string }) {
  return (
    <Card className="border-slate-800 bg-slate-900/40">
      <CardContent className="p-4 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1">{title}</p>
          <div className="text-2xl font-bold text-white">{value}</div>
        </div>
        <div className={cn("p-2 rounded-lg bg-slate-800", color)}>
          <Icon size={20} />
        </div>
      </CardContent>
    </Card>
  );
}

function DetailItem({ label, value, icon: Icon, color }: { label: string; value: string | number; icon: any; color: string }) {
  return (
    <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-800">
      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">{label}</p>
      <div className="flex items-center gap-2 text-sm font-semibold capitalize">
        <Icon className={cn("h-3.5 w-3.5", color)} />
        {value}
      </div>
    </div>
  );
}

function StatusButton({ status, current, onClick, color }: { status: string; current: string; onClick: (s: string) => void; color: string }) {
  const isActive = current.toLowerCase() === status.toLowerCase();
  return (
    <Button 
      variant={isActive ? "default" : "outline"} 
      onClick={() => onClick(status)}
      className={cn(
        "rounded-full text-xs font-bold uppercase tracking-wider h-8",
        isActive ? color : "border-slate-700 text-slate-400"
      )}
    >
      {status}
    </Button>
  );
}

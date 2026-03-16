"use client";

import React, { useEffect, useState } from "react";
import { 
  Mail, 
  Search, 
  Trash2, 
  Eye, 
  CheckCircle, 
  Clock, 
  MoreHorizontal,
  Loader2,
  Filter,
  ArrowRight,
  MessageSquare,
  Shield,
  Smartphone,
  Globe,
  Reply,
  Calendar,
  X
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
import { adminApi } from "@/lib/api/admin-api";
import { motion, AnimatePresence } from "framer-motion";

export default function MessagesPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<any | null>(null);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getMessages();
      setMessages(data.items || []);
    } catch (err) {
      console.error("Failed to fetch messages", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleMarkRead = async (id: number) => {
    try {
      await adminApi.markRead(id);
      setMessages(messages.map(m => m.id === id ? { ...m, is_read: true } : m));
      if (selectedMessage?.id === id) {
        setSelectedMessage({ ...selectedMessage, is_read: true });
      }
    } catch (err) {
      alert("Failed to mark as read");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    try {
      await adminApi.deleteMessage(id);
      setMessages(messages.filter(m => m.id !== id));
      if (selectedMessage?.id === id) setSelectedMessage(null);
    } catch (err) {
      alert("Failed to delete message");
    }
  };

  const filteredMessages = messages.filter(m => {
    if (filter === "unread") return !m.is_read;
    if (filter === "replied") return m.is_replied;
    return true;
  }).filter(m => {
    if (!search) return true;
    const s = search.toLowerCase();
    return (
      m.first_name.toLowerCase().includes(s) ||
      m.last_name.toLowerCase().includes(s) ||
      m.email.toLowerCase().includes(s) ||
      m.subject.toLowerCase().includes(s)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-syne tracking-tight">Messages</h1>
          <p className="text-slate-400 text-sm">Manage incoming contact inquiries and feedback</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={fetchMessages} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Clock className="h-4 w-4 mr-2" />}
            Refresh
          </Button>
        </div>
      </div>

      <Card className="border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <Input 
              placeholder="Search by name, email or subject..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-10"
            />
          </div>
          <div className="flex gap-2 min-w-max">
            {['all', 'unread', 'replied'].map((f) => (
              <Button
                key={f}
                variant={filter === f ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setFilter(f)}
                className="capitalize"
              >
                {f}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">From</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array(5).fill(0).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={5} className="py-8 text-center">
                    <div className="h-4 bg-slate-800 animate-pulse rounded w-3/4 mx-auto" />
                  </TableCell>
                </TableRow>
              ))
            ) : filteredMessages.length > 0 ? (
              filteredMessages.map((msg) => (
                <TableRow key={msg.id} className={!msg.is_read ? "bg-blue-600/5" : ""}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs ${!msg.is_read ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                        {msg.first_name[0]}{msg.last_name[0]}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold">{msg.first_name} {msg.last_name}</span>
                        <span className="text-xs text-slate-500 truncate max-w-[150px]">{msg.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={!msg.is_read ? "font-bold text-slate-100" : "text-slate-400"}>
                      {msg.subject}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1.5">
                      {!msg.is_read && (
                        <span className="bg-blue-600/10 text-blue-500 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase">New</span>
                      )}
                      {msg.is_replied && (
                        <span className="bg-emerald-600/10 text-emerald-500 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase">Replied</span>
                      )}
                      {msg.is_read && !msg.is_replied && (
                        <span className="bg-slate-600/10 text-slate-500 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase">Read</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-500 text-xs">
                    {new Date(msg.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => setSelectedMessage(msg)}
                        className="text-blue-400"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDelete(msg.id)}
                        className="text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="py-20 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <Mail className="h-10 w-10 text-slate-700" />
                    <p>No messages found matching your criteria</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Message View Drawer/Modal */}
      <AnimatePresence>
        {selectedMessage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMessage(null)}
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
                    <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-blue-500/20">
                      {selectedMessage.first_name[0]}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold font-syne">{selectedMessage.first_name} {selectedMessage.last_name}</h2>
                      <p className="text-slate-400 text-sm">{selectedMessage.email}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedMessage(null)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-800">
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Date</p>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-3.5 w-3.5 text-blue-400" />
                      {new Date(selectedMessage.created_at).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-800">
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Status</p>
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      {selectedMessage.is_read ? (
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Clock className="h-3.5 w-3.5 text-blue-500" />
                      )}
                      {selectedMessage.is_read ? 'Read' : 'Unread'}
                    </div>
                  </div>
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-800">
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Subject</p>
                    <div className="flex items-center gap-2 text-sm truncate">
                      <MessageSquare className="h-3.5 w-3.5 text-purple-400" />
                      {selectedMessage.subject}
                    </div>
                  </div>
                  <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-800">
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Budget</p>
                    <div className="flex items-center gap-2 text-sm">
                      <Globe className="h-3.5 w-3.5 text-orange-400" />
                      {selectedMessage.budget_range || 'N/A'}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-[10px] text-slate-500 uppercase font-bold tracking-widest px-1">Message Content</h3>
                  <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-800 text-slate-300 leading-relaxed font-inter">
                    {selectedMessage.message}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-[10px] text-slate-500 uppercase font-bold tracking-widest px-1">Source Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-sm text-slate-400 bg-slate-800/30 p-3 rounded-xl border border-slate-800">
                      <Shield className="h-4 w-4 text-blue-400" />
                      IP Address: <span className="text-slate-200">{selectedMessage.ip_address || "Unknown"}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-400 bg-slate-800/30 p-3 rounded-xl border border-slate-800">
                      <Smartphone className="h-4 w-4 text-purple-400" />
                      Platform: <span className="text-slate-200 truncate">{selectedMessage.user_agent || "Web Browser"}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-800 flex flex-wrap gap-3">
                  {!selectedMessage.is_read && (
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700" 
                      onClick={() => handleMarkRead(selectedMessage.id)}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark as Read
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      window.location.href = `mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`;
                      adminApi.markReplied(selectedMessage.id).then(() => fetchMessages());
                    }}
                  >
                    <Reply className="h-4 w-4 mr-2" />
                    Reply via Email
                  </Button>
                  <Button 
                    variant="destructive" 
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="ml-auto"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Message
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

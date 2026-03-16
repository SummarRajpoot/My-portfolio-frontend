"use client";

import React, { useEffect, useState } from "react";
import { 
  Mail, 
  FileText, 
  Code2, 
  Star, 
  Eye, 
  Trash2, 
  TrendingUp,
  ArrowUpRight,
  Loader2
} from "lucide-react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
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
import { adminApi, AdminStats } from "@/lib/api/admin-api";
import Link from "next/link";

const StatsCard = ({ title, value, icon: Icon, color, subtitle, unread }: any) => (
  <Card className="group">
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div className={`p-3 rounded-2xl ${color.bg} ${color.text} transition-transform group-hover:scale-110 duration-300`}>
          <Icon className="h-6 w-6" />
        </div>
        {unread && (
          <span className="bg-red-500/10 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-500/20">
            {unread} unread
          </span>
        )}
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-bold font-syne tracking-tight">{value}</h3>
        <p className="text-sm font-medium text-slate-400 mt-1">{title}</p>
      </div>
      <div className="mt-4 flex items-center text-xs text-slate-500">
        <TrendingUp className="h-3 w-3 mr-1 text-emerald-500" />
        <span>{subtitle}</span>
      </div>
    </CardContent>
  </Card>
);

export default function Dashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminApi.getStats();
        setStats(data);
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      title: "Total Messages",
      value: stats.overview.total_messages,
      icon: Mail,
      color: { bg: "bg-blue-600/10", text: "text-blue-600" },
      subtitle: "Contact inquiries",
      unread: stats.overview.unread_messages > 0 ? `${stats.overview.unread_messages}` : null,
    },
    {
      title: "Blog Posts",
      value: stats.overview.total_blog_posts,
      icon: FileText,
      color: { bg: "bg-purple-600/10", text: "text-purple-600" },
      subtitle: `${stats.overview.published_posts} published posts`,
    },
    {
      title: "Projects",
      value: stats.overview.total_projects,
      icon: Code2,
      color: { bg: "bg-emerald-600/10", text: "text-emerald-600" },
      subtitle: `${stats.overview.published_projects} published projects`,
    },
    {
      title: "Testimonials",
      value: stats.overview.total_testimonials,
      icon: Star,
      color: { bg: "bg-orange-600/10", text: "text-orange-600" },
      subtitle: `${stats.overview.pending_testimonials} pending approval`,
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {statCards.map((card, i) => (
          <StatsCard key={i} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Messages Chart */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg font-syne">Contact Messages</CardTitle>
            <CardDescription>Last 6 months activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.monthly_messages}>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity={1} />
                      <stop offset="100%" stopColor="#BC66FF" stopOpacity={1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    stroke="#64748b" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#64748b" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                  />
                  <Tooltip 
                    cursor={{ fill: '#334155', opacity: 0.4 }}
                    contentStyle={{ 
                      backgroundColor: '#0f172a', 
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#f8fafc'
                    }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {stats.monthly_messages.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill="url(#barGradient)" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Top Blog Posts */}
        <Card className="lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-syne">Top Articles</CardTitle>
              <CardDescription>By most views</CardDescription>
            </div>
            <Link href="/admin/blog">
              <Button variant="ghost" size="sm" className="text-blue-400">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {stats.top_blog_posts.map((post: any, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium truncate max-w-[250px]">{post.title}</span>
                    <span className="bg-blue-600/10 text-blue-500 px-2 py-0.5 rounded-full text-xs font-bold">
                      {post.views} views
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${post.progress}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-blue-600 to-purple-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Messages Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg font-syne">Recent Messages</CardTitle>
            <CardDescription>Latest inquiries from contact form</CardDescription>
          </div>
          <Link href="/admin/messages">
            <Button className="bg-blue-600 hover:bg-blue-700 text-sm">
              Manage All
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sender</TableHead>
                <TableHead className="hidden md:table-cell">Subject</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stats.recent_messages.map((message) => (
                <TableRow key={message.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-semibold">{message.name}</span>
                      <span className="text-xs text-slate-500">{message.email}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{message.subject}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {new Date(message.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {message.is_read ? (
                      <span className="text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full text-[11px] font-bold">READ</span>
                    ) : (
                      <span className="text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full text-[11px] font-bold">NEW</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-blue-400">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-400">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {stats.recent_messages.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-10 text-slate-500">
                    No recent messages found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

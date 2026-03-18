"use client";

import React, { useEffect, useState } from "react";
import { 
  FileText, 
  Plus, 
  Search, 
  Eye, 
  Trash2, 
  Clock, 
  Loader2, 
  Edit3,
  Calendar,
  Tag,
  BarChart3,
  ChevronRight,
  Monitor
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter 
} from "@/components/ui/dialog";
import { adminApi } from "@/lib/api/admin-api";
import { motion, AnimatePresence } from "framer-motion";

export default function BlogAdminPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<any | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    cover_image: "",
    author: "Muhammad Summar",
    tags: [] as string[],
    published: true,
  });
  const [tagInput, setTagInput] = useState("");

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getAllPosts();
      setPosts(data.posts || []);
    } catch (err) {
      console.error("Failed to fetch blog posts", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const openAddDialog = () => {
    setEditingPost(null);
    setFormData({
      title: "",
      excerpt: "",
      content: "",
      cover_image: "",
      author: "Muhammad Summar",
      tags: [],
      published: true,
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (post: any) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content || "",
      cover_image: post.cover_image || "",
      author: post.author || "Muhammad Summar",
      tags: post.tags || [],
      published: post.published,
    });
    setIsDialogOpen(true);
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()],
      });
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(t => t !== tag),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingPost) {
        await adminApi.updatePost(editingPost.slug, formData);
      } else {
        await adminApi.createPost(formData);
      }
      setIsDialogOpen(false);
      fetchPosts();
    } catch (err) {
      alert("Failed to save post");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    try {
      await adminApi.deletePost(slug);
      setPosts(posts.filter(p => p.slug !== slug));
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const filteredPosts = posts.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.excerpt.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-syne tracking-tight">Blog Articles</h1>
          <p className="text-slate-400 text-sm">Write, edit and manage your thoughts and insights</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={openAddDialog}>
          <Plus className="h-4 w-4 mr-2" />
          New Article
        </Button>
      </div>

      <Card className="border-slate-800 bg-slate-900/50 backdrop-blur-sm p-4">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <Input 
            placeholder="Search articles by title or content..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-10"
          />
        </div>
      </Card>

      {loading ? (
        <div className="space-y-4">
           {Array(4).fill(0).map((_, i) => (
             <div key={i} className="h-24 bg-slate-900 animate-pulse rounded-2xl border border-slate-800" />
           ))}
        </div>
      ) : filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          <AnimatePresence>
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group"
              >
                <Card className="flex flex-col md:flex-row items-center border-slate-800 hover:border-blue-500/50 transition-all duration-300">
                  <div className="w-full md:w-48 aspect-video md:aspect-square bg-slate-800 relative overflow-hidden shrink-0">
                    {post.cover_image ? (
                      <img 
                        src={post.cover_image} 
                        alt={post.title} 
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-700">
                        <FileText className="h-10 w-10" />
                      </div>
                    )}
                    <div className="absolute top-2 left-2">
                       {!post.published && (
                         <Badge variant="secondary" className="bg-slate-900/80 backdrop-blur-md">Draft</Badge>
                       )}
                    </div>
                  </div>
                  
                  <div className="flex-1 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                         <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{post.author}</span>
                         <span className="text-slate-700">•</span>
                         <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{new Date(post.created_at).toLocaleDateString()}</span>
                      </div>
                      <h3 className="text-lg font-syne font-bold truncate group-hover:text-blue-400 transition-colors uppercase">
                        {post.title}
                      </h3>
                      <p className="text-slate-400 text-sm line-clamp-1 italic">
                        {post.excerpt}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-3 pt-1">
                        {post.tags?.map((tag: string, i: number) => (
                          <Badge key={i} variant="outline" className="text-[9px] lowercase border-slate-800">{tag}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col lg:flex-row items-center gap-6 px-4 py-2 bg-slate-800/20 rounded-2xl border border-slate-800/50">
                       <div className="text-center">
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-0.5">Views</p>
                          <div className="flex items-center gap-1.5 justify-center">
                             <BarChart3 className="h-3 w-3 text-blue-400" />
                             <span className="text-sm font-bold text-slate-200">{post.views}</span>
                          </div>
                       </div>
                       <div className="h-8 w-[1px] bg-slate-800 hidden lg:block" />
                       <div className="text-center">
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-0.5">Read</p>
                          <div className="flex items-center gap-1.5 justify-center text-slate-400">
                             <Clock className="h-3 w-3" />
                             <span className="text-sm">{post.read_time || '5 min'}</span>
                          </div>
                       </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button variant="ghost" size="icon" className="h-10 w-10 text-blue-400 hover:bg-blue-500/10" onClick={() => openEditDialog(post)}>
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-10 w-10 text-red-500 hover:bg-red-500/10" onClick={() => handleDelete(post.slug)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer">
                         <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400">
                           <ChevronRight className="h-4 w-4" />
                         </Button>
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-32 text-center rounded-3xl border-2 border-dashed border-slate-800 bg-slate-900/20">
           <FileText className="h-12 w-12 text-slate-700 mx-auto mb-4" />
           <h3 className="text-xl font-syne font-bold text-slate-300">No articles found</h3>
           <p className="text-slate-500 mt-1">Share your thoughts with the world by writing your first post.</p>
        </div>
      )}

      {/* Edit/Add Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
         <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col p-0 overflow-hidden">
            <DialogHeader className="p-8 pb-4">
               <DialogTitle className="text-2xl">{editingPost ? 'Edit Article' : 'Write New Article'}</DialogTitle>
               <DialogDescription>Create engaging content with Markdown support.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-8 py-4 space-y-6">
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="space-y-2">
                       <label className="text-xs text-slate-500 uppercase font-bold tracking-widest px-1">Post Title</label>
                       <Input 
                         value={formData.title} 
                         onChange={(e) => setFormData({...formData, title: e.target.value})}
                         placeholder="The Future of AI in Software Engineering"
                         className="h-12 text-lg font-syne"
                         required
                       />
                    </div>
                    
                    <div className="space-y-2">
                       <label className="text-xs text-slate-500 uppercase font-bold tracking-widest px-1">Excerpt (Summary)</label>
                       <textarea 
                         className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 min-h-[80px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-slate-300"
                         value={formData.excerpt} 
                         onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                         placeholder="A brief summary for the listing page..."
                         required
                       />
                    </div>

                    <div className="space-y-2">
                       <label className="text-xs text-slate-500 uppercase font-bold tracking-widest px-1">Content (Markdown)</label>
                       <textarea 
                         className="w-full bg-slate-950 border border-slate-800 rounded-xl p-6 min-h-[400px] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-300"
                         value={formData.content} 
                         onChange={(e) => setFormData({...formData, content: e.target.value})}
                         placeholder="# Introduction\n\nWrite your post content here..."
                         required
                       />
                    </div>
                  </div>

                  <div className="space-y-8">
                     <div className="space-y-4 p-5 bg-slate-800/30 rounded-2xl border border-slate-800">
                        <label className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Configuration</label>
                        
                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-medium">Cover Image URL</label>
                          <Input 
                            value={formData.cover_image} 
                            onChange={(e) => setFormData({...formData, cover_image: e.target.value})}
                            placeholder="https://..."
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs text-slate-400 font-medium">Author Name</label>
                          <Input 
                            value={formData.author} 
                            onChange={(e) => setFormData({...formData, author: e.target.value})}
                            placeholder="Muhammad Summar"
                          />
                        </div>

                        <div className="flex items-center justify-between py-2">
                          <span className="text-xs text-slate-400 font-medium">Visible to Public</span>
                          <Switch 
                            checked={formData.published} 
                            onCheckedChange={(val) => setFormData({...formData, published: val})} 
                          />
                        </div>
                     </div>

                     <div className="space-y-4 p-5 bg-slate-800/30 rounded-2xl border border-slate-800">
                        <label className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Categories & Tags</label>
                        <div className="flex gap-2">
                          <Input 
                            value={tagInput} 
                            onChange={(e) => setTagInput(e.target.value)}
                            placeholder="Add tag"
                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                          />
                          <Button type="button" size="sm" onClick={handleAddTag}>Add</Button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                           {formData.tags.map((tag, i) => (
                             <Badge key={i} variant="secondary" className="group">
                                {tag}
                                <button type="button" onClick={() => removeTag(tag)} className="ml-1 opacity-50 group-hover:opacity-100">
                                   <Tag className="h-2 w-2" />
                                </button>
                             </Badge>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </form>
            <div className="p-8 pt-4 border-t border-slate-800 bg-slate-900 flex justify-end gap-3">
               <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
               <Button type="submit" onClick={handleSubmit} className="bg-blue-600 min-w-[140px]" disabled={submitting}>
                 {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : editingPost ? 'Update Post' : 'Publish Article'}
               </Button>
            </div>
         </DialogContent>
      </Dialog>
    </div>
  );
}

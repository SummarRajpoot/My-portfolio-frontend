"use client";

import React, { useEffect, useState } from "react";
import { 
  Code2, 
  Plus, 
  Search, 
  Eye, 
  Trash2, 
  ExternalLink, 
  Github, 
  Loader2, 
  Edit3,
  Image as ImageIcon,
  Tag,
  Star,
  Check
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

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image_url: "",
    github_url: "",
    live_url: "",
    tech_stack: [] as string[],
    featured: false,
    published: true,
  });
  const [techInput, setTechInput] = useState("");

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getProjects();
      setProjects(data);
    } catch (err) {
      console.error("Failed to fetch projects", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const openAddDialog = () => {
    setEditingProject(null);
    setFormData({
      title: "",
      description: "",
      image_url: "",
      github_url: "",
      live_url: "",
      tech_stack: [],
      featured: false,
      published: true,
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (project: any) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      image_url: project.image_url,
      github_url: project.github_url || "",
      live_url: project.live_url || "",
      tech_stack: project.tech_stack || [],
      featured: project.featured,
      published: project.published,
    });
    setIsDialogOpen(true);
  };

  const handleAddTech = () => {
    if (techInput.trim() && !formData.tech_stack.includes(techInput.trim())) {
      setFormData({
        ...formData,
        tech_stack: [...formData.tech_stack, techInput.trim()],
      });
      setTechInput("");
    }
  };

  const removeTech = (tech: string) => {
    setFormData({
      ...formData,
      tech_stack: formData.tech_stack.filter(t => t !== tech),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingProject) {
        await adminApi.updateProject(editingProject.id, formData);
      } else {
        await adminApi.createProject(formData);
      }
      setIsDialogOpen(false);
      fetchProjects();
    } catch (err) {
      alert("Failed to save project");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await adminApi.deleteProject(id);
      setProjects(projects.filter(p => p.id !== id));
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-syne tracking-tight">Projects</h1>
          <p className="text-slate-400 text-sm">Manage your portfolio showcase and links</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={openAddDialog}>
          <Plus className="h-4 w-4 mr-2" />
          Add Project
        </Button>
      </div>

      <Card className="border-slate-800 bg-slate-900/50 backdrop-blur-sm p-4">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <Input 
            placeholder="Filter projects by name or description..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {Array(6).fill(0).map((_, i) => (
             <div key={i} className="h-80 bg-slate-900 animate-pulse rounded-2xl border border-slate-800" />
          ))}
        </div>
      ) : filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group h-full"
              >
                <Card className="h-full flex flex-col overflow-hidden border-slate-800 hover:border-blue-500/50 transition-all duration-300">
                  <div className="aspect-video w-full bg-slate-800 relative overflow-hidden">
                    <img 
                      src={project.image_url} 
                      alt={project.title} 
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      onError={(e: any) => e.target.src = "https://via.placeholder.com/800x450?text=No+Image"}
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                       {project.featured && (
                         <Badge variant="purple" className="flex gap-1 items-center">
                           <Star className="h-3 w-3 fill-current" />
                           Featured
                         </Badge>
                       )}
                       {!project.published && (
                         <Badge variant="secondary">Draft</Badge>
                       )}
                    </div>
                  </div>
                  <CardHeader className="p-6 pb-2">
                    <CardTitle className="text-xl font-syne group-hover:text-blue-400 transition-colors uppercase tracking-tight">
                      {project.title}
                    </CardTitle>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {project.tech_stack?.slice(0, 3).map((tech: string, i: number) => (
                        <Badge key={i} variant="outline" className="text-[10px] lowercase">{tech}</Badge>
                      ))}
                      {project.tech_stack?.length > 3 && (
                        <Badge variant="outline" className="text-[10px]">+{project.tech_stack.length - 3}</Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="px-6 py-4 flex-1">
                    <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </CardContent>
                  <CardFooter className="px-6 py-4 border-t border-slate-800 bg-slate-900/50 flex justify-between">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-400" onClick={() => openEditDialog(project)}>
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500" onClick={() => handleDelete(project.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      {project.github_url && (
                        <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" size="icon" className="h-8 w-8">
                            <Github className="h-4 w-4" />
                          </Button>
                        </a>
                      )}
                      {project.live_url && (
                        <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" size="icon" className="h-8 w-8 text-blue-500">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </a>
                      )}
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-32 text-center rounded-3xl border-2 border-dashed border-slate-800 bg-slate-900/20">
           <Code2 className="h-12 w-12 text-slate-700 mx-auto mb-4" />
           <h3 className="text-xl font-syne font-bold text-slate-300">No projects found</h3>
           <p className="text-slate-500 mt-1">Start by adding your first project to the portfolio.</p>
        </div>
      )}

      {/* Edit/Add Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
         <DialogContent className="max-w-2xl">
            <DialogHeader>
               <DialogTitle>{editingProject ? 'Edit Project' : 'Add New Project'}</DialogTitle>
               <DialogDescription>Fill in the details for your project showcase.</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 py-4">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Project Title</label>
                    <Input 
                      value={formData.title} 
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      placeholder="e.g. AI-Powered SaaS"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Image URL</label>
                    <div className="relative">
                       <ImageIcon className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                       <Input 
                         className="pl-10"
                         value={formData.image_url} 
                         onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                         placeholder="https://..."
                         required
                       />
                    </div>
                  </div>
                  <div className="col-span-1 md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-slate-300">Description</label>
                    <textarea 
                      className="w-full bg-slate-950 border border-slate-800 rounded-md p-3 min-h-[100px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.description} 
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="Detailed project description..."
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">GitHub URL</label>
                    <Input 
                      value={formData.github_url} 
                      onChange={(e) => setFormData({...formData, github_url: e.target.value})}
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Live URL</label>
                    <Input 
                      value={formData.live_url} 
                      onChange={(e) => setFormData({...formData, live_url: e.target.value})}
                      placeholder="https://..."
                    />
                  </div>
                  
                  <div className="col-span-1 md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-slate-300">Tech Stack</label>
                    <div className="flex gap-2 mb-2">
                      <Input 
                        value={techInput} 
                        onChange={(e) => setTechInput(e.target.value)}
                        placeholder="Add tech (e.g. Next.js, FastAPI)"
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTech())}
                      />
                      <Button type="button" size="sm" onClick={handleAddTech}>Add</Button>
                    </div>
                    <div className="flex flex-wrap gap-2 min-h-[30px] p-2 bg-slate-950 rounded-md border border-slate-800">
                       {formData.tech_stack.map((tech, i) => (
                         <Badge key={i} variant="secondary" className="flex gap-1 items-center">
                            {tech}
                            <button type="button" onClick={() => removeTech(tech)}>
                               <Tag className="h-3 w-3 hover:text-red-500" />
                            </button>
                         </Badge>
                       ))}
                       {formData.tech_stack.length === 0 && <span className="text-xs text-slate-600 italic">No tags added</span>}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl border border-slate-800">
                     <div className="space-y-0.5">
                       <p className="text-sm font-semibold">Featured Project</p>
                       <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Show in featured section</p>
                     </div>
                     <Switch 
                       checked={formData.featured} 
                       onCheckedChange={(val) => setFormData({...formData, featured: val})} 
                     />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl border border-slate-800">
                     <div className="space-y-0.5">
                       <p className="text-sm font-semibold">Published</p>
                       <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Visibility on website</p>
                     </div>
                     <Switch 
                       checked={formData.published} 
                       onCheckedChange={(val) => setFormData({...formData, published: val})} 
                     />
                  </div>
               </div>

               <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 min-w-[120px]" disabled={submitting}>
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : editingProject ? 'Update' : 'Create'}
                  </Button>
               </DialogFooter>
            </form>
         </DialogContent>
      </Dialog>
    </div>
  );
}

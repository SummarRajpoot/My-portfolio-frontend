"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  Code2,
  Star,
  Mail,
  LogOut,
  Menu,
  X,
  User,
  ChevronRight,
  Lightbulb,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { adminApi } from "@/lib/api/admin-api";

interface SidebarItemProps {
  href: string;
  icon: React.ElementType;
  label: string;
  badge?: number;
  active: boolean;
  onClick?: () => void;
}

const SidebarItem = ({
  href,
  icon: Icon,
  label,
  badge,
  active,
  onClick,
}: SidebarItemProps) => (
  <Link
    href={href}
    onClick={onClick}
    className={cn(
      "flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group",
      active
        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
        : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
    )}
  >
    <div className="flex items-center gap-3">
      <Icon
        className={cn(
          "h-5 w-5",
          active ? "text-white" : "text-slate-400 group-hover:text-slate-100"
        )}
      />
      <span className="font-medium">{label}</span>
    </div>
    {badge && badge > 0 ? (
      <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
        {badge}
      </span>
    ) : (
      active && <ChevronRight className="h-4 w-4" />
    )}
  </Link>
);

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkAuth = async () => {
      const isValid = await adminApi.verifyToken();
      if (!isValid) {
        router.push("/admin/login");
      } else {
        setIsAuthorized(true);
        fetchStats();
      }
    };

    const fetchStats = async () => {
      try {
        const stats = await adminApi.getStats();
        setUnreadCount(stats.overview.unread_messages);
      } catch (err) {
        console.error("Failed to fetch sidebar stats", err);
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    document.cookie =
      "admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC; SameSite=Strict";
    router.push("/admin/login");
  };

  const menuItems = [
    {
      href: "/admin",
      icon: LayoutDashboard,
      label: "Dashboard",
    },
    {
      href: "/admin/blog",
      icon: FileText,
      label: "Blog Posts",
    },
    {
      href: "/admin/projects",
      icon: Code2,
      label: "Projects",
    },
    {
      href: "/admin/testimonials",
      icon: Star,
      label: "Testimonials",
    },
    {
      href: "/admin/messages",
      icon: Mail,
      label: "Messages",
      badge: unreadCount,
    },
    {
      href: "/admin/suggestions",
      icon: Lightbulb,
      label: "Suggestions",
    },
  ];

  const getPageTitle = () => {
    const item = menuItems.find((i) => i.href === pathname);
    return item ? item.label : "Admin Panel";
  };

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 border-r border-slate-800 transition-transform duration-300 lg:translate-x-0 overflow-y-auto flex flex-col",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <Link href="/admin" className="flex items-center gap-3">
              <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
                MS
              </div>
              <div>
                <span className="block font-syne font-bold text-lg leading-none">
                  MS Admin
                </span>
                <span className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">
                  v1.0.0
                </span>
              </div>
            </Link>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <SidebarItem
                key={item.href}
                {...item}
                active={pathname === item.href}
                onClick={() => setIsSidebarOpen(false)}
              />
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-6 px-2">
            <div className="h-10 w-10 bg-slate-800 rounded-full flex items-center justify-center text-blue-400 border border-slate-700">
              <User className="h-5 w-5" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate">Muhammad Summar</p>
              <p className="text-[11px] text-slate-500 truncate">
                summar@portfolio.com
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-all duration-200 font-medium"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-20 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 px-6 sm:px-10 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h2 className="text-xl font-syne font-bold tracking-tight">
              {getPageTitle()}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-sm font-medium">Muhammad Summar</span>
              <span className="text-[10px] text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                Admin
              </span>
            </div>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
              MS
            </div>
          </div>
        </header>

        {/* Page Body */}
        <div className="flex-1 p-6 sm:p-10">{children}</div>
      </main>
    </div>
  );
}

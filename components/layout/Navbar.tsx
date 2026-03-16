"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, Github, Linkedin, Twitter, Award, Lightbulb } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  sectionId?: string;
};

const navItems: NavItem[] = [
  { label: "Home", href: "/", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Certificates", href: "/#certificates", sectionId: "certificates" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Courses", href: "/#courses", sectionId: "courses" },
  { label: "Blog", href: "/#blog", sectionId: "blog" },
  { label: "Suggestions", href: "/suggestions" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
  { label: "Hire Me", href: "/#contact", sectionId: "contact" },
];

const HIRE_ME_SECTION_ID = "contact";

const scrollToSection = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-9 w-9"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [isScrolled, setIsScrolled] = React.useState(false);

  if (isAdmin) return null;
  const [currentSection, setCurrentSection] = React.useState<string | null>(
    null
  );
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      setIsScrolled(scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  React.useEffect(() => {
    const ids = navItems
      .map((item) => item.sectionId)
      .filter((id): id is string => Boolean(id));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCurrentSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0.1,
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const isOnHome = pathname === "/";

  const handleNavClick = (item: NavItem) => {
    if (item.sectionId) {
      scrollToSection(item.sectionId);
    }
  };

  const handleMobileNavClick = (item: NavItem) => {
    handleNavClick(item);
    setOpen(false);
  };

  const handleHireMeClick = () => {
    scrollToSection(HIRE_ME_SECTION_ID);
  };

  const linkBaseClasses =
    "text-sm font-medium transition-colors hover:text-primary";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 bg-background/80 backdrop-blur-md ${
        isScrolled ? "border-b border-border" : "border-b border-transparent"
      }`}
    >
      <nav className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex flex-col leading-tight">
            <span className="text-base font-semibold tracking-tight">
              {siteConfig.shortName}
            </span>
            <span className="text-xs text-muted-foreground">
              {siteConfig.role}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => {
              if (item.label === "Hire Me") return null;

              if (item.label === "Suggestions") {
                return (
                  <Link
                    key={item.label}
                    href="/suggestions"
                    className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Suggestions
                  </Link>
                );
              }

              const isActiveByPath =
                item.label === "Home"
                  ? isOnHome
                  : pathname.startsWith(item.href.replace("/#", "/"));

              const isActiveBySection =
                item.sectionId && currentSection === item.sectionId;

              const isActive = isActiveByPath || isActiveBySection;

              if (isOnHome && item.sectionId) {
                return (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.sectionId!)}
                    className={`${linkBaseClasses} ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`${linkBaseClasses} ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="flex items-center gap-3 border-l pl-6 ml-2">
              <a href={siteConfig.social.github} 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="text-muted-foreground hover:text-primary transition-colors">
                <Github size={18} />
              </a>
              <a href={siteConfig.social.linkedin} 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={18} />
              </a>
              <a href={siteConfig.social.twitter} 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={18} />
              </a>
            </div>

            <button
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 ml-2"
            >
              Hire Me
            </button>
          </div>

          <ThemeToggle />

          <div className="flex md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                  aria-label="Open navigation menu"
                >
                  {open ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="flex flex-col gap-6">
                <SheetHeader>
                  <SheetTitle className="text-left">
                    {siteConfig.shortName}
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-1 flex-col gap-3">
                  {navItems.map((item) => {
                    if (item.label === "Hire Me") return null;

                    if (item.label === "Suggestions") {
                      return (
                        <Link
                          key={item.label}
                          href="/suggestions"
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors py-2"
                        >
                          Suggestions
                        </Link>
                      );
                    }
                    const isActive = currentSection === item.sectionId;

                    if (isOnHome && item.sectionId) {
                      return (
                        <button
                          key={item.label}
                          onClick={() => {
                            scrollToSection(item.sectionId!)
                            setOpen(false)
                          }}
                          className={`${linkBaseClasses} flex items-center gap-3 text-base ${
                            isActive ? "text-primary" : "text-muted-foreground"
                          }`}
                        >
                          {item.label === "Certificates" && <Award className="h-4 w-4" />}
                          {item.label}
                        </button>
                      );
                    }

                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`${linkBaseClasses} flex items-center gap-3 text-base ${
                          pathname === item.href
                            ? "text-primary"
                            : "text-muted-foreground"
                        }`}
                      >
                        {item.label === "Certificates" && <Award className="h-4 w-4" />}
                        {item.label}
                      </Link>
                    );
                  })}
                  <div className="flex items-center gap-4 py-4">
                    <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      <Github className="h-5 w-5" />
                    </a>
                    <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      <Twitter className="h-5 w-5" />
                    </a>
                  </div>
                  <button
                    onClick={() => {
                      scrollToSection('contact')
                      setOpen(false)
                    }}
                    className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 mt-2 w-full"
                  >
                    Hire Me
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}

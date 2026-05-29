export const appNavigation = [
  { title: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { title: "Internships", href: "/internships", icon: "briefcase" },
  { title: "Saved", href: "/saved", icon: "bookmark" },
  { title: "Tracker", href: "/tracker", icon: "kanban" },
  { title: "CV Builder", href: "/cv-builder", icon: "file" },
  { title: "Profile", href: "/profile", icon: "user" },
  { title: "Settings", href: "/settings", icon: "settings" },
] as const;

export const adminNavigation = [
  { title: "Overview", href: "/admin", icon: "dashboard" },
  { title: "Internships", href: "/admin/internships", icon: "briefcase" },
  { title: "Companies", href: "/admin/companies", icon: "building" },
  { title: "Content", href: "/admin/content", icon: "layout" },
] as const;

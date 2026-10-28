import {
  LayoutDashboard, GraduationCap, Library, BrainCircuit, ClipboardCheck,
  BookA, Award, FileSearch, FileText, Settings, type LucideIcon,
} from "lucide-react";

export type NavItem = { title: string; to: string; icon: LucideIcon; future?: boolean };

export const navGroups: { label: string; items: NavItem[] }[] = [
  { label: "Overview", items: [{ title: "Dashboard", to: "/", icon: LayoutDashboard }] },
  {
    label: "Learn",
    items: [
      { title: "Learning Academy", to: "/academy", icon: GraduationCap },
      { title: "Framework Library", to: "/frameworks", icon: Library },
      { title: "Certification Academy", to: "/certifications", icon: Award },
      { title: "Universal Dictionary", to: "/dictionary", icon: BookA },
    ],
  },
  {
    label: "Practice",
    items: [
      { title: "AI Audit & Compliance Lab", to: "/ai-lab", icon: BrainCircuit },
      { title: "Audit Simulator", to: "/simulator", icon: ClipboardCheck },
    ],
  },
  {
    label: "Workspace",
    items: [
      { title: "Evidence Intelligence", to: "/evidence", icon: FileSearch, future: true },
      { title: "Reports & Workpapers", to: "/reports", icon: FileText, future: true },
      { title: "Settings", to: "/settings", icon: Settings },
    ],
  },
];

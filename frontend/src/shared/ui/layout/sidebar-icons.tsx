import type { LucideIcon } from "lucide-react";
import { BarChart3, BookOpen, LogOut, MessageCircle, Pencil, Settings, User } from "lucide-react";

export type SidebarIconName = "pencil" | "book" | "chart" | "user" | "chat" | "setting" | "logout";

const sidebarIconByName: Record<SidebarIconName, LucideIcon> = {
  pencil: Pencil,
  book: BookOpen,
  chart: BarChart3,
  user: User,
  chat: MessageCircle,
  setting: Settings,
  logout: LogOut,
};

interface SidebarIconProps {
  name: SidebarIconName;
  className?: string;
}

export const SidebarIcon = ({ name, className }: SidebarIconProps) => {
  const Icon = sidebarIconByName[name];
  return <Icon className={className} />;
};

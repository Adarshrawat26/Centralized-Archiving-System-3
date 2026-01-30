import { Link, useLocation } from "react-router";
import { FileText, Home, Upload, Search, Inbox, Archive, Settings, Bell, Menu, X, Package, Globe, User, LogOut } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/components/ui/dropdown-menu";
import { cn } from "@/app/components/ui/utils";
import { useState } from "react";
import { useAuth } from "@/app/contexts/AuthContext";
import { Logo } from "@/app/components/Logo";

const navItems = [
  { path: "/", label: "Dashboard", icon: Home },
  { path: "/ingestion", label: "Ingestion", icon: Upload },
  { path: "/search", label: "Search", icon: Search },
  { path: "/workflow", label: "Workflow", icon: Inbox },
  { path: "/physical-archives", label: "Physical Archives", icon: Archive },
  { path: "/bulk-operations", label: "Bulk Operations", icon: Package },
  { path: "/secure-sharing", label: "Secure Sharing", icon: Bell },
  { path: "/admin", label: "Administration", icon: Settings },
  { path: "/rfp-analysis", label: "RFP Analysis", icon: FileText },
  { path: "/proposal-builder", label: "Proposal", icon: FileText },
  { path: "/ecm-prototype", label: "ECM", icon: FileText },
];

export function Sidebar() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <Link to="/" className="flex items-center gap-3" onClick={() => setIsMobileOpen(false)}>
          <Logo />
          <div>
            <div className="text-sm font-light tracking-wide">MBRL ECM</div>
            <div className="text-xs text-gray-500">Dubai Government</div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 text-sm transition-all duration-300 rounded-sm relative group",
                isActive
                  ? "bg-[#E85D31] text-white"
                  : "text-gray-600 hover:bg-[rgba(232,93,49,0.05)] hover:text-[#E85D31]"
              )}
            >
              <Icon className={cn(
                "h-4 w-4 shrink-0 transition-transform duration-300",
                isActive ? "" : "group-hover:scale-110"
              )} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        {/* Language & Notifications */}
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-black">
                <Globe className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="border-gray-200">
              <DropdownMenuLabel className="font-normal text-xs text-gray-500">Language</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>English</DropdownMenuItem>
              <DropdownMenuItem>العربية</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 relative text-gray-500 hover:text-[#E85D31]">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#E85D31]" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72 border-gray-200">
              <DropdownMenuLabel className="font-normal text-xs text-gray-500">Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="space-y-1 p-2">
                <div className="p-2 text-sm hover:bg-gray-50 cursor-pointer rounded">
                  <div className="font-normal">New requirement added</div>
                  <div className="text-xs text-gray-500 mt-0.5">2 hours ago</div>
                </div>
                <div className="p-2 text-sm hover:bg-gray-50 cursor-pointer rounded">
                  <div className="font-normal">Workflow completed</div>
                  <div className="text-xs text-gray-500 mt-0.5">5 hours ago</div>
                </div>
                <div className="p-2 text-sm hover:bg-gray-50 cursor-pointer rounded">
                  <div className="font-normal">Team member assigned</div>
                  <div className="text-xs text-gray-500 mt-0.5">1 day ago</div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-[#0f172a]">
                <Settings className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="border-gray-200">
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* User Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start p-2 h-auto hover:bg-gray-50">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-[#0f172a] text-white text-xs">
                  {user?.name?.slice(0, 2).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-left ml-3">
                <div className="text-sm font-normal">{user?.name}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">{user?.role}</div>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56 border-gray-200">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
                <p className="text-xs text-gray-400">{user?.organization}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Sign Out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Logo size="sm" />
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="h-8 w-8"
        >
          {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-[#E85D31]/20 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          "lg:hidden fixed top-14 left-0 bottom-0 w-64 bg-white border-r border-gray-200 z-40 transition-transform duration-300 flex flex-col",
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <SidebarContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed top-0 left-0 bottom-0 w-64 bg-white border-r border-gray-200 z-40 flex-col">
        <SidebarContent />
      </aside>
    </>
  );
}
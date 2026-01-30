import { Link, useLocation, useNavigate } from "react-router";
import { FileText, BarChart3, FileEdit, Database, Home, Bell, Settings, LogOut, User, Globe } from "lucide-react";
import { cn } from "@/app/components/ui/utils";
import { Button } from "@/app/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";
import { useAuth } from "@/app/contexts/AuthContext";
import { Logo } from "@/app/components/ui/logo";

const navItems = [
  { path: "/", label: "Dashboard", icon: Home },
  { path: "/rfp-analysis", label: "RFP Analysis", icon: BarChart3 },
  { path: "/proposal-builder", label: "Proposal", icon: FileEdit },
  { path: "/ecm-prototype", label: "ECM", icon: Database },
];

export function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="flex h-14 items-center px-4 container mx-auto">
        {/* Logo & Brand */}
        <Link to="/" className="flex items-center gap-2 mr-8">
          <Logo size="sm" />
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center space-x-1 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "inline-flex items-center justify-center whitespace-nowrap px-3 py-1.5 text-sm transition-colors",
                  isActive
                    ? "text-[#E85D31] border-b-2 border-[#E85D31] font-normal"
                    : "text-gray-500 hover:text-[#E85D31]"
                )}
              >
                <Icon className="h-4 w-4 md:mr-2" />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-1">
          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-black">
                <Globe className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="border-gray-200">
              <DropdownMenuLabel className="font-normal text-xs text-gray-500">Language</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>English</DropdownMenuItem>
              <DropdownMenuItem>العربية</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 relative text-gray-500 hover:text-[#E85D31]">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#E85D31]" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72 border-gray-200">
              <DropdownMenuLabel className="font-normal text-xs text-gray-500">Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="space-y-1 p-2">
                <div className="p-2 text-sm hover:bg-gray-50 cursor-pointer">
                  <div className="font-normal">New requirement added</div>
                  <div className="text-xs text-gray-500 mt-0.5">2 hours ago</div>
                </div>
                <div className="p-2 text-sm hover:bg-gray-50 cursor-pointer">
                  <div className="font-normal">Workflow completed</div>
                  <div className="text-xs text-gray-500 mt-0.5">5 hours ago</div>
                </div>
                <div className="p-2 text-sm hover:bg-gray-50 cursor-pointer">
                  <div className="font-normal">Team member assigned</div>
                  <div className="text-xs text-gray-500 mt-0.5">1 day ago</div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2 px-2 h-8 hover:bg-gray-50">
                <Avatar className="h-6 w-6">
                  <AvatarFallback className="bg-[#E85D31] text-white text-xs">
                    {user?.name?.slice(0, 2).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm hidden md:inline text-gray-700">{user?.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 border-gray-200">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mt-1">{user?.role}</p>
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
      </div>
    </div>
  );
}
import { Sidebar } from "@/app/components/Sidebar";
import { CountUpNumber } from "@/app/components/CountUpNumber";
import { Link } from "react-router";
import { Upload, Search, Inbox, ArrowRight, FileText, Clock, CheckCircle2, AlertCircle, TrendingUp, Archive, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { useAuth } from "@/app/contexts/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  const primaryModules = [
    {
      title: "Document Ingestion",
      description: "Upload documents, batch import, and manage digital records",
      icon: Upload,
      path: "/ingestion",
      stats: { label: "Files Today", value: "23" },
    },
    {
      title: "Search & Discovery",
      description: "Search across all documents with advanced filters and metadata",
      icon: Search,
      path: "/search",
      stats: { label: "Total Records", value: "1,247" },
    },
    {
      title: "Workflow Inbox",
      description: "Review, approve, and manage assigned workflow tasks",
      icon: Inbox,
      path: "/workflow",
      stats: { label: "Pending Tasks", value: "8" },
    },
  ];

  const recentActivity = [
    {
      title: "Budget Proposal 2024 approved",
      user: "Sarah Al Zarooni",
      time: "2 hours ago",
      status: "approved" as const,
    },
    {
      title: "IT Infrastructure Plan pending review",
      user: "Mohammed Al Ketbi",
      time: "4 hours ago",
      status: "pending" as const,
    },
    {
      title: "23 documents ingested from SharePoint",
      user: "System",
      time: "5 hours ago",
      status: "draft" as const,
    },
    {
      title: "Employee Handbook - Classification required",
      user: "Fatima Al Shamsi",
      time: "1 day ago",
      status: "pending" as const,
    },
  ];

  const getStatusBadge = (status: "approved" | "pending" | "draft") => {
    return <Badge variant={status}>{status}</Badge>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64 flex flex-col">
        <main className="container mx-auto px-6 py-8 lg:py-12 mt-14 lg:mt-0 flex-1 max-w-7xl">
          {/* Header */}
          <div className="mb-10 animate-[fade-in-up_0.6s_ease-out]">
            <div className="mb-3">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#E85D31] font-medium">
                Welcome back, {user?.name}
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">
              Digital Archiving & Document Management
            </h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">
              Centralized enterprise content management for Dubai Government entities
            </p>
          </div>

          {/* System Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-10">
            <Card className="border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 animate-[fade-in-up_0.6s_ease-out_0.1s] opacity-0 [animation-fill-mode:forwards]">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
                      <CountUpNumber end={1247} />
                    </div>
                    <div className="text-sm text-gray-500 font-normal">Total Documents</div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-[#E85D31]/10 flex items-center justify-center">
                    <FileText className="h-6 w-6 text-[#E85D31]" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 animate-[fade-in-up_0.6s_ease-out_0.2s] opacity-0 [animation-fill-mode:forwards]">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
                      <CountUpNumber end={8} />
                    </div>
                    <div className="text-sm text-gray-500 font-normal">Pending Tasks</div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-amber-50 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-amber-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 animate-[fade-in-up_0.6s_ease-out_0.3s] opacity-0 [animation-fill-mode:forwards]">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
                      <CountUpNumber end={856} />
                    </div>
                    <div className="text-sm text-gray-500 font-normal">Approved</div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 animate-[fade-in-up_0.6s_ease-out_0.4s] opacity-0 [animation-fill-mode:forwards]">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
                      <CountUpNumber end={3} />
                    </div>
                    <div className="text-sm text-gray-500 font-normal">Overdue</div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Primary Modules */}
          <div className="mb-10">
            <h2 className="text-2xl font-light mb-6 text-gray-900 animate-[fade-in-up_0.6s_ease-out_0.5s] opacity-0 [animation-fill-mode:forwards]">
              Core Functions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {primaryModules.map((module, index) => {
                const Icon = module.icon;
                return (
                  <Link key={module.path} to={module.path}>
                    <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-200 bg-gradient-to-br from-white to-gray-50/30 group overflow-hidden relative">
                      {/* Subtle gradient overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#E85D31]/0 to-[#E85D31]/0 group-hover:from-[#E85D31]/[0.02] group-hover:to-[#E85D31]/[0.05] transition-all duration-500" />
                      
                      <CardHeader className="space-y-4 relative z-10">
                        {/* Enhanced icon with gradient background */}
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 border border-gray-200 flex items-center justify-center group-hover:border-[#E85D31] group-hover:from-[#E85D31]/5 group-hover:to-[#E85D31]/10 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
                          <Icon className="h-5 w-5 text-gray-600 group-hover:text-[#E85D31] transition-colors duration-300" />
                        </div>
                        
                        <div>
                          <CardTitle className="text-xl font-medium text-gray-900 group-hover:text-[#E85D31] transition-colors mb-3">
                            {module.title}
                          </CardTitle>
                          <CardDescription className="text-sm text-gray-600 leading-relaxed">
                            {module.description}
                          </CardDescription>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-5 relative z-10">
                        {/* Stats with enhanced styling */}
                        <div className="flex items-center justify-between py-4 px-4 bg-gradient-to-r from-gray-50 to-gray-100/50 rounded-lg border border-gray-100 group-hover:border-[#E85D31]/20 group-hover:bg-gradient-to-r group-hover:from-[#E85D31]/5 group-hover:to-[#E85D31]/10 transition-all duration-300">
                          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{module.stats.label}</span>
                          <span className="text-2xl font-light text-gray-900 group-hover:text-[#E85D31] transition-colors">{module.stats.value}</span>
                        </div>
                        
                        {/* Enhanced action link */}
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700 group-hover:text-[#E85D31] group-hover:gap-3 transition-all pt-1">
                          <span>Open</span>
                          <ArrowRight className="h-4 w-4 transition-all duration-300 group-hover:translate-x-1" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Recent Activity & Quick Links */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <div className="lg:col-span-2">
              <Card className="border-gray-200 shadow-sm bg-white">
                <CardHeader className="border-b border-gray-100 pb-4">
                  <CardTitle className="text-xl font-medium text-gray-900">Recent Activity</CardTitle>
                  <CardDescription className="text-sm">Latest system updates and document actions</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    {recentActivity.map((activity, index) => (
                      <div 
                        key={index} 
                        className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <span className="text-sm font-medium text-gray-900 group-hover:text-[#E85D31] transition-colors">
                              {activity.title}
                            </span>
                            {getStatusBadge(activity.status)}
                          </div>
                          <div className="text-xs text-gray-500 flex items-center gap-2">
                            <span className="font-medium">{activity.user}</span>
                            <span>•</span>
                            <span>{activity.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-1">
              <Card className="border-gray-200 shadow-sm bg-white">
                <CardHeader className="border-b border-gray-100 pb-4">
                  <CardTitle className="text-xl font-medium text-gray-900">Quick Links</CardTitle>
                  <CardDescription className="text-sm">Common tasks and resources</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <Link 
                      to="/ingestion"
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-[#E85D31]/5 hover:border-[#E85D31] border border-transparent transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center group-hover:bg-[#E85D31]/10 transition-colors">
                          <Upload className="h-4 w-4 text-gray-600 group-hover:text-[#E85D31] transition-colors" />
                        </div>
                        <span className="text-sm font-medium text-gray-900">Upload Documents</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-[#E85D31] transition-colors" />
                    </Link>
                    
                    <Link 
                      to="/search"
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-[#E85D31]/5 hover:border-[#E85D31] border border-transparent transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center group-hover:bg-[#E85D31]/10 transition-colors">
                          <Search className="h-4 w-4 text-gray-600 group-hover:text-[#E85D31] transition-colors" />
                        </div>
                        <span className="text-sm font-medium text-gray-900">Search Records</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-[#E85D31] transition-colors" />
                    </Link>
                    
                    <Link 
                      to="/workflow"
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-[#E85D31]/5 hover:border-[#E85D31] border border-transparent transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center group-hover:bg-[#E85D31]/10 transition-colors">
                          <Inbox className="h-4 w-4 text-gray-600 group-hover:text-[#E85D31] transition-colors" />
                        </div>
                        <span className="text-sm font-medium text-gray-900">Pending Approvals</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-[#E85D31] transition-colors" />
                    </Link>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-[#E85D31]/5 hover:border-[#E85D31] border border-transparent transition-all group cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center group-hover:bg-[#E85D31]/10 transition-colors">
                          <TrendingUp className="h-4 w-4 text-gray-600 group-hover:text-[#E85D31] transition-colors" />
                        </div>
                        <span className="text-sm font-medium text-gray-900">System Reports</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-[#E85D31] transition-colors" />
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-[#E85D31]/5 hover:border-[#E85D31] border border-transparent transition-all group cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center group-hover:bg-[#E85D31]/10 transition-colors">
                          <Archive className="h-4 w-4 text-gray-600 group-hover:text-[#E85D31] transition-colors" />
                        </div>
                        <span className="text-sm font-medium text-gray-900">Retention Policies</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-[#E85D31] transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
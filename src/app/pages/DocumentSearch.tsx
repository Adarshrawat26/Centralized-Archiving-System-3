import { Sidebar } from "@/app/components/Sidebar";
import { LoadingSpinner } from "@/app/components/LoadingSpinner";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Badge } from "@/app/components/ui/badge";
import { Label } from "@/app/components/ui/label";
import { 
  Search,
  Filter,
  FileText,
  Calendar,
  User,
  Tag,
  Eye,
  Download,
  Share2,
  MoreHorizontal,
  ChevronDown,
  X,
  Save,
  History,
  Clock,
  FolderOpen,
  Star,
  StarOff,
  Edit,
  Trash2,
  FileImage,
  FileVideo,
  FileAudio,
  File,
  BookmarkPlus,
  SlidersHorizontal
} from "lucide-react";
import { Document } from "@/app/types/document";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/app/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { Separator } from "@/app/components/ui/separator";
import { Checkbox } from "@/app/components/ui/checkbox";

interface SavedSearch {
  id: string;
  name: string;
  query: string;
  filters: any;
  createdAt: string;
  resultCount: number;
}

export default function DocumentSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [showDocumentPreview, setShowDocumentPreview] = useState(false);
  const [showSaveSearch, setShowSaveSearch] = useState(false);
  const [searchName, setSearchName] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  
  // Filter states
  const [filterStatus, setFilterStatus] = useState<string[]>([]);
  const [filterDepartment, setFilterDepartment] = useState<string[]>([]);
  const [filterFileType, setFilterFileType] = useState<string[]>([]);
  const [filterAccessLevel, setFilterAccessLevel] = useState<string[]>([]);
  const [filterClassification, setFilterClassification] = useState<string[]>([]);
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");
  const [filterAuthor, setFilterAuthor] = useState("");
  const [filterTags, setFilterTags] = useState("");

  const mockDocuments: Document[] = [
    {
      id: "1",
      title: "Budget Proposal 2024 - Finance Department",
      fileName: "budget-2024.pdf",
      fileType: "PDF",
      fileSize: 2500000,
      status: "approved",
      metadata: {
        title: "Budget Proposal 2024",
        description: "Annual budget proposal for fiscal year 2024",
        documentType: "PDF",
        classification: "Financial",
        keywords: ["budget", "finance", "2024"],
        author: "Ahmed Al Mansoori",
        department: "Finance",
        accessLevel: "internal",
        retentionPeriod: "7 years",
        language: "English",
        createdDate: "2024-01-15",
      },
      version: 3,
      uploadedBy: "Ahmed Al Mansoori",
      uploadedAt: "2024-01-15T10:30:00Z",
      lastModified: "2024-01-20T14:22:00Z",
      modifiedBy: "Sarah Al Zarooni",
      accessLevel: "internal",
      tags: ["budget", "finance", "2024"],
    },
    {
      id: "2",
      title: "HR Policy Manual - Updated Version",
      fileName: "hr-policy-manual-v2.pdf",
      fileType: "PDF",
      fileSize: 1800000,
      status: "approved",
      metadata: {
        title: "HR Policy Manual",
        description: "Updated human resources policy manual",
        documentType: "PDF",
        classification: "Administrative",
        keywords: ["hr", "policy", "manual"],
        author: "Fatima Al Shamsi",
        department: "Human Resources",
        accessLevel: "internal",
        retentionPeriod: "Permanent",
        language: "English/Arabic",
        createdDate: "2024-01-10",
      },
      version: 2,
      uploadedBy: "Fatima Al Shamsi",
      uploadedAt: "2024-01-10T09:15:00Z",
      lastModified: "2024-01-18T11:45:00Z",
      modifiedBy: "Fatima Al Shamsi",
      accessLevel: "internal",
      tags: ["hr", "policy", "manual"],
    },
    {
      id: "3",
      title: "IT Infrastructure Plan 2024-2026",
      fileName: "it-infrastructure-plan.docx",
      fileType: "Word",
      fileSize: 950000,
      status: "pending",
      metadata: {
        title: "IT Infrastructure Plan",
        description: "Three-year IT infrastructure development plan",
        documentType: "Word",
        classification: "Technical",
        keywords: ["it", "infrastructure", "planning"],
        author: "Mohammed Al Ketbi",
        department: "IT",
        accessLevel: "confidential",
        retentionPeriod: "10 years",
        language: "English",
        createdDate: "2024-01-22",
      },
      version: 1,
      uploadedBy: "Mohammed Al Ketbi",
      uploadedAt: "2024-01-22T13:00:00Z",
      lastModified: "2024-01-22T13:00:00Z",
      modifiedBy: "Mohammed Al Ketbi",
      accessLevel: "confidential",
      tags: ["it", "infrastructure", "planning"],
    },
    {
      id: "4",
      title: "Marketing Strategy Q1 2024",
      fileName: "marketing-strategy-q1.pptx",
      fileType: "PowerPoint",
      fileSize: 3200000,
      status: "draft",
      metadata: {
        title: "Marketing Strategy Q1 2024",
        description: "Quarterly marketing strategy and campaign plans",
        documentType: "PowerPoint",
        classification: "Marketing",
        keywords: ["marketing", "strategy", "q1"],
        author: "Sarah Al Zarooni",
        department: "Marketing",
        accessLevel: "internal",
        retentionPeriod: "3 years",
        language: "English",
        createdDate: "2024-01-25",
      },
      version: 4,
      uploadedBy: "Sarah Al Zarooni",
      uploadedAt: "2024-01-25T14:30:00Z",
      lastModified: "2024-01-28T16:20:00Z",
      modifiedBy: "Sarah Al Zarooni",
      accessLevel: "internal",
      tags: ["marketing", "strategy", "2024"],
    },
    {
      id: "5",
      title: "Legal Compliance Report 2023",
      fileName: "legal-compliance-2023.pdf",
      fileType: "PDF",
      fileSize: 2100000,
      status: "approved",
      metadata: {
        title: "Legal Compliance Report 2023",
        description: "Annual legal compliance and regulatory report",
        documentType: "PDF",
        classification: "Legal",
        keywords: ["legal", "compliance", "report"],
        author: "Khalid Al Hashimi",
        department: "Legal",
        accessLevel: "confidential",
        retentionPeriod: "15 years",
        language: "English/Arabic",
        createdDate: "2023-12-20",
      },
      version: 2,
      uploadedBy: "Khalid Al Hashimi",
      uploadedAt: "2023-12-20T10:00:00Z",
      lastModified: "2024-01-05T09:30:00Z",
      modifiedBy: "Khalid Al Hashimi",
      accessLevel: "confidential",
      tags: ["legal", "compliance", "2023"],
    },
    {
      id: "6",
      title: "Employee Training Materials - Onboarding",
      fileName: "employee-training-onboarding.pdf",
      fileType: "PDF",
      fileSize: 4500000,
      status: "approved",
      metadata: {
        title: "Employee Training Materials",
        description: "Comprehensive onboarding training materials for new employees",
        documentType: "PDF",
        classification: "Administrative",
        keywords: ["training", "onboarding", "hr"],
        author: "Fatima Al Shamsi",
        department: "Human Resources",
        accessLevel: "internal",
        retentionPeriod: "5 years",
        language: "English/Arabic",
        createdDate: "2024-01-05",
      },
      version: 1,
      uploadedBy: "Fatima Al Shamsi",
      uploadedAt: "2024-01-05T11:20:00Z",
      lastModified: "2024-01-05T11:20:00Z",
      modifiedBy: "Fatima Al Shamsi",
      accessLevel: "internal",
      tags: ["training", "hr", "onboarding"],
    },
  ];

  const mockSavedSearches: SavedSearch[] = [
    {
      id: "1",
      name: "Finance Documents - This Month",
      query: "finance budget",
      filters: { department: ["Finance"], dateFrom: "2024-01-01" },
      createdAt: "2024-01-20T10:00:00Z",
      resultCount: 24,
    },
    {
      id: "2",
      name: "Pending Approvals - All Departments",
      query: "",
      filters: { status: ["pending", "draft"] },
      createdAt: "2024-01-18T14:30:00Z",
      resultCount: 12,
    },
    {
      id: "3",
      name: "Confidential Legal Documents",
      query: "legal",
      filters: { department: ["Legal"], accessLevel: ["confidential"] },
      createdAt: "2024-01-15T09:00:00Z",
      resultCount: 8,
    },
  ];

  const mockRecentSearches = [
    "budget proposal 2024",
    "hr policy manual",
    "it infrastructure",
    "legal compliance",
  ];

  const formatFileSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusBadge = (status: Document["status"]) => {
    const variants: Record<Document["status"], any> = {
      approved: "approved",
      pending: "pending",
      rejected: "rejected",
      draft: "draft",
      archived: "archived",
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  const getAccessBadge = (level: string) => {
    const colors: Record<string, string> = {
      public: "default",
      internal: "outline",
      confidential: "pending",
      restricted: "rejected",
    };
    return <Badge variant={colors[level] as any}>{level}</Badge>;
  };

  const getFileIcon = (fileType: string) => {
    switch (fileType.toLowerCase()) {
      case "pdf":
        return <FileText className="h-6 w-6" />;
      case "word":
      case "docx":
        return <FileText className="h-6 w-6" />;
      case "excel":
      case "xlsx":
        return <File className="h-6 w-6" />;
      case "powerpoint":
      case "pptx":
        return <FileImage className="h-6 w-6" />;
      case "image":
      case "jpg":
      case "png":
        return <FileImage className="h-6 w-6" />;
      case "video":
        return <FileVideo className="h-6 w-6" />;
      case "audio":
        return <FileAudio className="h-6 w-6" />;
      default:
        return <File className="h-6 w-6" />;
    }
  };

  const handleViewDocument = (doc: Document) => {
    setSelectedDocument(doc);
    setShowDocumentPreview(true);
  };

  const handleSaveSearch = () => {
    console.log("Save search:", searchName);
    setShowSaveSearch(false);
    setSearchName("");
  };

  const activeFilterCount = 
    filterStatus.length + 
    filterDepartment.length + 
    filterFileType.length + 
    filterAccessLevel.length +
    filterClassification.length +
    (filterDateFrom ? 1 : 0) +
    (filterDateTo ? 1 : 0) +
    (filterAuthor ? 1 : 0) +
    (filterTags ? 1 : 0);

  const clearAllFilters = () => {
    setFilterStatus([]);
    setFilterDepartment([]);
    setFilterFileType([]);
    setFilterAccessLevel([]);
    setFilterClassification([]);
    setFilterDateFrom("");
    setFilterDateTo("");
    setFilterAuthor("");
    setFilterTags("");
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
                Document Discovery
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">Document Search</h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">
              Search across all documents with advanced filters, metadata, and AI-powered semantic search
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar - Saved Searches & Filters */}
            <div className="lg:col-span-1 space-y-6">
              {/* Saved Searches */}
              <Card className="border-gray-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-normal">Saved Searches</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs hover:text-[#E85D31]"
                      onClick={() => setShowSaveSearch(true)}
                    >
                      <BookmarkPlus className="h-3 w-3 mr-1" />
                      Save
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {mockSavedSearches.map((search) => (
                    <button
                      key={search.id}
                      className="w-full text-left p-2 rounded-sm hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{search.name}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{search.resultCount} results</p>
                        </div>
                        <Star className="h-4 w-4 text-[#E85D31] shrink-0" />
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Searches */}
              <Card className="border-gray-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-normal flex items-center gap-2">
                    <History className="h-4 w-4 text-gray-500" />
                    Recent Searches
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {mockRecentSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => setSearchQuery(search)}
                      className="w-full text-left p-2 rounded-sm hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all"
                    >
                      <p className="text-sm text-gray-700 truncate">{search}</p>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Faceted Filters */}
              <Card className="border-gray-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-normal flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4 text-gray-500" />
                    Quick Filters
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-xs font-medium mb-2 block">Status</Label>
                    <div className="space-y-1.5">
                      {["approved", "pending", "draft"].map((status) => (
                        <div key={status} className="flex items-center justify-between">
                          <label className="flex items-center cursor-pointer flex-1">
                            <input
                              type="checkbox"
                              checked={filterStatus.includes(status)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFilterStatus([...filterStatus, status]);
                                } else {
                                  setFilterStatus(filterStatus.filter(s => s !== status));
                                }
                              }}
                              className="mr-2"
                            />
                            <span className="text-sm capitalize">{status}</span>
                          </label>
                          <span className="text-xs text-gray-500">
                            {mockDocuments.filter(d => d.status === status).length}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <Label className="text-xs font-medium mb-2 block">Department</Label>
                    <div className="space-y-1.5">
                      {["Finance", "Human Resources", "IT", "Legal", "Marketing"].map((dept) => (
                        <div key={dept} className="flex items-center justify-between">
                          <label className="flex items-center cursor-pointer flex-1">
                            <input
                              type="checkbox"
                              checked={filterDepartment.includes(dept)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFilterDepartment([...filterDepartment, dept]);
                                } else {
                                  setFilterDepartment(filterDepartment.filter(d => d !== dept));
                                }
                              }}
                              className="mr-2"
                            />
                            <span className="text-sm">{dept}</span>
                          </label>
                          <span className="text-xs text-gray-500">
                            {mockDocuments.filter(d => d.metadata.department === dept).length}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <Label className="text-xs font-medium mb-2 block">File Type</Label>
                    <div className="space-y-1.5">
                      {["PDF", "Word", "PowerPoint", "Excel"].map((type) => (
                        <div key={type} className="flex items-center justify-between">
                          <label className="flex items-center cursor-pointer flex-1">
                            <input
                              type="checkbox"
                              checked={filterFileType.includes(type)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFilterFileType([...filterFileType, type]);
                                } else {
                                  setFilterFileType(filterFileType.filter(t => t !== type));
                                }
                              }}
                              className="mr-2"
                            />
                            <span className="text-sm">{type}</span>
                          </label>
                          <span className="text-xs text-gray-500">
                            {mockDocuments.filter(d => d.fileType === type).length}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {activeFilterCount > 0 && (
                    <>
                      <Separator />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearAllFilters}
                        className="w-full text-[#E85D31] hover:text-[#d14d21] hover:bg-[#E85D31]/10"
                      >
                        Clear All ({activeFilterCount})
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Search Bar */}
              <Card className="border-gray-200 bg-white shadow-sm">
                <CardContent className="pt-6 pb-6">
                  <div className="flex gap-3 mb-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Search by title, content, metadata, or keywords..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-12 h-12 border-gray-300 focus:border-[#E85D31] text-base"
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery("")}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                      className="border-gray-300 h-12 px-6 hover:border-[#E85D31] hover:text-[#E85D31]"
                    >
                      <Filter className="h-4 w-4 mr-2" />
                      Advanced
                      <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${showAdvancedFilters ? 'rotate-180' : ''}`} />
                    </Button>
                    <Button className="h-12 px-8 bg-[#E85D31] hover:bg-[#d14d21]">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                  </div>

                  {/* Advanced Filters */}
                  {showAdvancedFilters && (
                    <div className="pt-4 border-t border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-normal mb-2 block">Access Level</Label>
                          <div className="flex gap-2 flex-wrap">
                            {["public", "internal", "confidential"].map((level) => (
                              <label key={level} className="flex items-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={filterAccessLevel.includes(level)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setFilterAccessLevel([...filterAccessLevel, level]);
                                    } else {
                                      setFilterAccessLevel(filterAccessLevel.filter(l => l !== level));
                                    }
                                  }}
                                  className="mr-2"
                                />
                                <span className="text-sm capitalize">{level}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm font-normal mb-2 block">Classification</Label>
                          <div className="flex gap-2 flex-wrap">
                            {["Financial", "Technical", "Legal", "Administrative"].map((cls) => (
                              <label key={cls} className="flex items-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={filterClassification.includes(cls)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setFilterClassification([...filterClassification, cls]);
                                    } else {
                                      setFilterClassification(filterClassification.filter(c => c !== cls));
                                    }
                                  }}
                                  className="mr-2"
                                />
                                <span className="text-sm">{cls}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        <div>
                          <Label className="text-sm font-normal mb-2 block">Date From</Label>
                          <Input
                            type="date"
                            value={filterDateFrom}
                            onChange={(e) => setFilterDateFrom(e.target.value)}
                            className="border-gray-300 focus:border-[#E85D31]"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-normal mb-2 block">Date To</Label>
                          <Input
                            type="date"
                            value={filterDateTo}
                            onChange={(e) => setFilterDateTo(e.target.value)}
                            className="border-gray-300 focus:border-[#E85D31]"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-normal mb-2 block">Author</Label>
                          <Input
                            type="text"
                            placeholder="Search by author name..."
                            value={filterAuthor}
                            onChange={(e) => setFilterAuthor(e.target.value)}
                            className="border-gray-300 focus:border-[#E85D31]"
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-normal mb-2 block">Tags</Label>
                          <Input
                            type="text"
                            placeholder="Enter tags separated by commas..."
                            value={filterTags}
                            onChange={(e) => setFilterTags(e.target.value)}
                            className="border-gray-300 focus:border-[#E85D31]"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Results Header */}
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Found <span className="font-medium text-gray-900">{mockDocuments.length}</span> documents
                  {activeFilterCount > 0 && (
                    <span className="ml-2">
                      with <span className="font-medium text-[#E85D31]">{activeFilterCount}</span> active filters
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setViewMode(viewMode === "list" ? "grid" : "list")}
                    className="border-gray-300"
                  >
                    {viewMode === "list" ? "Grid View" : "List View"}
                  </Button>
                </div>
              </div>

              {/* Results */}
              <div className="space-y-3">
                {mockDocuments.map((doc, index) => (
                  <Card
                    key={doc.id}
                    className="group border-gray-200 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-[#E85D31]/50"
                    onClick={() => handleViewDocument(doc)}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gray-300 rounded-lg group-hover:border-[#E85D31] group-hover:bg-[#E85D31]/5 transition-all">
                          {getFileIcon(doc.fileType)}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-medium text-base text-gray-900 group-hover:text-[#E85D31] transition-colors">
                              {doc.title}
                            </h3>
                            <div className="flex items-center gap-2 shrink-0">
                              {getStatusBadge(doc.status)}
                              {getAccessBadge(doc.accessLevel)}
                            </div>
                          </div>

                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                            {doc.metadata.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-3">
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {doc.metadata.author}
                            </span>
                            <span className="flex items-center gap-1">
                              <FolderOpen className="h-3 w-3" />
                              {doc.metadata.department}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(doc.uploadedAt)}
                            </span>
                            <span>{formatFileSize(doc.fileSize)}</span>
                            <span>v{doc.version}</span>
                          </div>

                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {doc.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                <Tag className="h-2.5 w-2.5 mr-1" />
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-8 text-xs px-3 hover:bg-[#E85D31] hover:text-white hover:border-[#E85D31]"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewDocument(doc);
                              }}
                            >
                              <Eye className="h-3 w-3 mr-1.5" />
                              View
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-8 text-xs px-3 hover:bg-[#E85D31] hover:text-white hover:border-[#E85D31]"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Download className="h-3 w-3 mr-1.5" />
                              Download
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-8 text-xs px-3 hover:bg-[#E85D31] hover:text-white hover:border-[#E85D31]"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Share2 className="h-3 w-3 mr-1.5" />
                              Share
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-[#E85D31]/10 hover:text-[#E85D31]">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <History className="h-4 w-4 mr-2" />
                                  View History
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit Metadata
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-[#E85D31]">
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Move to Archive
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </main>

        <LoadingSpinner />
      </div>

      {/* Document Preview Modal */}
      <Dialog open={showDocumentPreview} onOpenChange={setShowDocumentPreview}>
        <DialogContent className="border-gray-200 max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="font-normal text-xl flex items-center gap-2">
              {selectedDocument && getFileIcon(selectedDocument.fileType)}
              {selectedDocument?.title}
            </DialogTitle>
            <DialogDescription className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline">{selectedDocument?.fileType}</Badge>
              <Badge variant="outline">v{selectedDocument?.version}</Badge>
              <Badge variant="outline">{selectedDocument?.metadata.classification}</Badge>
            </DialogDescription>
          </DialogHeader>

          {selectedDocument && (
            <Tabs defaultValue="preview" className="flex-1 flex flex-col overflow-hidden">
              <TabsList className="border-b border-gray-200 bg-transparent w-full justify-start rounded-none h-auto p-0">
                <TabsTrigger 
                  value="preview" 
                  className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
                >
                  Preview
                </TabsTrigger>
                <TabsTrigger 
                  value="details" 
                  className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
                >
                  Details
                </TabsTrigger>
                <TabsTrigger 
                  value="history" 
                  className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
                >
                  History
                </TabsTrigger>
              </TabsList>

              <TabsContent value="preview" className="flex-1 overflow-hidden">
                <ScrollArea className="h-[500px]">
                  <div className="p-8 bg-gray-100 min-h-full flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                      <p className="text-sm mb-2">Document preview</p>
                      <p className="text-xs">{selectedDocument.fileName}</p>
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="details" className="flex-1 overflow-hidden">
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-medium mb-3 text-gray-900">Document Information</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Title:</span>
                            <span className="font-medium text-right">{selectedDocument.title}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">File Name:</span>
                            <span className="text-right">{selectedDocument.fileName}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">File Type:</span>
                            <span>{selectedDocument.fileType}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">File Size:</span>
                            <span>{formatFileSize(selectedDocument.fileSize)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Version:</span>
                            <span>v{selectedDocument.version}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Status:</span>
                            <span>{getStatusBadge(selectedDocument.status)}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-medium mb-3 text-gray-900">Metadata</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Classification:</span>
                            <span className="font-medium">{selectedDocument.metadata.classification}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Department:</span>
                            <span>{selectedDocument.metadata.department}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Author:</span>
                            <span>{selectedDocument.metadata.author}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Access Level:</span>
                            <span>{getAccessBadge(selectedDocument.metadata.accessLevel)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Language:</span>
                            <span>{selectedDocument.metadata.language}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Retention:</span>
                            <span>{selectedDocument.metadata.retentionPeriod}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="text-sm font-medium mb-2 text-gray-900">Description</h4>
                      <p className="text-sm text-gray-700">{selectedDocument.metadata.description}</p>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="text-sm font-medium mb-2 text-gray-900">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedDocument.tags.map((tag) => (
                          <Badge key={tag} variant="outline">
                            <Tag className="h-3 w-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="text-sm font-medium mb-3 text-gray-900">Upload & Modification</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Uploaded By:</span>
                          <span>{selectedDocument.uploadedBy}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Upload Date:</span>
                          <span>{formatDateTime(selectedDocument.uploadedAt)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Last Modified By:</span>
                          <span>{selectedDocument.modifiedBy}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Last Modified:</span>
                          <span>{formatDateTime(selectedDocument.lastModified)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="history" className="flex-1 overflow-hidden">
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-[#E85D31]" />
                        <div className="w-px h-full bg-gray-200 mt-1" />
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">Document Modified</span>
                          <span className="text-xs text-gray-500">{formatDateTime(selectedDocument.lastModified)}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Document updated to version {selectedDocument.version}</p>
                        <p className="text-xs text-gray-500">{selectedDocument.modifiedBy}</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-[#E85D31]" />
                        <div className="w-px h-full bg-gray-200 mt-1" />
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">Document Uploaded</span>
                          <span className="text-xs text-gray-500">{formatDateTime(selectedDocument.uploadedAt)}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Initial document upload</p>
                        <p className="text-xs text-gray-500">{selectedDocument.uploadedBy}</p>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          )}

          <DialogFooter className="border-t border-gray-200 pt-4 mt-4">
            <Button variant="outline" onClick={() => setShowDocumentPreview(false)} className="border-gray-300">
              Close
            </Button>
            <Button variant="outline" className="border-gray-300">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Save Search Modal */}
      <Dialog open={showSaveSearch} onOpenChange={setShowSaveSearch}>
        <DialogContent className="border-gray-200">
          <DialogHeader>
            <DialogTitle className="font-normal">Save Search</DialogTitle>
            <DialogDescription>
              Save this search for quick access later
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <Label className="text-sm font-normal mb-2 block">Search Name</Label>
            <Input
              placeholder="Enter a name for this search..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="border-gray-300 focus:border-[#E85D31]"
            />
            <p className="text-xs text-gray-500 mt-2">
              Query: {searchQuery || "(empty)"}
            </p>
            <p className="text-xs text-gray-500">
              Active Filters: {activeFilterCount}
            </p>
          </div>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setShowSaveSearch(false)}
              className="border-gray-300"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSaveSearch}
              className="bg-[#E85D31] hover:bg-[#d14d21]"
              disabled={!searchName.trim()}
            >
              <Save className="h-4 w-4 mr-2" />
              Save Search
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { Sidebar } from "@/app/components/Sidebar";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Textarea } from "@/app/components/ui/textarea";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { 
  Inbox,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Calendar,
  User,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Eye,
  X,
  Filter,
  SortDesc,
  History,
  GitBranch,
  Info,
  ArrowUpDown,
  ChevronDown,
  Search,
  Send,
  Paperclip
} from "lucide-react";
import { WorkflowTask } from "@/app/types/document";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from "@/app/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { Separator } from "@/app/components/ui/separator";
import { ScrollArea } from "@/app/components/ui/scroll-area";

export default function WorkflowInbox() {
  const [selectedTask, setSelectedTask] = useState<WorkflowTask | null>(null);
  const [showApprovalDialog, setShowApprovalDialog] = useState(false);
  const [showTaskDetail, setShowTaskDetail] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [approvalAction, setApprovalAction] = useState<"approve" | "reject" | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [comment, setComment] = useState("");
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState<string[]>([]);
  const [filterTaskType, setFilterTaskType] = useState<string[]>([]);
  const [filterDepartment, setFilterDepartment] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"priority" | "dueDate" | "assignedDate">("priority");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const mockTasks: WorkflowTask[] = [
    {
      id: "1",
      documentId: "doc-1",
      document: {
        id: "doc-1",
        title: "Budget Proposal 2024 - Finance Department",
        fileName: "budget-2024.pdf",
        fileType: "PDF",
        fileSize: 2500000,
        status: "pending",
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
      taskType: "approve",
      assignedTo: "current-user",
      assignedBy: "Ahmed Al Mansoori",
      assignedAt: "2024-01-20T14:22:00Z",
      dueDate: "2024-01-27T23:59:59Z",
      priority: "high",
      status: "pending",
      notes: "Please review and approve the annual budget proposal. This requires management approval before submission.",
    },
    {
      id: "2",
      documentId: "doc-2",
      document: {
        id: "doc-2",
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
      taskType: "review",
      assignedTo: "current-user",
      assignedBy: "Mohammed Al Ketbi",
      assignedAt: "2024-01-22T13:00:00Z",
      dueDate: "2024-01-29T23:59:59Z",
      priority: "medium",
      status: "pending",
      notes: "Initial review of the 3-year IT infrastructure plan. Please check technical feasibility and budget alignment.",
    },
    {
      id: "3",
      documentId: "doc-3",
      document: {
        id: "doc-3",
        title: "Employee Handbook Updates - Q1 2024",
        fileName: "employee-handbook-q1-2024.pdf",
        fileType: "PDF",
        fileSize: 1200000,
        status: "pending",
        metadata: {
          title: "Employee Handbook Updates",
          description: "Quarterly updates to employee handbook",
          documentType: "PDF",
          classification: "Administrative",
          keywords: ["hr", "handbook", "policy"],
          author: "Fatima Al Shamsi",
          department: "Human Resources",
          accessLevel: "internal",
          retentionPeriod: "Permanent",
          language: "English/Arabic",
          createdDate: "2024-01-18",
        },
        version: 2,
        uploadedBy: "Fatima Al Shamsi",
        uploadedAt: "2024-01-18T11:45:00Z",
        lastModified: "2024-01-21T09:30:00Z",
        modifiedBy: "Fatima Al Shamsi",
        accessLevel: "internal",
        tags: ["hr", "handbook", "policy"],
      },
      taskType: "classify",
      assignedTo: "current-user",
      assignedBy: "Fatima Al Shamsi",
      assignedAt: "2024-01-21T09:30:00Z",
      dueDate: "2024-01-25T23:59:59Z",
      priority: "critical",
      status: "overdue",
      notes: "Urgent: Please classify and tag this document according to the new classification schema.",
    },
    {
      id: "4",
      documentId: "doc-4",
      document: {
        id: "doc-4",
        title: "Procurement Contract - Office Supplies",
        fileName: "procurement-contract-supplies.pdf",
        fileType: "PDF",
        fileSize: 850000,
        status: "pending",
        metadata: {
          title: "Procurement Contract",
          description: "Annual contract for office supplies",
          documentType: "PDF",
          classification: "Legal",
          keywords: ["procurement", "contract", "supplies"],
          author: "Khalid Al Hashimi",
          department: "Procurement",
          accessLevel: "internal",
          retentionPeriod: "15 years",
          language: "English",
          createdDate: "2024-01-23",
        },
        version: 1,
        uploadedBy: "Khalid Al Hashimi",
        uploadedAt: "2024-01-23T09:00:00Z",
        lastModified: "2024-01-23T09:00:00Z",
        modifiedBy: "Khalid Al Hashimi",
        accessLevel: "internal",
        tags: ["procurement", "contract"],
      },
      taskType: "approve",
      assignedTo: "current-user",
      assignedBy: "Khalid Al Hashimi",
      assignedAt: "2024-01-23T09:00:00Z",
      dueDate: "2024-02-02T23:59:59Z",
      priority: "low",
      status: "pending",
      notes: "Standard procurement contract. Please verify terms and conditions align with policies.",
    },
  ];

  // Mock action history for task detail
  const mockActionHistory = [
    {
      id: "1",
      action: "Task Assigned",
      user: "Ahmed Al Mansoori",
      timestamp: "2024-01-20T14:22:00Z",
      details: "Task assigned for approval",
    },
    {
      id: "2",
      action: "Document Modified",
      user: "Sarah Al Zarooni",
      timestamp: "2024-01-20T14:22:00Z",
      details: "Updated financial projections in Section 3",
    },
    {
      id: "3",
      action: "Comment Added",
      user: "Mohammed Al Ketbi",
      timestamp: "2024-01-19T16:45:00Z",
      details: "Requested clarification on Q3 budget allocation",
    },
    {
      id: "4",
      action: "Document Created",
      user: "Ahmed Al Mansoori",
      timestamp: "2024-01-15T10:30:00Z",
      details: "Initial document uploaded",
    },
  ];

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

  const getDaysRemaining = (dueDate: string) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const getPriorityBadge = (priority: WorkflowTask["priority"]) => {
    const variants: Record<WorkflowTask["priority"], any> = {
      critical: "rejected",
      high: "pending",
      medium: "outline",
      low: "default",
    };
    return <Badge variant={variants[priority]}>{priority}</Badge>;
  };

  const getStatusBadge = (status: WorkflowTask["status"]) => {
    const variants: Record<WorkflowTask["status"], any> = {
      pending: "pending",
      "in-progress": "outline",
      completed: "approved",
      overdue: "rejected",
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  const handleApprove = (task: WorkflowTask) => {
    setSelectedTask(task);
    setApprovalAction("approve");
    setShowApprovalDialog(true);
  };

  const handleReject = (task: WorkflowTask) => {
    setSelectedTask(task);
    setApprovalAction("reject");
    setShowApprovalDialog(true);
  };

  const handleViewDetails = (task: WorkflowTask) => {
    setSelectedTask(task);
    setShowTaskDetail(true);
  };

  const confirmAction = () => {
    console.log(`${approvalAction} task:`, selectedTask?.id);
    if (approvalAction === "reject") {
      console.log("Rejection reason:", rejectionReason);
    }
    setShowApprovalDialog(false);
    setRejectionReason("");
    setSelectedTask(null);
    setApprovalAction(null);
  };

  const addComment = () => {
    console.log("Add comment:", comment);
    setComment("");
  };

  // Filter and sort tasks
  const getFilteredTasks = () => {
    let filtered = mockTasks;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(task =>
        task.document.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.assignedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.document.metadata.department.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Priority filter
    if (filterPriority.length > 0) {
      filtered = filtered.filter(task => filterPriority.includes(task.priority));
    }

    // Task type filter
    if (filterTaskType.length > 0) {
      filtered = filtered.filter(task => filterTaskType.includes(task.taskType));
    }

    // Department filter
    if (filterDepartment.length > 0) {
      filtered = filtered.filter(task => 
        filterDepartment.includes(task.document.metadata.department)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === "priority") {
        const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
        const order = priorityOrder[a.priority] - priorityOrder[b.priority];
        return sortOrder === "desc" ? -order : order;
      } else if (sortBy === "dueDate") {
        const order = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        return sortOrder === "desc" ? -order : order;
      } else {
        const order = new Date(a.assignedAt).getTime() - new Date(b.assignedAt).getTime();
        return sortOrder === "desc" ? -order : order;
      }
    });

    return filtered;
  };

  const filteredTasks = getFilteredTasks();

  const stats = {
    pending: mockTasks.filter(t => t.status === "pending").length,
    overdue: mockTasks.filter(t => t.status === "overdue").length,
    completed: 15,
    total: mockTasks.length + 15,
  };

  const activeFilterCount = filterPriority.length + filterTaskType.length + filterDepartment.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64 flex flex-col">
        <main className="container mx-auto px-6 py-8 lg:py-12 mt-14 lg:mt-0 flex-1 max-w-7xl">
          {/* Header */}
          <div className="mb-10 animate-[fade-in-up_0.6s_ease-out]">
            <div className="mb-3">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#E85D31] font-medium">
                Task Management
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">Workflow Inbox</h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">
              Review, approve, and manage assigned workflow tasks with real-time tracking
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.pending}</div>
                    <div className="text-xs text-gray-500 mt-1">Pending</div>
                  </div>
                  <Clock className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.overdue}</div>
                    <div className="text-xs text-gray-500 mt-1">Overdue</div>
                  </div>
                  <AlertCircle className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.completed}</div>
                    <div className="text-xs text-gray-500 mt-1">Completed</div>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors duration-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.total}</div>
                    <div className="text-xs text-gray-500 mt-1">Total Tasks</div>
                  </div>
                  <Inbox className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="border-gray-200 mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search tasks by title, assignee, or department..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 border-gray-300 focus:border-[#E85D31]"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                    className={`border-gray-300 ${activeFilterCount > 0 ? 'border-[#E85D31] text-[#E85D31]' : ''}`}
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                    {activeFilterCount > 0 && (
                      <Badge variant="default" className="ml-2 h-5 min-w-5 bg-[#E85D31]">
                        {activeFilterCount}
                      </Badge>
                    )}
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="border-gray-300">
                        <SortDesc className="h-4 w-4 mr-2" />
                        Sort: {sortBy === "priority" ? "Priority" : sortBy === "dueDate" ? "Due Date" : "Assigned Date"}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem onClick={() => setSortBy("priority")}>
                        Sort by Priority
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy("dueDate")}>
                        Sort by Due Date
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy("assignedDate")}>
                        Sort by Assigned Date
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>
                        <ArrowUpDown className="h-4 w-4 mr-2" />
                        {sortOrder === "asc" ? "Descending" : "Ascending"}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* Filter Panel */}
              {showFilters && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <Label className="text-sm font-normal mb-2 block">Priority</Label>
                      <div className="space-y-2">
                        {["critical", "high", "medium", "low"].map((priority) => (
                          <div key={priority} className="flex items-center">
                            <input
                              type="checkbox"
                              id={`priority-${priority}`}
                              checked={filterPriority.includes(priority)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFilterPriority([...filterPriority, priority]);
                                } else {
                                  setFilterPriority(filterPriority.filter(p => p !== priority));
                                }
                              }}
                              className="mr-2"
                            />
                            <label htmlFor={`priority-${priority}`} className="text-sm capitalize cursor-pointer">
                              {priority}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-normal mb-2 block">Task Type</Label>
                      <div className="space-y-2">
                        {["approve", "review", "classify"].map((type) => (
                          <div key={type} className="flex items-center">
                            <input
                              type="checkbox"
                              id={`type-${type}`}
                              checked={filterTaskType.includes(type)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setFilterTaskType([...filterTaskType, type]);
                                } else {
                                  setFilterTaskType(filterTaskType.filter(t => t !== type));
                                }
                              }}
                              className="mr-2"
                            />
                            <label htmlFor={`type-${type}`} className="text-sm capitalize cursor-pointer">
                              {type}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-normal mb-2 block">Department</Label>
                      <div className="space-y-2">
                        {["Finance", "IT", "Human Resources", "Procurement"].map((dept) => (
                          <div key={dept} className="flex items-center">
                            <input
                              type="checkbox"
                              id={`dept-${dept}`}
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
                            <label htmlFor={`dept-${dept}`} className="text-sm cursor-pointer">
                              {dept}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  {activeFilterCount > 0 && (
                    <div className="mt-4 flex justify-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setFilterPriority([]);
                          setFilterTaskType([]);
                          setFilterDepartment([]);
                        }}
                        className="text-[#E85D31] hover:text-[#d14d21] hover:bg-[#E85D31]/10"
                      >
                        Clear All Filters
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tasks */}
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList className="border-b border-gray-200 bg-transparent w-full justify-start rounded-none h-auto p-0">
              <TabsTrigger 
                value="all" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
              >
                All Tasks ({filteredTasks.length})
              </TabsTrigger>
              <TabsTrigger 
                value="pending" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
              >
                Pending ({filteredTasks.filter(t => t.status === "pending").length})
              </TabsTrigger>
              <TabsTrigger 
                value="overdue" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
              >
                Overdue ({filteredTasks.filter(t => t.status === "overdue").length})
              </TabsTrigger>
              <TabsTrigger 
                value="completed" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
              >
                Completed
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {filteredTasks.map((task) => {
                const daysRemaining = getDaysRemaining(task.dueDate);
                return (
                  <Card key={task.id} className="border-gray-200 hover:shadow-md transition-shadow duration-200">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gray-300 hover:border-[#E85D31] transition-colors">
                          <FileText className="h-6 w-6 text-gray-600" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <h3 className="font-normal text-base mb-1 hover:text-[#E85D31] cursor-pointer transition-colors" onClick={() => handleViewDetails(task)}>
                                {task.document.title}
                              </h3>
                              <div className="flex items-center gap-3 text-xs text-gray-500 flex-wrap">
                                <span className="flex items-center gap-1">
                                  <User className="h-3 w-3" />
                                  {task.assignedBy}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  Due {formatDate(task.dueDate)}
                                  {daysRemaining < 3 && task.status !== "overdue" && (
                                    <span className="text-[#E85D31] font-medium">({daysRemaining}d left)</span>
                                  )}
                                </span>
                                <span className="flex items-center gap-1">
                                  <GitBranch className="h-3 w-3" />
                                  {task.taskType}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {getPriorityBadge(task.priority)}
                              {getStatusBadge(task.status)}
                            </div>
                          </div>

                          {task.notes && (
                            <div className="flex items-start gap-2 mb-3 p-3 bg-gray-50 border border-gray-200 rounded-sm">
                              <MessageSquare className="h-4 w-4 text-gray-500 mt-0.5 shrink-0" />
                              <p className="text-sm text-gray-700">{task.notes}</p>
                            </div>
                          )}

                          <div className="flex items-center gap-2 flex-wrap">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-8 text-xs hover:border-[#E85D31] hover:text-[#E85D31]"
                              onClick={() => handleViewDetails(task)}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View Details
                            </Button>
                            <Button 
                              size="sm" 
                              className="h-8 text-xs bg-[#E85D31] hover:bg-[#d14d21]"
                              onClick={() => handleApprove(task)}
                            >
                              <ThumbsUp className="h-3 w-3 mr-1" />
                              Approve
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-8 text-xs border-gray-300 hover:bg-gray-100"
                              onClick={() => handleReject(task)}
                            >
                              <ThumbsDown className="h-3 w-3 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
              {filteredTasks.length === 0 && (
                <Card className="border-gray-200">
                  <CardContent className="pt-12 pb-12 text-center text-gray-500">
                    <Inbox className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-sm mb-1">No tasks found</p>
                    <p className="text-xs">Try adjusting your filters</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
              {filteredTasks.filter(t => t.status === "pending").map((task) => {
                const daysRemaining = getDaysRemaining(task.dueDate);
                return (
                  <Card key={task.id} className="border-gray-200 hover:shadow-md transition-shadow duration-200">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gray-300 hover:border-[#E85D31] transition-colors">
                          <FileText className="h-6 w-6 text-gray-600" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <h3 className="font-normal text-base mb-1 hover:text-[#E85D31] cursor-pointer transition-colors" onClick={() => handleViewDetails(task)}>
                                {task.document.title}
                              </h3>
                              <div className="flex items-center gap-3 text-xs text-gray-500 flex-wrap">
                                <span className="flex items-center gap-1">
                                  <User className="h-3 w-3" />
                                  {task.assignedBy}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  Due {formatDate(task.dueDate)}
                                  {daysRemaining < 3 && (
                                    <span className="text-[#E85D31] font-medium">({daysRemaining}d left)</span>
                                  )}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {getPriorityBadge(task.priority)}
                              {getStatusBadge(task.status)}
                            </div>
                          </div>

                          {task.notes && (
                            <div className="flex items-start gap-2 mb-3 p-3 bg-gray-50 border border-gray-200 rounded-sm">
                              <MessageSquare className="h-4 w-4 text-gray-500 mt-0.5 shrink-0" />
                              <p className="text-sm text-gray-700">{task.notes}</p>
                            </div>
                          )}

                          <div className="flex items-center gap-2 flex-wrap">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-8 text-xs hover:border-[#E85D31] hover:text-[#E85D31]"
                              onClick={() => handleViewDetails(task)}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View Details
                            </Button>
                            <Button 
                              size="sm" 
                              className="h-8 text-xs bg-[#E85D31] hover:bg-[#d14d21]"
                              onClick={() => handleApprove(task)}
                            >
                              <ThumbsUp className="h-3 w-3 mr-1" />
                              Approve
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-8 text-xs border-gray-300 hover:bg-gray-100"
                              onClick={() => handleReject(task)}
                            >
                              <ThumbsDown className="h-3 w-3 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </TabsContent>

            <TabsContent value="overdue" className="space-y-4">
              {filteredTasks.filter(t => t.status === "overdue").map((task) => (
                <Card key={task.id} className="border-[#E85D31] bg-red-50/30 hover:shadow-md transition-shadow duration-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#E85D31]">
                        <AlertCircle className="h-6 w-6 text-[#E85D31]" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <h3 className="font-normal text-base mb-1 hover:text-[#E85D31] cursor-pointer transition-colors" onClick={() => handleViewDetails(task)}>
                              {task.document.title}
                            </h3>
                            <div className="flex items-center gap-3 text-xs text-gray-500 flex-wrap">
                              <span className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {task.assignedBy}
                              </span>
                              <span className="flex items-center gap-1 text-[#E85D31] font-medium">
                                <Calendar className="h-3 w-3" />
                                Overdue since {formatDate(task.dueDate)}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {getPriorityBadge(task.priority)}
                            {getStatusBadge(task.status)}
                          </div>
                        </div>

                        {task.notes && (
                          <div className="flex items-start gap-2 mb-3 p-3 bg-white border border-gray-200 rounded-sm">
                            <MessageSquare className="h-4 w-4 text-gray-500 mt-0.5 shrink-0" />
                            <p className="text-sm text-gray-700">{task.notes}</p>
                          </div>
                        )}

                        <div className="flex items-center gap-2 flex-wrap">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-8 text-xs hover:border-[#E85D31] hover:text-[#E85D31]"
                            onClick={() => handleViewDetails(task)}
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            View Details
                          </Button>
                          <Button 
                            size="sm" 
                            className="h-8 text-xs bg-[#E85D31] hover:bg-[#d14d21]"
                            onClick={() => handleApprove(task)}
                          >
                            <ThumbsUp className="h-3 w-3 mr-1" />
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-8 text-xs border-gray-300 hover:bg-gray-100"
                            onClick={() => handleReject(task)}
                          >
                            <ThumbsDown className="h-3 w-3 mr-1" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="completed">
              <Card className="border-gray-200">
                <CardContent className="pt-12 pb-12 text-center text-gray-500">
                  <CheckCircle2 className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p className="text-sm mb-1">No completed tasks to display</p>
                  <p className="text-xs">Completed tasks will appear here</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Task Detail Modal */}
      <Dialog open={showTaskDetail} onOpenChange={setShowTaskDetail}>
        <DialogContent className="border-gray-200 max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="font-normal text-xl">{selectedTask?.document.title}</DialogTitle>
            <DialogDescription className="flex items-center gap-2 flex-wrap mt-2">
              <Badge variant="outline" className="text-xs">
                {selectedTask?.document.fileType}
              </Badge>
              <Badge variant="outline" className="text-xs">
                Version {selectedTask?.document.version}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {selectedTask?.document.metadata.department}
              </Badge>
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-6">
              {/* Task Info */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium mb-3 text-gray-900">Task Information</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Task Type:</span>
                      <span className="font-medium capitalize">{selectedTask?.taskType}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Priority:</span>
                      <span>{selectedTask && getPriorityBadge(selectedTask.priority)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Status:</span>
                      <span>{selectedTask && getStatusBadge(selectedTask.status)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Assigned By:</span>
                      <span className="font-medium">{selectedTask?.assignedBy}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Assigned Date:</span>
                      <span>{selectedTask && formatDate(selectedTask.assignedAt)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Due Date:</span>
                      <span className={selectedTask?.status === "overdue" ? "text-[#E85D31] font-medium" : ""}>
                        {selectedTask && formatDate(selectedTask.dueDate)}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-3 text-gray-900">Document Information</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">File Name:</span>
                      <span className="font-medium text-right">{selectedTask?.document.fileName}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">File Type:</span>
                      <span>{selectedTask?.document.fileType}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Classification:</span>
                      <span>{selectedTask?.document.metadata.classification}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Access Level:</span>
                      <span className="capitalize">{selectedTask?.document.metadata.accessLevel}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Author:</span>
                      <span>{selectedTask?.document.metadata.author}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Created:</span>
                      <span>{selectedTask && formatDate(selectedTask.document.metadata.createdDate)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Notes */}
              {selectedTask?.notes && (
                <>
                  <div>
                    <h4 className="text-sm font-medium mb-2 text-gray-900">Task Notes</h4>
                    <div className="p-4 bg-gray-50 border border-gray-200 rounded-sm text-sm text-gray-700">
                      {selectedTask.notes}
                    </div>
                  </div>
                  <Separator />
                </>
              )}

              {/* Action History */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <History className="h-4 w-4 text-gray-500" />
                  <h4 className="text-sm font-medium text-gray-900">Action History</h4>
                </div>
                <div className="space-y-4">
                  {mockActionHistory.map((action, index) => (
                    <div key={action.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-[#E85D31]" />
                        {index < mockActionHistory.length - 1 && (
                          <div className="w-px h-full bg-gray-200 mt-1" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">{action.action}</span>
                          <span className="text-xs text-gray-500 shrink-0">{formatDateTime(action.timestamp)}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{action.details}</p>
                        <p className="text-xs text-gray-500">{action.user}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Comments */}
              <div>
                <h4 className="text-sm font-medium mb-3 text-gray-900">Add Comment</h4>
                <div className="space-y-3">
                  <Textarea
                    placeholder="Add your comment or feedback..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    className="border-gray-300 focus:border-[#E85D31]"
                  />
                  <div className="flex justify-between items-center">
                    <Button variant="ghost" size="sm" className="text-gray-500">
                      <Paperclip className="h-4 w-4 mr-2" />
                      Attach File
                    </Button>
                    <Button 
                      size="sm" 
                      className="bg-[#E85D31] hover:bg-[#d14d21]"
                      onClick={addComment}
                      disabled={!comment.trim()}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Add Comment
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollArea>

          <DialogFooter className="border-t border-gray-200 pt-4 mt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowTaskDetail(false)}
              className="border-gray-300"
            >
              Close
            </Button>
            <Button 
              variant="outline"
              onClick={() => {
                setShowTaskDetail(false);
                if (selectedTask) handleReject(selectedTask);
              }}
              className="border-gray-300 hover:bg-gray-100"
            >
              <ThumbsDown className="h-4 w-4 mr-2" />
              Reject
            </Button>
            <Button 
              onClick={() => {
                setShowTaskDetail(false);
                if (selectedTask) handleApprove(selectedTask);
              }}
              className="bg-[#E85D31] hover:bg-[#d14d21]"
            >
              <ThumbsUp className="h-4 w-4 mr-2" />
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Approval/Rejection Dialog */}
      <Dialog open={showApprovalDialog} onOpenChange={setShowApprovalDialog}>
        <DialogContent className="border-gray-200">
          <DialogHeader>
            <DialogTitle className="font-normal">
              {approvalAction === "approve" ? "Approve Document" : "Reject Document"}
            </DialogTitle>
            <DialogDescription>
              {selectedTask?.document.title}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {approvalAction === "approve" ? (
              <div className="space-y-4">
                <p className="text-sm text-gray-600">
                  Are you sure you want to approve this document? This action will move the document to the approved status and notify the submitter.
                </p>
                <div className="p-4 bg-green-50 border border-green-200 rounded-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-green-900">Document will be approved</p>
                      <p className="text-xs text-green-700 mt-1">The submitter will receive an email notification</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  Please provide a reason for rejection:
                </p>
                <Textarea
                  placeholder="Enter rejection reason..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  rows={4}
                  className="border-gray-300 focus:border-[#E85D31]"
                />
                <p className="text-xs text-gray-500">
                  This reason will be sent to the document owner and recorded in the action history.
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowApprovalDialog(false);
                setRejectionReason("");
              }}
              className="border-gray-300"
            >
              Cancel
            </Button>
            <Button 
              onClick={confirmAction}
              className={approvalAction === "approve" ? "bg-[#E85D31] hover:bg-[#d14d21]" : "bg-gray-900 hover:bg-gray-800"}
              disabled={approvalAction === "reject" && !rejectionReason.trim()}
            >
              {approvalAction === "approve" ? "Approve" : "Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

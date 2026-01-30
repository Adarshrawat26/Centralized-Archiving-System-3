import { Sidebar } from "@/app/components/Sidebar";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { CheckCircle2, XCircle, Trash2, Archive, Download, Send, Play, Clock, Calendar, History, Eye, CheckSquare } from "lucide-react";
import { Document } from "@/app/types/document";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Progress } from "@/app/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Separator } from "@/app/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";

interface BulkOperation {
  id: string;
  name: string;
  action: string;
  status: "pending" | "in-progress" | "completed" | "failed" | "scheduled";
  itemCount: number;
  processedCount: number;
  failedCount: number;
  createdBy: string;
  createdAt: string;
  completedAt?: string;
  scheduledFor?: string;
}

export default function BulkOperations() {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [showHistoryDialog, setShowHistoryDialog] = useState(false);
  const [showProgressDialog, setShowProgressDialog] = useState(false);
  const [selectedOperation, setSelectedOperation] = useState<BulkOperation | null>(null);
  const [pendingAction, setPendingAction] = useState<string>("");

  const documents: Document[] = [
    {
      id: "1",
      title: "Budget Proposal 2024",
      fileName: "budget-2024.pdf",
      fileType: "PDF",
      fileSize: 2456789,
      status: "pending",
      metadata: {
        title: "Dubai Municipality Annual Report 2023",
        description: "Comprehensive annual report",
        documentType: "Report",
        classification: "Public",
        keywords: ["annual", "municipality"],
        author: "Mohammed Al-Rashid",
        department: "Administration",
        accessLevel: "public",
        retentionPeriod: "10 years",
        language: "English",
        createdDate: "2024-01-15",
      },
      version: 1,
      uploadedBy: "admin@mbrl.gov.ae",
      uploadedAt: "2024-01-15T10:30:00Z",
      lastModified: "2024-01-15T10:30:00Z",
      modifiedBy: "admin@mbrl.gov.ae",
      accessLevel: "public",
      tags: ["annual", "report"],
    },
    {
      id: "2",
      title: "Financial Budget Proposal 2024",
      fileName: "budget-proposal.pdf",
      fileType: "PDF",
      fileSize: 1234567,
      status: "approved",
      metadata: {
        title: "Financial Budget Proposal 2024",
        description: "Budget proposal",
        documentType: "Financial",
        classification: "Confidential",
        keywords: ["budget", "financial"],
        author: "Sarah Ahmed",
        department: "Finance",
        accessLevel: "confidential",
        retentionPeriod: "7 years",
        language: "English",
        createdDate: "2024-02-01",
      },
      version: 2,
      uploadedBy: "finance@mbrl.gov.ae",
      uploadedAt: "2024-02-01T14:20:00Z",
      lastModified: "2024-02-01T14:20:00Z",
      modifiedBy: "finance@mbrl.gov.ae",
      accessLevel: "confidential",
      tags: ["budget", "2024"],
    },
    {
      id: "3",
      title: "Legal Contract - Vendor Agreement",
      fileName: "vendor-contract.pdf",
      fileType: "PDF",
      fileSize: 987654,
      status: "approved",
      metadata: {
        title: "Legal Contract",
        description: "Vendor agreement",
        documentType: "Legal",
        classification: "Confidential",
        keywords: ["legal", "contract"],
        author: "Legal Department",
        department: "Legal",
        accessLevel: "confidential",
        retentionPeriod: "15 years",
        language: "English",
        createdDate: "2024-01-20",
      },
      version: 1,
      uploadedBy: "legal@mbrl.gov.ae",
      uploadedAt: "2024-01-20T09:15:00Z",
      lastModified: "2024-01-20T09:15:00Z",
      modifiedBy: "legal@mbrl.gov.ae",
      accessLevel: "confidential",
      tags: ["legal", "contract"],
    },
  ];

  const mockOperations: BulkOperation[] = [
    {
      id: "1",
      name: "Archive Q4 2023 Documents",
      action: "archive",
      status: "completed",
      itemCount: 45,
      processedCount: 45,
      failedCount: 0,
      createdBy: "admin@mbrl.gov.ae",
      createdAt: "2024-01-25T10:00:00Z",
      completedAt: "2024-01-25T10:15:00Z",
    },
    {
      id: "2",
      name: "Approve Finance Documents",
      action: "approve",
      status: "in-progress",
      itemCount: 23,
      processedCount: 15,
      failedCount: 1,
      createdBy: "finance@mbrl.gov.ae",
      createdAt: "2024-01-28T14:30:00Z",
    },
    {
      id: "3",
      name: "Export Legal Documents Batch",
      action: "export",
      status: "scheduled",
      itemCount: 12,
      processedCount: 0,
      failedCount: 0,
      createdBy: "legal@mbrl.gov.ae",
      createdAt: "2024-01-29T09:00:00Z",
      scheduledFor: "2024-02-01T00:00:00Z",
    },
  ];

  const handleSelectAll = () => {
    if (selectedItems.length === documents.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(documents.map(d => d.id));
    }
  };

  const handleSelectItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(i => i !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const handleBulkAction = (action: string) => {
    setPendingAction(action);
    setShowPreviewDialog(true);
  };

  const executeOperation = () => {
    setShowPreviewDialog(false);
    setShowProgressDialog(true);
    // Simulate operation
  };

  const scheduleOperation = () => {
    setShowPreviewDialog(false);
    setShowScheduleDialog(true);
  };

  const getStatusBadge = (status: BulkOperation["status"]) => {
    const variants: Record<BulkOperation["status"], any> = {
      pending: "outline",
      "in-progress": "pending",
      completed: "approved",
      failed: "rejected",
      scheduled: "default",
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const stats = {
    total: documents.length,
    selected: selectedItems.length,
    pending: documents.filter((d) => d.status === "pending").length,
    approved: documents.filter((d) => d.status === "approved").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex">
      <Sidebar />

      <div className="flex-1 lg:ml-64 flex flex-col">
        <main className="container mx-auto px-6 py-8 lg:py-12 mt-14 lg:mt-0 flex-1 max-w-7xl">
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#E85D31] font-medium mb-3">
              Batch Processing
            </span>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">Bulk Operations</h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">
              Apply actions to multiple documents with preview, scheduling, and progress tracking
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="text-2xl font-light mb-1">{stats.total}</div>
                <div className="text-xs text-gray-500">Total Documents</div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="text-2xl font-light mb-1 text-[#E85D31]">{stats.selected}</div>
                <div className="text-xs text-gray-500">Selected Items</div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="text-2xl font-light mb-1">{stats.pending}</div>
                <div className="text-xs text-gray-500">Pending</div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="text-2xl font-light mb-1">{stats.approved}</div>
                <div className="text-xs text-gray-500">Approved</div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="documents" className="space-y-6">
            <TabsList className="border-b border-gray-200 bg-transparent w-full justify-start rounded-none h-auto p-0">
              <TabsTrigger value="documents" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">
                Documents ({documents.length})
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">
                Operation History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="documents" className="space-y-4">
              {selectedItems.length > 0 && (
                <Card className="border-[#E85D31] bg-orange-50/30">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CheckSquare className="h-5 w-5 text-[#E85D31]" />
                        <span className="text-sm font-medium">{selectedItems.length} items selected</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-[#E85D31] hover:bg-[#d14d21]" onClick={() => handleBulkAction("approve")}>
                          <CheckCircle2 className="h-4 w-4 mr-2" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleBulkAction("reject")}>
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleBulkAction("archive")}>
                          <Archive className="h-4 w-4 mr-2" />
                          Archive
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleBulkAction("export")}>
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card className="border-gray-200">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200">
                    <input
                      type="checkbox"
                      checked={selectedItems.length === documents.length}
                      onChange={handleSelectAll}
                      className="w-4 h-4"
                    />
                    <span className="text-sm font-medium">Select All</span>
                  </div>

                  <div className="space-y-3">
                    {documents.map((doc) => (
                      <div key={doc.id} className="flex items-start gap-4 p-4 border border-gray-200 rounded-sm hover:border-[#E85D31]/50 transition-colors">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(doc.id)}
                          onChange={() => handleSelectItem(doc.id)}
                          className="w-4 h-4 mt-1"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-medium text-sm">{doc.title}</h3>
                              <p className="text-xs text-gray-500">{doc.fileName}</p>
                            </div>
                            <Badge variant={doc.status === "approved" ? "approved" : "pending"}>{doc.status}</Badge>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span>{doc.metadata.department}</span>
                            <span>•</span>
                            <span>{doc.metadata.author}</span>
                            <span>•</span>
                            <span>{formatDate(doc.uploadedAt)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              {mockOperations.map((op) => (
                <Card key={op.id} className="border-gray-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-medium text-base mb-1">{op.name}</h3>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>by {op.createdBy}</span>
                          <span>•</span>
                          <span>{formatDate(op.createdAt)}</span>
                        </div>
                      </div>
                      {getStatusBadge(op.status)}
                    </div>

                    {op.status === "in-progress" && (
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                          <span>Progress</span>
                          <span>{op.processedCount} / {op.itemCount}</span>
                        </div>
                        <Progress value={(op.processedCount / op.itemCount) * 100} />
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-4 p-3 bg-gray-50 rounded-sm">
                      <div>
                        <div className="text-xs text-gray-500">Total Items</div>
                        <div className="text-sm font-medium">{op.itemCount}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Processed</div>
                        <div className="text-sm font-medium text-green-600">{op.processedCount}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Failed</div>
                        <div className="text-sm font-medium text-red-600">{op.failedCount}</div>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button size="sm" variant="outline" onClick={() => {
                        setSelectedOperation(op);
                        setShowProgressDialog(true);
                      }}>
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Preview Dialog */}
      <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
        <DialogContent className="border-gray-200 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-normal">Confirm Bulk Operation</DialogTitle>
            <DialogDescription>
              Review the items and action before proceeding
            </DialogDescription>
          </DialogHeader>

          <div className="py-4 space-y-4">
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Action:</span>
                <Badge className="capitalize">{pendingAction}</Badge>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm font-medium">Selected Items:</span>
                <span className="text-sm">{selectedItems.length} documents</span>
              </div>
            </div>

            <ScrollArea className="h-48">
              <div className="space-y-2">
                {documents.filter(d => selectedItems.includes(d.id)).map(doc => (
                  <div key={doc.id} className="p-2 bg-white border border-gray-200 rounded-sm text-sm">
                    {doc.title}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPreviewDialog(false)}>Cancel</Button>
            <Button variant="outline" onClick={scheduleOperation}>
              <Clock className="h-4 w-4 mr-2" />
              Schedule
            </Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]" onClick={executeOperation}>
              <Play className="h-4 w-4 mr-2" />
              Execute Now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule Dialog */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent className="border-gray-200">
          <DialogHeader>
            <DialogTitle className="font-normal">Schedule Operation</DialogTitle>
            <DialogDescription>Choose when to execute this bulk operation</DialogDescription>
          </DialogHeader>

          <div className="py-4 space-y-4">
            <div>
              <Label className="text-sm font-normal mb-2 block">Schedule Date & Time</Label>
              <Input type="datetime-local" className="border-gray-300 focus:border-[#E85D31]" />
            </div>
            <div>
              <Label className="text-sm font-normal mb-2 block">Operation Name</Label>
              <Input placeholder="Enter operation name..." className="border-gray-300 focus:border-[#E85D31]" />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowScheduleDialog(false)}>Cancel</Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Operation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Progress Dialog */}
      <Dialog open={showProgressDialog} onOpenChange={setShowProgressDialog}>
        <DialogContent className="border-gray-200 max-w-3xl">
          <DialogHeader>
            <DialogTitle className="font-normal">Operation Progress</DialogTitle>
            <DialogDescription>
              {selectedOperation?.name || "Bulk operation in progress"}
            </DialogDescription>
          </DialogHeader>

          {selectedOperation && (
            <div className="space-y-6 py-4">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>Overall Progress</span>
                  <span className="font-medium">{selectedOperation.processedCount} / {selectedOperation.itemCount}</span>
                </div>
                <Progress value={(selectedOperation.processedCount / selectedOperation.itemCount) * 100} />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-sm">
                  <div className="text-xs text-gray-500 mb-1">Total Items</div>
                  <div className="text-2xl font-light">{selectedOperation.itemCount}</div>
                </div>
                <div className="p-4 bg-green-50 rounded-sm">
                  <div className="text-xs text-green-600 mb-1">Processed</div>
                  <div className="text-2xl font-light text-green-600">{selectedOperation.processedCount}</div>
                </div>
                <div className="p-4 bg-red-50 rounded-sm">
                  <div className="text-xs text-red-600 mb-1">Failed</div>
                  <div className="text-2xl font-light text-red-600">{selectedOperation.failedCount}</div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-3">Operation Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Status:</span>
                    <span>{getStatusBadge(selectedOperation.status)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Started:</span>
                    <span>{formatDate(selectedOperation.createdAt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Created By:</span>
                    <span>{selectedOperation.createdBy}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowProgressDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

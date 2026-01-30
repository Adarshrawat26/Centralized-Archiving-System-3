import { Sidebar } from "@/app/components/Sidebar";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Badge } from "@/app/components/ui/badge";
import { FolderOpen, FileText, Search, Eye, Download, MoreVertical, Tag, GitBranch, Settings, Plus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/app/components/ui/dialog";
import { Label } from "@/app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Textarea } from "@/app/components/ui/textarea";

export default function ECMPrototype() {
  const [showDocumentViewer, setShowDocumentViewer] = useState(false);
  const [showMetadataEditor, setShowMetadataEditor] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<any>(null);

  const documents = [
    { id: 1, name: "Contract_2024_MBRL_Archiving.pdf", type: "PDF", size: "2.5 MB", category: "Legal", status: "approved", tags: ["Contract", "2024"] },
    { id: 2, name: "Technical_Specifications_ECM.docx", type: "DOCX", size: "1.8 MB", category: "Technical", status: "approved", tags: ["Technical", "Specs"] },
    { id: 3, name: "Financial_Report_Q4_2024.xlsx", type: "XLSX", size: "950 KB", category: "Financial", status: "pending", tags: ["Finance", "Q4"] },
  ];

  const workflows = [
    { id: 1, name: "Document Review & Approval", steps: 4, active: 12, status: "active" },
    { id: 2, name: "Contract Signature Workflow", steps: 6, active: 3, status: "active" },
  ];

  const folders = [
    { id: 1, name: "Legal Documents", count: 45, icon: FolderOpen },
    { id: 2, name: "Financial Records", count: 32, icon: FolderOpen },
    { id: 3, name: "Technical Documentation", count: 28, icon: FolderOpen },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex">
      <Sidebar />
      <div className="flex-1 lg:ml-64 flex flex-col">
        <main className="container mx-auto px-6 py-8 lg:py-12 mt-14 lg:mt-0 flex-1 max-w-7xl">
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#E85D31] font-medium mb-3">ECM System Demo</span>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">ECM System Prototype</h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">Explore enterprise content management features including document management and workflow automation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { label: "Total Documents", value: 105, color: "text-[#E85D31]" },
              { label: "Active Workflows", value: 15, color: "text-[#E85D31]" },
              { label: "Storage Used", value: "245 GB", color: "text-[#E85D31]" },
            ].map((stat, i) => (
              <Card key={i} className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
                <CardContent className="pt-6">
                  <div className="text-2xl font-light mb-1 text-[#E85D31]">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="repository" className="space-y-6">
            <TabsList className="border-b border-gray-200 bg-transparent w-full justify-start rounded-none h-auto p-0">
              <TabsTrigger value="repository" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Document Repository</TabsTrigger>
              <TabsTrigger value="workflows" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Workflows</TabsTrigger>
              <TabsTrigger value="metadata" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Metadata Management</TabsTrigger>
            </TabsList>

            <TabsContent value="repository" className="space-y-6">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search documents..." className="pl-10 border-gray-300 focus:border-[#E85D31]" />
                </div>
                <Button className="bg-[#E85D31] hover:bg-[#d14d21]">
                  <Plus className="h-4 w-4 mr-2" />Upload
                </Button>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {folders.map(folder => (
                  <Card key={folder.id} className="border-gray-200 hover:shadow-lg transition-all cursor-pointer hover:border-[#E85D31]/50">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3 mb-2">
                        <folder.icon className="h-8 w-8 text-[#E85D31]" />
                        <div>
                          <h4 className="font-medium text-sm">{folder.name}</h4>
                          <p className="text-xs text-gray-500">{folder.count} items</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-base font-normal">Recent Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {documents.map(doc => (
                      <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-sm hover:border-[#E85D31]/50 transition-colors">
                        <div className="flex items-center gap-3 flex-1">
                          <FileText className="h-8 w-8 text-gray-400" />
                          <div>
                            <h4 className="font-medium text-sm mb-1">{doc.name}</h4>
                            <div className="flex gap-2 items-center">
                              <Badge variant="outline" className="text-xs">{doc.type}</Badge>
                              <Badge variant="outline" className="text-xs">{doc.category}</Badge>
                              <Badge variant={doc.status === "approved" ? "approved" : "pending"} className="text-xs">{doc.status}</Badge>
                              <span className="text-xs text-gray-500">{doc.size}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => { setSelectedDocument(doc); setShowDocumentViewer(true); }}>
                            <Eye className="h-3 w-3 mr-1" />View
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3 mr-1" />Download
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => { setSelectedDocument(doc); setShowMetadataEditor(true); }}>
                            <Settings className="h-3 w-3 mr-1" />Edit
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="workflows">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-base font-normal">Active Workflows</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {workflows.map(workflow => (
                      <div key={workflow.id} className="p-4 border border-gray-200 rounded-sm">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-medium text-sm mb-1">{workflow.name}</h4>
                            <div className="flex gap-3 text-xs text-gray-500">
                              <span>{workflow.steps} steps</span>
                              <span>•</span>
                              <span>{workflow.active} active instances</span>
                            </div>
                          </div>
                          <Badge variant="approved">{workflow.status}</Badge>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline" className="hover:border-[#E85D31] hover:text-[#E85D31]">
                            <GitBranch className="h-3 w-3 mr-1" />View Designer
                          </Button>
                          <Button size="sm" variant="outline" className="hover:border-[#E85D31] hover:text-[#E85D31]">
                            <Eye className="h-3 w-3 mr-1" />Monitor
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="metadata">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-base font-normal">Metadata Schema</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {["Document Type", "Classification", "Department", "Retention Period", "Access Level"].map((field, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border border-gray-200 rounded-sm">
                        <div>
                          <div className="text-sm font-medium">{field}</div>
                          <div className="text-xs text-gray-500">Required field</div>
                        </div>
                        <Button size="sm" variant="outline">
                          <Settings className="h-3 w-3 mr-1" />Configure
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      <Dialog open={showDocumentViewer} onOpenChange={setShowDocumentViewer}>
        <DialogContent className="border-gray-200 max-w-5xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="font-normal">{selectedDocument?.name}</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <div className="h-[60vh] bg-gray-100 flex items-center justify-center rounded-sm border border-gray-200">
              <div className="text-center text-gray-500">
                <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <p className="text-sm">Document Preview</p>
                <p className="text-xs mt-1">{selectedDocument?.type} • {selectedDocument?.size}</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDocumentViewer(false)}>Close</Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">
              <Download className="h-4 w-4 mr-2" />Download
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showMetadataEditor} onOpenChange={setShowMetadataEditor}>
        <DialogContent className="border-gray-200 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-normal">Edit Metadata</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label className="text-sm font-normal mb-2 block">Document Type</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent><SelectItem value="contract">Contract</SelectItem><SelectItem value="report">Report</SelectItem></SelectContent></Select>
            </div>
            <div>
              <Label className="text-sm font-normal mb-2 block">Classification</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select classification" /></SelectTrigger><SelectContent><SelectItem value="confidential">Confidential</SelectItem><SelectItem value="internal">Internal</SelectItem></SelectContent></Select>
            </div>
            <div>
              <Label className="text-sm font-normal mb-2 block">Tags</Label>
              <Input placeholder="Enter tags separated by commas..." className="border-gray-300 focus:border-[#E85D31]" />
            </div>
            <div>
              <Label className="text-sm font-normal mb-2 block">Description</Label>
              <Textarea rows={3} className="border-gray-300 focus:border-[#E85D31]" placeholder="Enter document description..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMetadataEditor(false)}>Cancel</Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">Save Metadata</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

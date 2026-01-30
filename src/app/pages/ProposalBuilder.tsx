import { Sidebar } from "@/app/components/Sidebar";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Progress } from "@/app/components/ui/progress";
import { Button } from "@/app/components/ui/button";
import { FileEdit, Users, CheckCircle2, Clock, AlertCircle, Download, Share2, Eye, Edit, GitCompare } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/app/components/ui/dialog";
import { Textarea } from "@/app/components/ui/textarea";
import { Label } from "@/app/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";

export default function ProposalBuilder() {
  const [showEditorDialog, setShowEditorDialog] = useState(false);
  const [selectedSection, setSelectedSection] = useState<any>(null);

  const proposalSections = [
    { id: 1, title: "Executive Summary", status: "completed", progress: 100, assignedTo: "Sarah Al Zarooni", wordCount: 850 },
    { id: 2, title: "Technical Approach", status: "in-progress", progress: 65, assignedTo: "Mohammed Al Ketbi", wordCount: 2100 },
    { id: 3, title: "Implementation Plan", status: "in-progress", progress: 45, assignedTo: "Ahmed Al Mansoori", wordCount: 1200 },
    { id: 4, title: "Team Qualifications", status: "pending", progress: 0, assignedTo: "Fatima Al Shamsi", wordCount: 0 },
  ];

  const totalProgress = Math.round(proposalSections.reduce((sum, section) => sum + section.progress, 0) / proposalSections.length);
  const completedSections = proposalSections.filter(s => s.status === "completed").length;
  const totalWordCount = proposalSections.reduce((sum, s) => sum + s.wordCount, 0);

  const getStatusBadge = (status: string) => {
    if (status === "completed") return <Badge variant="approved">Completed</Badge>;
    if (status === "in-progress") return <Badge variant="pending">In Progress</Badge>;
    return <Badge variant="draft">Pending</Badge>;
  };

  const getStatusIcon = (status: string) => {
    if (status === "completed") return <CheckCircle2 className="h-5 w-5 text-[#E85D31]" />;
    if (status === "in-progress") return <Clock className="h-5 w-5 text-[#E85D31]" />;
    return <AlertCircle className="h-5 w-5 text-gray-400" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex">
      <Sidebar />
      <div className="flex-1 lg:ml-64 flex flex-col">
        <main className="container mx-auto px-6 py-8 lg:py-12 mt-14 lg:mt-0 flex-1 max-w-7xl">
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#E85D31] font-medium mb-3">Proposal Development</span>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">Proposal Response Builder</h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">Collaborate on proposal sections with version control and export capabilities</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="text-2xl font-light mb-1">{totalProgress}%</div>
                <div className="text-xs text-gray-500">Overall Progress</div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="text-2xl font-light mb-1">{completedSections}/{proposalSections.length}</div>
                <div className="text-xs text-gray-500">Sections Complete</div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="text-2xl font-light mb-1">{totalWordCount.toLocaleString()}</div>
                <div className="text-xs text-gray-500">Total Words</div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="text-2xl font-light mb-1">4</div>
                <div className="text-xs text-gray-500">Contributors</div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="sections" className="space-y-6">
            <TabsList className="border-b border-gray-200 bg-transparent w-full justify-start rounded-none h-auto p-0">
              <TabsTrigger value="sections" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Proposal Sections</TabsTrigger>
              <TabsTrigger value="team" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Team</TabsTrigger>
              <TabsTrigger value="versions" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Versions</TabsTrigger>
            </TabsList>

            <TabsContent value="sections" className="space-y-4">
              {proposalSections.map((section) => (
                <Card key={section.id} className="border-gray-200 hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gray-300 rounded-lg hover:border-[#E85D31] transition-colors">
                        {getStatusIcon(section.status)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-medium text-base mb-1">{section.title}</h3>
                            <div className="flex items-center gap-3 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                {section.assignedTo}
                              </span>
                              <span>{section.wordCount} words</span>
                            </div>
                          </div>
                          {getStatusBadge(section.status)}
                        </div>
                        <div className="mb-3">
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Progress</span>
                            <span>{section.progress}%</span>
                          </div>
                          <Progress value={section.progress} />
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="hover:border-[#E85D31] hover:text-[#E85D31]" onClick={() => { setSelectedSection(section); setShowEditorDialog(true); }}>
                            <Edit className="h-3 w-3 mr-1" />Edit
                          </Button>
                          <Button size="sm" variant="outline" className="hover:border-[#E85D31] hover:text-[#E85D31]">
                            <Eye className="h-3 w-3 mr-1" />Preview
                          </Button>
                          <Button size="sm" variant="outline" className="hover:border-[#E85D31] hover:text-[#E85D31]">
                            <GitCompare className="h-3 w-3 mr-1" />Compare
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="team">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { name: "Sarah Al Zarooni", role: "Proposal Lead", sections: 2, status: "active" },
                  { name: "Mohammed Al Ketbi", role: "Technical Lead", sections: 1, status: "active" },
                  { name: "Ahmed Al Mansoori", role: "Project Manager", sections: 2, status: "active" },
                  { name: "Fatima Al Shamsi", role: "HR Lead", sections: 1, status: "pending" },
                ].map((member, i) => (
                  <Card key={i} className="border-gray-200">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-sm">{member.name}</h4>
                          <p className="text-xs text-gray-500">{member.role}</p>
                        </div>
                        <Badge variant={member.status === "active" ? "approved" : "outline"}>{member.status}</Badge>
                      </div>
                      <div className="text-xs text-gray-500">{member.sections} assigned sections</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="versions">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-base font-normal">Version History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { version: "v2.1", date: "2024-01-28", user: "Sarah Al Zarooni", changes: "Updated executive summary" },
                      { version: "v2.0", date: "2024-01-25", user: "Mohammed Al Ketbi", changes: "Technical approach revision" },
                    ].map((v, i) => (
                      <div key={i} className="flex justify-between items-center p-3 border border-gray-200 rounded-sm">
                        <div>
                          <div className="text-sm font-medium mb-1">{v.version}</div>
                          <div className="text-xs text-gray-500">{v.changes} by {v.user}</div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline"><Eye className="h-3 w-3 mr-1" />View</Button>
                          <Button size="sm" variant="outline"><Download className="h-3 w-3 mr-1" />Export</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="flex gap-3 mt-8">
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">
              <Download className="h-4 w-4 mr-2" />Export Proposal
            </Button>
            <Button variant="outline">
              <Share2 className="h-4 w-4 mr-2" />Share for Review
            </Button>
          </div>
        </main>
      </div>

      <Dialog open={showEditorDialog} onOpenChange={setShowEditorDialog}>
        <DialogContent className="border-gray-200 max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="font-normal">Edit Section: {selectedSection?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label className="text-sm font-normal mb-2 block">Section Content</Label>
              <Textarea rows={15} className="border-gray-300 focus:border-[#E85D31]" placeholder="Enter section content..." />
            </div>
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>Word count: {selectedSection?.wordCount || 0}</span>
              <span>Auto-saved 2 minutes ago</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditorDialog(false)}>Cancel</Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

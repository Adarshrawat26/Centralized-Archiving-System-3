import { Sidebar } from "@/app/components/Sidebar";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Badge } from "@/app/components/ui/badge";
import { Progress } from "@/app/components/ui/progress";
import { Button } from "@/app/components/ui/button";
import { FileText, Calendar, Target, CheckCircle2, Eye, AlertCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/app/components/ui/dialog";
import { ScrollArea } from "@/app/components/ui/scroll-area";

export default function RFPAnalysis() {
  const [showRequirementDetail, setShowRequirementDetail] = useState(false);
  const [selectedRequirement, setSelectedRequirement] = useState<any>(null);

  const rfpData = {
    title: "Centralized Archiving and Enterprise Content Management (ECM) System",
    organization: "Mohammed Bin Rashid Library (MBRL)",
    rfpNumber: "RFP-2025-001",
    deadline: "August 9, 2025",
    estimatedBudget: "AED 25-50M",
  };

  const requirementsByCategory = [
    { category: "Functional Requirements", count: 45, completed: 18 },
    { category: "Technical Requirements", count: 32, completed: 12 },
    { category: "Integration Requirements", count: 18, completed: 7 },
    { category: "Security & Compliance", count: 15, completed: 5 },
  ];

  const keyRequirements = [
    { id: 1, title: "AI-Driven Document Classification", priority: "Critical", status: "In Progress", page: "8-9" },
    { id: 2, title: "Integration with Existing Systems", priority: "Critical", status: "Pending", page: "26" },
    { id: 3, title: "Physical Archive Management", priority: "High", status: "In Progress", page: "8, 24" },
    { id: 4, title: "ISO Compliance", priority: "Critical", status: "Addressed", page: "10, 26" },
  ];

  const totalRequirements = requirementsByCategory.reduce((sum, cat) => sum + cat.count, 0);
  const completedRequirements = requirementsByCategory.reduce((sum, cat) => sum + cat.completed, 0);
  const completionPercentage = Math.round((completedRequirements / totalRequirements) * 100);

  const getPriorityBadge = (priority: string) => {
    if (priority === "Critical") return <Badge variant="rejected">{priority}</Badge>;
    if (priority === "High") return <Badge variant="pending">{priority}</Badge>;
    return <Badge variant="outline">{priority}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    if (status === "Addressed") return <Badge variant="approved">{status}</Badge>;
    if (status === "In Progress") return <Badge variant="pending">{status}</Badge>;
    return <Badge variant="outline">{status}</Badge>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex">
      <Sidebar />
      <div className="flex-1 lg:ml-64 flex flex-col">
        <main className="container mx-auto px-6 py-8 lg:py-12 mt-14 lg:mt-0 flex-1 max-w-7xl">
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#E85D31] font-medium mb-3">RFP Intelligence</span>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">RFP Analysis Dashboard</h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">Analyze requirements, track compliance, and manage proposal responses</p>
          </div>

          <Card className="border-gray-200 mb-8">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-xl font-light mb-4">{rfpData.title}</h2>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-gray-500">Organization:</span><span className="font-medium">{rfpData.organization}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">RFP Number:</span><span className="font-medium">{rfpData.rfpNumber}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Deadline:</span><span className="font-medium text-[#E85D31]">{rfpData.deadline}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Budget:</span><span className="font-medium">{rfpData.estimatedBudget}</span></div>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-3">Overall Compliance</h3>
                  <div className="flex items-center justify-center h-32">
                    <div className="text-center">
                      <div className="text-4xl font-light text-[#E85D31] mb-2">{completionPercentage}%</div>
                      <Progress value={completionPercentage} className="w-48 mb-2" />
                      <div className="text-xs text-gray-500">{completedRequirements} of {totalRequirements} requirements</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="requirements" className="space-y-6">
            <TabsList className="border-b border-gray-200 bg-transparent w-full justify-start rounded-none h-auto p-0">
              <TabsTrigger value="requirements" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Requirements</TabsTrigger>
              <TabsTrigger value="compliance" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Compliance Matrix</TabsTrigger>
              <TabsTrigger value="gaps" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Gap Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="requirements" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                {requirementsByCategory.map(cat => (
                  <Card key={cat.category} className="border-gray-200">
                    <CardHeader>
                      <CardTitle className="text-base font-normal">{cat.category}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span className="font-medium">{cat.completed} / {cat.count}</span>
                      </div>
                      <Progress value={(cat.completed / cat.count) * 100} />
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-base font-normal">Key Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {keyRequirements.map(req => (
                      <div key={req.id} className="p-4 border border-gray-200 rounded-sm hover:border-[#E85D31]/50 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-sm">{req.title}</h4>
                          <div className="flex gap-2">
                            {getPriorityBadge(req.priority)}
                            {getStatusBadge(req.status)}
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">Page: {req.page}</p>
                        <Button size="sm" variant="outline" className="hover:border-[#E85D31] hover:text-[#E85D31]" onClick={() => { setSelectedRequirement(req); setShowRequirementDetail(true); }}>
                          <Eye className="h-3 w-3 mr-1" />View Details
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="compliance">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-base font-normal">ISO Compliance Matrix</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b border-gray-200">
                        <tr>
                          <th className="text-left p-3">Standard</th>
                          <th className="text-left p-3">Requirement</th>
                          <th className="text-center p-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { standard: "ISO 15489", req: "Records Management", status: "Compliant" },
                          { standard: "ISO 23081", req: "Metadata Standards", status: "Compliant" },
                          { standard: "ISO 27001", req: "Information Security", status: "In Progress" },
                        ].map((item, i) => (
                          <tr key={i} className="border-b border-gray-100">
                            <td className="p-3 font-medium">{item.standard}</td>
                            <td className="p-3">{item.req}</td>
                            <td className="text-center p-3">
                              {item.status === "Compliant" ? <CheckCircle2 className="h-4 w-4 text-green-600 mx-auto" /> : <AlertCircle className="h-4 w-4 text-yellow-600 mx-auto" />}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="gaps">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-base font-normal">Identified Gaps</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { gap: "Multi-language support incomplete", impact: "Medium", mitigation: "Schedule translation services" },
                      { gap: "Mobile app features limited", impact: "Low", mitigation: "Phase 2 implementation" },
                    ].map((gap, i) => (
                      <div key={i} className="p-4 border border-yellow-200 bg-yellow-50/30 rounded-sm">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-sm">{gap.gap}</h4>
                          <Badge variant={gap.impact === "Medium" ? "pending" : "outline"}>{gap.impact} Impact</Badge>
                        </div>
                        <p className="text-xs text-gray-600">Mitigation: {gap.mitigation}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      <Dialog open={showRequirementDetail} onOpenChange={setShowRequirementDetail}>
        <DialogContent className="border-gray-200 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-normal">{selectedRequirement?.title}</DialogTitle>
          </DialogHeader>
          {selectedRequirement && (
            <ScrollArea className="max-h-[60vh]">
              <div className="space-y-4 py-4 pr-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Details</h4>
                  <p className="text-sm text-gray-700">Detailed requirement analysis and implementation notes would appear here.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Priority</div>
                    <div>{getPriorityBadge(selectedRequirement.priority)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Status</div>
                    <div>{getStatusBadge(selectedRequirement.status)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">RFP Page</div>
                    <div className="text-sm">{selectedRequirement.page}</div>
                  </div>
                </div>
              </div>
            </ScrollArea>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRequirementDetail(false)}>Close</Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">Mark as Addressed</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

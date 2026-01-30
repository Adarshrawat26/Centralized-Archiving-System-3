import { Sidebar } from "@/app/components/Sidebar";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Share2, Link as LinkIcon, Shield, Clock, Eye, Download, Copy, Check, Trash2, Lock, Users, Search, Plus, BarChart3, Mail, Settings as SettingsIcon } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Label } from "@/app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Textarea } from "@/app/components/ui/textarea";
import { Progress } from "@/app/components/ui/progress";
import { ScrollArea } from "@/app/components/ui/scroll-area";

interface ShareLink {
  id: string;
  documentId: string;
  documentTitle: string;
  shareUrl: string;
  createdBy: string;
  createdAt: string;
  expiresAt: string;
  status: "active" | "expired" | "revoked";
  accessCount: number;
  maxAccessCount?: number;
  permissions: {
    canView: boolean;
    canDownload: boolean;
    canPrint: boolean;
    requiresPassword: boolean;
    watermarkEnabled: boolean;
  };
  allowedEmails?: string[];
}

export default function SecureSharing() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showAnalyticsDialog, setShowAnalyticsDialog] = useState(false);
  const [showAccessLogsDialog, setShowAccessLogsDialog] = useState(false);
  const [selectedLink, setSelectedLink] = useState<ShareLink | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const mockShareLinks: ShareLink[] = [
    {
      id: "1",
      documentId: "DOC-2024-001",
      documentTitle: "Dubai Municipality Annual Report 2023",
      shareUrl: "https://mbrl.gov.ae/share/a7b3c9d1e2f4",
      createdBy: "admin@mbrl.gov.ae",
      createdAt: "2024-01-20T10:30:00Z",
      expiresAt: "2024-01-27T10:30:00Z",
      status: "active",
      accessCount: 15,
      maxAccessCount: 50,
      permissions: { canView: true, canDownload: true, canPrint: false, requiresPassword: true, watermarkEnabled: true },
      allowedEmails: ["partner@company.com"],
    },
    {
      id: "2",
      documentId: "DOC-2024-002",
      documentTitle: "Financial Budget Proposal 2024",
      shareUrl: "https://mbrl.gov.ae/share/x8y9z1a2b3c4",
      createdBy: "finance@mbrl.gov.ae",
      createdAt: "2024-01-15T14:20:00Z",
      expiresAt: "2024-01-22T14:20:00Z",
      status: "active",
      accessCount: 8,
      maxAccessCount: 20,
      permissions: { canView: true, canDownload: false, canPrint: false, requiresPassword: true, watermarkEnabled: true },
      allowedEmails: ["auditor@gov.ae"],
    },
  ];

  const mockAccessLogs = [
    { id: "1", timestamp: "2024-01-28T14:30:00Z", email: "partner@company.com", action: "Viewed", ip: "192.168.1.1" },
    { id: "2", timestamp: "2024-01-28T10:15:00Z", email: "partner@company.com", action: "Downloaded", ip: "192.168.1.1" },
  ];

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatDate = (date: string) => new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  const stats = {
    total: mockShareLinks.length,
    active: mockShareLinks.filter(l => l.status === "active").length,
    totalAccess: mockShareLinks.reduce((sum, l) => sum + l.accessCount, 0),
    expired: mockShareLinks.filter(l => l.status === "expired").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex">
      <Sidebar />
      <div className="flex-1 lg:ml-64 flex flex-col">
        <main className="container mx-auto px-6 py-8 lg:py-12 mt-14 lg:mt-0 flex-1 max-w-7xl">
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#E85D31] font-medium mb-3">Secure Document Sharing</span>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">Secure Sharing</h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">Create and manage secure document sharing links with advanced permissions and analytics</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.total}</div>
                    <div className="text-xs text-gray-500 mt-1">Total Links</div>
                  </div>
                  <LinkIcon className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.active}</div>
                    <div className="text-xs text-gray-500 mt-1">Active</div>
                  </div>
                  <Shield className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.totalAccess}</div>
                    <div className="text-xs text-gray-500 mt-1">Total Access</div>
                  </div>
                  <Eye className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.expired}</div>
                    <div className="text-xs text-gray-500 mt-1">Expired</div>
                  </div>
                  <Clock className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex gap-3 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input placeholder="Search share links..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10 border-gray-300 focus:border-[#E85D31]" />
            </div>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]" onClick={() => setShowCreateDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Link
            </Button>
          </div>

          <Tabs defaultValue="active" className="space-y-6">
            <TabsList className="border-b border-gray-200 bg-transparent w-full justify-start rounded-none h-auto p-0">
              <TabsTrigger value="active" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Active Links</TabsTrigger>
              <TabsTrigger value="expired" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Expired</TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4">
              {mockShareLinks.filter(l => l.status === "active").map((link) => (
                <Card key={link.id} className="border-gray-200 hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-medium text-base mb-1">{link.documentTitle}</h3>
                        <p className="text-xs text-gray-500">{link.documentId}</p>
                      </div>
                      <Badge variant="approved">Active</Badge>
                    </div>

                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-sm mb-4">
                      <div className="flex items-center justify-between">
                        <code className="text-xs text-gray-700 flex-1 truncate">{link.shareUrl}</code>
                        <Button size="sm" variant="ghost" onClick={() => handleCopy(link.shareUrl, link.id)}>
                          {copiedId === link.id ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-gray-500">Access Count</div>
                        <div className="text-sm font-medium">{link.accessCount} / {link.maxAccessCount || "∞"}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Expires</div>
                        <div className="text-sm font-medium">{formatDate(link.expiresAt)}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Created By</div>
                        <div className="text-sm font-medium truncate">{link.createdBy}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Security</div>
                        <div className="flex gap-1">
                          {link.permissions.requiresPassword && <Lock className="h-3 w-3 text-[#E85D31]" />}
                          {link.permissions.watermarkEnabled && <Shield className="h-3 w-3 text-[#E85D31]" />}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="hover:border-[#E85D31] hover:text-[#E85D31]" onClick={() => { setSelectedLink(link); setShowAnalyticsDialog(true); }}>
                        <BarChart3 className="h-3 w-3 mr-1" />
                        Analytics
                      </Button>
                      <Button size="sm" variant="outline" className="hover:border-[#E85D31] hover:text-[#E85D31]" onClick={() => { setSelectedLink(link); setShowAccessLogsDialog(true); }}>
                        <Eye className="h-3 w-3 mr-1" />
                        Access Logs
                      </Button>
                      <Button size="sm" variant="outline" className="hover:border-[#E85D31] hover:text-[#E85D31]">
                        <SettingsIcon className="h-3 w-3 mr-1" />
                        Settings
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-3 w-3 mr-1" />
                        Revoke
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="expired">
              <Card className="border-gray-200">
                <CardContent className="pt-12 pb-12 text-center text-gray-500">
                  <Clock className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p className="text-sm">No expired links</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-base font-normal">Access Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-48 flex items-center justify-center text-gray-400 text-sm">Chart Placeholder</div>
                  </CardContent>
                </Card>
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-base font-normal">Top Documents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockShareLinks.map(link => (
                        <div key={link.id} className="flex justify-between items-center">
                          <span className="text-sm truncate">{link.documentTitle}</span>
                          <Badge variant="outline">{link.accessCount}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Create Link Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="border-gray-200 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-normal">Create Secure Share Link</DialogTitle>
            <DialogDescription>Configure sharing permissions and security settings</DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh]">
            <div className="space-y-4 py-4 pr-4">
              <div>
                <Label className="text-sm font-normal mb-2 block">Document</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select document" /></SelectTrigger><SelectContent><SelectItem value="1">Budget Report 2024</SelectItem></SelectContent></Select>
              </div>
              <div>
                <Label className="text-sm font-normal mb-2 block">Link Expiration</Label>
                <Select><SelectTrigger><SelectValue placeholder="7 days" /></SelectTrigger><SelectContent><SelectItem value="7">7 days</SelectItem><SelectItem value="30">30 days</SelectItem></SelectContent></Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Checkbox id="download" />
                  <Label htmlFor="download" className="text-sm font-normal">Allow Download</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="password" />
                  <Label htmlFor="password" className="text-sm font-normal">Require Password</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="watermark" defaultChecked />
                  <Label htmlFor="watermark" className="text-sm font-normal">Enable Watermark</Label>
                </div>
              </div>
              <div>
                <Label className="text-sm font-normal mb-2 block">Allowed Email Addresses (Optional)</Label>
                <Textarea placeholder="Enter email addresses, one per line..." className="border-gray-300 focus:border-[#E85D31]" />
              </div>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]"><Share2 className="h-4 w-4 mr-2" />Create Link</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Analytics Dialog */}
      <Dialog open={showAnalyticsDialog} onOpenChange={setShowAnalyticsDialog}>
        <DialogContent className="border-gray-200 max-w-3xl">
          <DialogHeader>
            <DialogTitle className="font-normal">Link Analytics</DialogTitle>
            <DialogDescription>{selectedLink?.documentTitle}</DialogDescription>
          </DialogHeader>
          {selectedLink && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-sm"><div className="text-xs text-gray-500 mb-1">Total Views</div><div className="text-2xl font-light">{selectedLink.accessCount}</div></div>
                <div className="p-4 bg-gray-50 rounded-sm"><div className="text-xs text-gray-500 mb-1">Unique Visitors</div><div className="text-2xl font-light">8</div></div>
                <div className="p-4 bg-gray-50 rounded-sm"><div className="text-xs text-gray-500 mb-1">Downloads</div><div className="text-2xl font-light">5</div></div>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-3">Access Progress</h4>
                <Progress value={(selectedLink.accessCount / (selectedLink.maxAccessCount || 100)) * 100} />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>{selectedLink.accessCount} accesses</span>
                  <span>{selectedLink.maxAccessCount || "Unlimited"} limit</span>
                </div>
              </div>
            </div>
          )}
          <DialogFooter><Button variant="outline" onClick={() => setShowAnalyticsDialog(false)}>Close</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Access Logs Dialog */}
      <Dialog open={showAccessLogsDialog} onOpenChange={setShowAccessLogsDialog}>
        <DialogContent className="border-gray-200 max-w-3xl">
          <DialogHeader>
            <DialogTitle className="font-normal">Access Logs</DialogTitle>
            <DialogDescription>{selectedLink?.documentTitle}</DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-96">
            <div className="space-y-2">
              {mockAccessLogs.map(log => (
                <div key={log.id} className="p-3 border border-gray-200 rounded-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm font-medium">{log.email}</div>
                      <div className="text-xs text-gray-500">{log.ip}</div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline">{log.action}</Badge>
                      <div className="text-xs text-gray-500 mt-1">{formatDate(log.timestamp)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <DialogFooter><Button variant="outline" onClick={() => setShowAccessLogsDialog(false)}>Close</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

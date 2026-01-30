import { Sidebar } from "@/app/components/Sidebar";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Users, Shield, Settings, Search, Plus, Edit, Activity, HardDrive, CheckCircle2, Eye } from "lucide-react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Progress } from "@/app/components/ui/progress";

export default function AdminPanel() {
  const [showUserDialog, setShowUserDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const mockUsers = [
    { id: "1", name: "Mohammed Al-Rashid", email: "mohammed@mbrl.gov.ae", role: "Admin", department: "IT", status: "active", lastLogin: "2024-01-30T10:30:00Z" },
    { id: "2", name: "Sarah Ahmed", email: "sarah@mbrl.gov.ae", role: "Records Manager", department: "Archives", status: "active", lastLogin: "2024-01-30T09:15:00Z" },
  ];

  const stats = { users: 24, active: 22, roles: 5, policies: 12 };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex">
      <Sidebar />
      <div className="flex-1 lg:ml-64 flex flex-col">
        <main className="container mx-auto px-6 py-8 lg:py-12 mt-14 lg:mt-0 flex-1 max-w-7xl">
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#E85D31] font-medium mb-3">System Administration</span>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">Administration Panel</h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">Manage users, permissions, policies, and system settings</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Users", value: stats.users, icon: Users },
              { label: "Active Users", value: stats.active, icon: CheckCircle2 },
              { label: "User Roles", value: stats.roles, icon: Shield },
              { label: "Active Policies", value: stats.policies, icon: Settings },
            ].map((stat, i) => (
              <Card key={i} className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-light">{stat.value}</div>
                      <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                    </div>
                    <stat.icon className="h-5 w-5 text-[#E85D31]" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="border-b border-gray-200 bg-transparent w-full justify-start rounded-none h-auto p-0">
              <TabsTrigger value="users" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Users</TabsTrigger>
              <TabsTrigger value="roles" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Roles & Permissions</TabsTrigger>
              <TabsTrigger value="audit" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">Audit Logs</TabsTrigger>
              <TabsTrigger value="system" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4">System Health</TabsTrigger>
            </TabsList>

            <TabsContent value="users" className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search users..." className="pl-10 border-gray-300 focus:border-[#E85D31]" />
                </div>
                <Button className="bg-[#E85D31] hover:bg-[#d14d21]" onClick={() => setShowUserDialog(true)}>
                  <Plus className="h-4 w-4 mr-2" />Add User
                </Button>
              </div>

              {mockUsers.map(user => (
                <Card key={user.id} className="border-gray-200 hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium text-base mb-1">{user.name}</h3>
                        <p className="text-xs text-gray-500 mb-2">{user.email}</p>
                        <div className="flex gap-2">
                          <Badge variant="outline">{user.role}</Badge>
                          <Badge variant="outline">{user.department}</Badge>
                          <Badge variant="approved">{user.status}</Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => { setSelectedUser(user); setShowUserDialog(true); }}>
                          <Eye className="h-3 w-3 mr-1" />View
                        </Button>
                        <Button size="sm" variant="outline"><Edit className="h-3 w-3 mr-1" />Edit</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="roles">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-base font-normal">Role Permissions Matrix</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b border-gray-200">
                        <tr>
                          <th className="text-left p-3">Permission</th>
                          <th className="text-center p-3">Admin</th>
                          <th className="text-center p-3">Records Manager</th>
                          <th className="text-center p-3">User</th>
                        </tr>
                      </thead>
                      <tbody>
                        {["View Documents", "Upload Documents", "Approve Documents", "Delete Documents", "Manage Users"].map(perm => (
                          <tr key={perm} className="border-b border-gray-100">
                            <td className="p-3">{perm}</td>
                            <td className="text-center p-3"><CheckCircle2 className="h-4 w-4 text-green-600 mx-auto" /></td>
                            <td className="text-center p-3"><CheckCircle2 className="h-4 w-4 text-green-600 mx-auto" /></td>
                            <td className="text-center p-3">{perm === "View Documents" && <CheckCircle2 className="h-4 w-4 text-green-600 mx-auto" />}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="audit">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-base font-normal">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { action: "Document Uploaded", user: "Sarah Ahmed", time: "5 minutes ago" },
                      { action: "User Created", user: "Admin", time: "1 hour ago" },
                      { action: "Permission Changed", user: "Mohammed Al-Rashid", time: "2 hours ago" },
                    ].map((log, i) => (
                      <div key={i} className="flex justify-between items-center p-3 border border-gray-200 rounded-sm">
                        <div>
                          <div className="text-sm font-medium">{log.action}</div>
                          <div className="text-xs text-gray-500">{log.user}</div>
                        </div>
                        <div className="text-xs text-gray-500">{log.time}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="system">
              <div className="grid gap-6">
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-base font-normal">System Health</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { label: "CPU Usage", value: 45, status: "good" },
                      { label: "Memory Usage", value: 62, status: "good" },
                      { label: "Storage Usage", value: 78, status: "warning" },
                    ].map(metric => (
                      <div key={metric.label}>
                        <div className="flex justify-between text-sm mb-2">
                          <span>{metric.label}</span>
                          <span className="font-medium">{metric.value}%</span>
                        </div>
                        <Progress value={metric.value} />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
        <DialogContent className="border-gray-200">
          <DialogHeader>
            <DialogTitle className="font-normal">{selectedUser ? "User Details" : "Add New User"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label className="text-sm font-normal mb-2 block">Full Name</Label>
              <Input className="border-gray-300 focus:border-[#E85D31]" defaultValue={selectedUser?.name} />
            </div>
            <div>
              <Label className="text-sm font-normal mb-2 block">Email</Label>
              <Input type="email" className="border-gray-300 focus:border-[#E85D31]" defaultValue={selectedUser?.email} />
            </div>
            <div>
              <Label className="text-sm font-normal mb-2 block">Role</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger><SelectContent><SelectItem value="admin">Admin</SelectItem><SelectItem value="manager">Records Manager</SelectItem></SelectContent></Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUserDialog(false)}>Cancel</Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">Save User</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { Sidebar } from "@/app/components/Sidebar";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Textarea } from "@/app/components/ui/textarea";
import { 
  Package, 
  Barcode, 
  MapPin, 
  ClipboardCheck, 
  TruckIcon,
  Search,
  Plus,
  QrCode,
  Building,
  Archive,
  AlertTriangle,
  CheckCircle2,
  Camera,
  Layers,
  History,
  Eye,
  Printer,
  Edit,
  XCircle,
  ArrowRight,
  Thermometer,
  Droplets,
  Shield,
  Clock
} from "lucide-react";
import { PhysicalItem } from "@/app/types/document";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { Separator } from "@/app/components/ui/separator";
import { Progress } from "@/app/components/ui/progress";

export default function PhysicalArchives() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showRegistrationDialog, setShowRegistrationDialog] = useState(false);
  const [showRetrievalDialog, setShowRetrievalDialog] = useState(false);
  const [showItemDetail, setShowItemDetail] = useState(false);
  const [showBarcodeScanner, setShowBarcodeScanner] = useState(false);
  const [showLocationDetail, setShowLocationDetail] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PhysicalItem | null>(null);
  const [selectedBuilding, setSelectedBuilding] = useState<any>(null);

  const mockPhysicalItems: PhysicalItem[] = [
    {
      id: "1",
      title: "Historical Records - Dubai Municipality 1990-2000",
      barcode: "MBRL-HIS-1990-001",
      itemType: "Archive Box",
      location: {
        building: "Building A",
        floor: "Floor 2",
        room: "Room 215",
        shelf: "Shelf 15",
        box: "Box A-12",
      },
      condition: "good",
      status: "available",
      metadata: {
        title: "Historical Records - Dubai Municipality 1990-2000",
        description: "Municipal records and documents from 1990-2000 period",
        documentType: "Physical",
        classification: "Historical",
        keywords: ["historical", "municipality", "1990s"],
        author: "Dubai Municipality",
        department: "Archives",
        accessLevel: "internal",
        retentionPeriod: "Permanent",
        language: "English/Arabic",
        createdDate: "1990-01-01",
      },
      digitalCopyId: "DOC-1990-001",
      lastInventoryCheck: "2024-11-20",
    },
    {
      id: "2",
      title: "Legal Documents - Property Records 2015-2020",
      barcode: "MBRL-LEG-2015-045",
      itemType: "File Box",
      location: {
        building: "Building B",
        floor: "Floor 1",
        room: "Room 108",
        shelf: "Shelf 08",
        box: "Box B-45",
      },
      condition: "excellent",
      status: "available",
      metadata: {
        title: "Legal Documents - Property Records 2015-2020",
        description: "Property transaction records and legal documents",
        documentType: "Physical",
        classification: "Legal",
        keywords: ["legal", "property", "records"],
        author: "Dubai Land Department",
        department: "Legal",
        accessLevel: "confidential",
        retentionPeriod: "25 years",
        language: "English/Arabic",
        createdDate: "2015-01-01",
      },
      digitalCopyId: "DOC-2015-045",
      lastInventoryCheck: "2024-12-01",
    },
    {
      id: "3",
      title: "Financial Records - Budget Reports 2018-2022",
      barcode: "MBRL-FIN-2018-089",
      itemType: "Archive Box",
      location: {
        building: "Building A",
        floor: "Floor 3",
        room: "Room 322",
        shelf: "Shelf 22",
        box: "Box A-89",
      },
      condition: "good",
      status: "checked-out",
      metadata: {
        title: "Financial Records - Budget Reports 2018-2022",
        description: "Annual budget reports and financial statements",
        documentType: "Physical",
        classification: "Financial",
        keywords: ["finance", "budget", "reports"],
        author: "Dubai Finance Department",
        department: "Finance",
        accessLevel: "confidential",
        retentionPeriod: "10 years",
        language: "English",
        createdDate: "2018-01-01",
      },
      digitalCopyId: "DOC-2018-089",
      lastInventoryCheck: "2024-11-15",
    },
    {
      id: "4",
      title: "Technical Drawings - Infrastructure 2010-2015",
      barcode: "MBRL-TEC-2010-156",
      itemType: "Drawing Cabinet",
      location: {
        building: "Building C",
        floor: "Floor 1",
        room: "Room 105",
        shelf: "Cabinet 05",
        box: "Drawer 3",
      },
      condition: "fair",
      status: "available",
      metadata: {
        title: "Technical Drawings - Infrastructure 2010-2015",
        description: "Engineering drawings and infrastructure plans",
        documentType: "Physical",
        classification: "Technical",
        keywords: ["technical", "drawings", "infrastructure"],
        author: "Dubai Roads & Transport Authority",
        department: "Engineering",
        accessLevel: "internal",
        retentionPeriod: "Permanent",
        language: "English",
        createdDate: "2010-01-01",
      },
      lastInventoryCheck: "2024-10-30",
    },
  ];

  const mockRetrievalRequests = [
    {
      id: "1",
      itemId: "3",
      itemTitle: "Financial Records - Budget Reports 2018-2022",
      barcode: "MBRL-FIN-2018-089",
      requestedBy: "Ahmed Al Mansoori",
      requestDate: "2024-01-25T09:00:00Z",
      reason: "Audit",
      expectedReturn: "2024-02-05",
      status: "in-progress",
      priority: "high",
    },
    {
      id: "2",
      itemId: "1",
      itemTitle: "Historical Records - Dubai Municipality 1990-2000",
      barcode: "MBRL-HIS-1990-001",
      requestedBy: "Sarah Al Zarooni",
      requestDate: "2024-01-24T14:30:00Z",
      reason: "Research",
      expectedReturn: "2024-01-31",
      status: "pending",
      priority: "medium",
    },
  ];

  const buildings = [
    { 
      id: "a",
      name: "Building A", 
      floors: 5, 
      rooms: 45,
      items: 234,
      capacity: 500,
      temperature: 22,
      humidity: 45,
      lastInspection: "2024-01-15",
      status: "optimal"
    },
    { 
      id: "b",
      name: "Building B", 
      floors: 3, 
      rooms: 28,
      items: 156,
      capacity: 300,
      temperature: 23,
      humidity: 48,
      lastInspection: "2024-01-18",
      status: "optimal"
    },
    { 
      id: "c",
      name: "Building C", 
      floors: 2, 
      rooms: 18,
      items: 89,
      capacity: 200,
      temperature: 24,
      humidity: 52,
      lastInspection: "2024-01-10",
      status: "attention"
    },
  ];

  const getConditionBadge = (condition: PhysicalItem["condition"]) => {
    const variants: Record<PhysicalItem["condition"], any> = {
      excellent: "approved",
      good: "active",
      fair: "pending",
      poor: "rejected",
    };
    return <Badge variant={variants[condition]}>{condition}</Badge>;
  };

  const getStatusBadge = (status: PhysicalItem["status"]) => {
    const variants: Record<PhysicalItem["status"], any> = {
      available: "approved",
      "checked-out": "pending",
      "in-transit": "outline",
      damaged: "rejected",
    };
    const labels: Record<PhysicalItem["status"], string> = {
      available: "Available",
      "checked-out": "Checked Out",
      "in-transit": "In Transit",
      damaged: "Damaged",
    };
    return <Badge variant={variants[status]}>{labels[status]}</Badge>;
  };

  const getConditionIcon = (condition: PhysicalItem["condition"]) => {
    if (condition === "excellent" || condition === "good") {
      return <CheckCircle2 className="h-4 w-4 text-[#E85D31]" />;
    }
    return <AlertTriangle className="h-4 w-4 text-[#E85D31]" />;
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

  const stats = {
    total: mockPhysicalItems.length,
    available: mockPhysicalItems.filter(i => i.status === "available").length,
    checkedOut: mockPhysicalItems.filter(i => i.status === "checked-out").length,
    needsAttention: mockPhysicalItems.filter(i => i.condition === "fair" || i.condition === "poor").length,
  };

  const handleViewItem = (item: PhysicalItem) => {
    setSelectedItem(item);
    setShowItemDetail(true);
  };

  const handleViewLocation = (building: any) => {
    setSelectedBuilding(building);
    setShowLocationDetail(true);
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
                Physical Archive Management
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">Physical Archives</h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">
              Track and manage physical document locations, retrieval requests, and archive inventory with RFID and barcode support
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.total}</div>
                    <div className="text-xs text-gray-500 mt-1">Total Items</div>
                  </div>
                  <Package className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.available}</div>
                    <div className="text-xs text-gray-500 mt-1">Available</div>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.checkedOut}</div>
                    <div className="text-xs text-gray-500 mt-1">Checked Out</div>
                  </div>
                  <TruckIcon className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 hover:border-[#E85D31]/30 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-light">{stats.needsAttention}</div>
                    <div className="text-xs text-gray-500 mt-1">Needs Attention</div>
                  </div>
                  <AlertTriangle className="h-5 w-5 text-[#E85D31]" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="inventory" className="space-y-6">
            <TabsList className="border-b border-gray-200 bg-transparent w-full justify-start rounded-none h-auto p-0">
              <TabsTrigger 
                value="inventory" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
              >
                <Package className="h-4 w-4 mr-2" />
                Inventory
              </TabsTrigger>
              <TabsTrigger 
                value="locations" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
              >
                <MapPin className="h-4 w-4 mr-2" />
                Storage Locations
              </TabsTrigger>
              <TabsTrigger 
                value="retrieval" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
              >
                <TruckIcon className="h-4 w-4 mr-2" />
                Retrieval Requests
              </TabsTrigger>
              <TabsTrigger 
                value="inspection" 
                className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-4"
              >
                <ClipboardCheck className="h-4 w-4 mr-2" />
                Condition Tracking
              </TabsTrigger>
            </TabsList>

            <TabsContent value="inventory" className="space-y-6">
              {/* Search and Actions */}
              <Card className="border-gray-200">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Search by barcode, title, or location..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 border-gray-300 focus:border-[#E85D31]"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        className="bg-[#E85D31] hover:bg-[#d14d21]"
                        onClick={() => setShowRegistrationDialog(true)}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Register Item
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-gray-300 hover:border-[#E85D31] hover:text-[#E85D31]"
                        onClick={() => setShowBarcodeScanner(true)}
                      >
                        <Barcode className="h-4 w-4 mr-2" />
                        Scan
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Inventory List */}
              <div className="space-y-3">
                {mockPhysicalItems.map((item) => (
                  <Card key={item.id} className="border-gray-200 hover:shadow-lg transition-all duration-200 cursor-pointer hover:border-[#E85D31]/50" onClick={() => handleViewItem(item)}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gray-300 rounded-lg hover:border-[#E85D31] hover:bg-[#E85D31]/5 transition-all">
                          <Archive className="h-6 w-6 text-gray-600" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <h3 className="font-medium text-base mb-1 hover:text-[#E85D31] transition-colors">{item.title}</h3>
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <Barcode className="h-3 w-3" />
                                <span className="font-mono">{item.barcode}</span>
                                <span>•</span>
                                <span>{item.itemType}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {getStatusBadge(item.status)}
                              {getConditionBadge(item.condition)}
                            </div>
                          </div>

                          <div className="flex items-start gap-2 p-3 bg-gray-50 border border-gray-200 rounded-sm mb-3">
                            <MapPin className="h-4 w-4 text-[#E85D31] mt-0.5 shrink-0" />
                            <div className="text-sm text-gray-700 flex items-center gap-1 flex-wrap">
                              <span>{item.location.building}</span>
                              <ArrowRight className="h-3 w-3 text-gray-400" />
                              <span>{item.location.floor}</span>
                              <ArrowRight className="h-3 w-3 text-gray-400" />
                              <span>{item.location.room}</span>
                              <ArrowRight className="h-3 w-3 text-gray-400" />
                              <span>{item.location.shelf}</span>
                              <ArrowRight className="h-3 w-3 text-gray-400" />
                              <span>{item.location.box}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 text-xs text-gray-500 mb-3 flex-wrap">
                            <span className="flex items-center gap-1">
                              {getConditionIcon(item.condition)}
                              Condition: {item.condition}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Last check: {item.lastInventoryCheck}
                            </span>
                            {item.digitalCopyId && (
                              <>
                                <span>•</span>
                                <span className="flex items-center gap-1 text-[#E85D31]">
                                  <QrCode className="h-3 w-3" />
                                  Digital copy available
                                </span>
                              </>
                            )}
                          </div>

                          <div className="flex items-center gap-2 flex-wrap">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-7 text-xs hover:bg-[#E85D31] hover:text-white hover:border-[#E85D31]"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewItem(item);
                              }}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View Details
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-7 text-xs hover:bg-[#E85D31] hover:text-white hover:border-[#E85D31]"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedItem(item);
                                setShowRetrievalDialog(true);
                              }}
                            >
                              <TruckIcon className="h-3 w-3 mr-1" />
                              Request Retrieval
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-7 text-xs hover:bg-[#E85D31] hover:text-white hover:border-[#E85D31]"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Printer className="h-3 w-3 mr-1" />
                              Print Label
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="locations">
              <div className="space-y-6">
                <Card className="border-gray-200">
                  <CardHeader>
                    <CardTitle className="text-lg font-normal">Storage Facilities Overview</CardTitle>
                    <CardDescription>Building hierarchy, capacity management, and environmental monitoring</CardDescription>
                  </CardHeader>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {buildings.map((building) => (
                    <Card key={building.id} className="border-gray-200 hover:shadow-lg transition-all duration-200 cursor-pointer hover:border-[#E85D31]/50" onClick={() => handleViewLocation(building)}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center border border-gray-300 rounded-lg hover:border-[#E85D31] hover:bg-[#E85D31]/5 transition-all">
                              <Building className="h-6 w-6 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-medium text-base">{building.name}</div>
                              <div className="text-xs text-gray-500">{building.floors} floors • {building.rooms} rooms</div>
                            </div>
                          </div>
                          <Badge variant={building.status === "optimal" ? "approved" : "pending"}>
                            {building.status}
                          </Badge>
                        </div>

                        <Separator className="my-4" />

                        <div className="space-y-3">
                          <div>
                            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                              <span>Capacity</span>
                              <span>{building.items} / {building.capacity}</span>
                            </div>
                            <Progress value={(building.items / building.capacity) * 100} className="h-2" />
                          </div>

                          <div className="grid grid-cols-2 gap-3 pt-2">
                            <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-sm">
                              <Thermometer className="h-4 w-4 text-[#E85D31]" />
                              <div>
                                <div className="text-xs text-gray-500">Temp</div>
                                <div className="text-sm font-medium">{building.temperature}°C</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-sm">
                              <Droplets className="h-4 w-4 text-[#E85D31]" />
                              <div>
                                <div className="text-xs text-gray-500">Humidity</div>
                                <div className="text-sm font-medium">{building.humidity}%</div>
                              </div>
                            </div>
                          </div>

                          <div className="text-xs text-gray-500 pt-2">
                            Last inspection: {building.lastInspection}
                          </div>
                        </div>

                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="w-full mt-4 hover:bg-[#E85D31] hover:text-white hover:border-[#E85D31]"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewLocation(building);
                          }}
                        >
                          <MapPin className="h-3 w-3 mr-2" />
                          View Floor Plans
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="retrieval">
              <div className="space-y-4">
                <Card className="border-gray-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg font-normal">Active Retrieval Requests</CardTitle>
                        <CardDescription>Track item retrieval and return workflows</CardDescription>
                      </div>
                      <Badge variant="outline">{mockRetrievalRequests.length} active</Badge>
                    </div>
                  </CardHeader>
                </Card>

                {mockRetrievalRequests.map((request) => (
                  <Card key={request.id} className="border-gray-200">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gray-300 rounded-lg">
                          <TruckIcon className="h-6 w-6 text-gray-600" />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-medium text-base mb-1">{request.itemTitle}</h3>
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <Barcode className="h-3 w-3" />
                                <span className="font-mono">{request.barcode}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant={request.status === "in-progress" ? "pending" : "outline"}>
                                {request.status}
                              </Badge>
                              <Badge variant={request.priority === "high" ? "rejected" : "outline"}>
                                {request.priority}
                              </Badge>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 p-3 bg-gray-50 border border-gray-200 rounded-sm">
                            <div>
                              <div className="text-xs text-gray-500 mb-1">Requested By</div>
                              <div className="text-sm font-medium">{request.requestedBy}</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500 mb-1">Request Date</div>
                              <div className="text-sm">{formatDate(request.requestDate)}</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500 mb-1">Reason</div>
                              <div className="text-sm">{request.reason}</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500 mb-1">Expected Return</div>
                              <div className="text-sm">{request.expectedReturn}</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 mt-4">
                            <Button size="sm" className="h-7 text-xs bg-[#E85D31] hover:bg-[#d14d21]">
                              <CheckCircle2 className="h-3 w-3 mr-1" />
                              Complete Request
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 text-xs">
                              <Eye className="h-3 w-3 mr-1" />
                              View Details
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 text-xs">
                              <XCircle className="h-3 w-3 mr-1" />
                              Cancel Request
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="inspection">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg font-normal">Condition Monitoring Dashboard</CardTitle>
                  <CardDescription>Items requiring inspection, maintenance, or preservation action</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockPhysicalItems
                      .filter(item => item.condition === "fair" || item.condition === "poor")
                      .map((item) => (
                        <div key={item.id} className="p-4 border border-[#E85D31] bg-red-50/30 rounded-sm">
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div>
                              <h4 className="font-medium text-sm mb-1">{item.title}</h4>
                              <div className="text-xs text-gray-500 font-mono">{item.barcode}</div>
                            </div>
                            {getConditionBadge(item.condition)}
                          </div>

                          <div className="flex items-start gap-2 p-2 bg-white border border-gray-200 rounded-sm mb-3">
                            <AlertTriangle className="h-4 w-4 text-[#E85D31] mt-0.5 shrink-0" />
                            <p className="text-xs text-gray-700">
                              This item requires inspection and may need preservation treatment or environmental adjustment.
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button size="sm" className="h-7 text-xs bg-[#E85D31] hover:bg-[#d14d21]">
                              <ClipboardCheck className="h-3 w-3 mr-1" />
                              Schedule Inspection
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 text-xs">
                              <Edit className="h-3 w-3 mr-1" />
                              Update Condition
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 text-xs">
                              <Shield className="h-3 w-3 mr-1" />
                              Preservation Action
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Item Detail Modal */}
      <Dialog open={showItemDetail} onOpenChange={setShowItemDetail}>
        <DialogContent className="border-gray-200 max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="font-normal text-xl flex items-center gap-2">
              <Archive className="h-5 w-5" />
              {selectedItem?.title}
            </DialogTitle>
            <DialogDescription className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="font-mono">{selectedItem?.barcode}</Badge>
              <Badge variant="outline">{selectedItem?.itemType}</Badge>
              {selectedItem && getStatusBadge(selectedItem.status)}
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="flex-1 pr-4">
            {selectedItem && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium mb-3 text-gray-900">Item Information</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Barcode:</span>
                        <span className="font-mono font-medium">{selectedItem.barcode}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Type:</span>
                        <span>{selectedItem.itemType}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Condition:</span>
                        <span>{getConditionBadge(selectedItem.condition)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Status:</span>
                        <span>{getStatusBadge(selectedItem.status)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Last Inventory:</span>
                        <span>{selectedItem.lastInventoryCheck}</span>
                      </div>
                      {selectedItem.digitalCopyId && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Digital Copy ID:</span>
                          <span className="font-mono text-[#E85D31]">{selectedItem.digitalCopyId}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-3 text-gray-900">Metadata</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Classification:</span>
                        <span>{selectedItem.metadata.classification}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Department:</span>
                        <span>{selectedItem.metadata.department}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Access Level:</span>
                        <span className="capitalize">{selectedItem.metadata.accessLevel}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Language:</span>
                        <span>{selectedItem.metadata.language}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Retention:</span>
                        <span>{selectedItem.metadata.retentionPeriod}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="h-4 w-4 text-[#E85D31]" />
                    <h4 className="text-sm font-medium text-gray-900">Storage Location</h4>
                  </div>
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex-1 flex items-center gap-2">
                        <Building className="h-4 w-4 text-gray-500" />
                        <span className="text-sm font-medium">{selectedItem.location.building}</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400" />
                      <div className="flex-1 flex items-center gap-2">
                        <Layers className="h-4 w-4 text-gray-500" />
                        <span className="text-sm font-medium">{selectedItem.location.floor}</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400" />
                      <div className="flex-1 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span className="text-sm font-medium">{selectedItem.location.room}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-2 bg-white rounded-sm border border-gray-200">
                        <div className="text-xs text-gray-500">Shelf</div>
                        <div className="text-sm font-medium">{selectedItem.location.shelf}</div>
                      </div>
                      <div className="p-2 bg-white rounded-sm border border-gray-200">
                        <div className="text-xs text-gray-500">Box/Position</div>
                        <div className="text-sm font-medium">{selectedItem.location.box}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-medium mb-2 text-gray-900">Description</h4>
                  <p className="text-sm text-gray-700">{selectedItem.metadata.description}</p>
                </div>
              </div>
            )}
          </ScrollArea>

          <DialogFooter className="border-t border-gray-200 pt-4 mt-4">
            <Button variant="outline" onClick={() => setShowItemDetail(false)} className="border-gray-300">
              Close
            </Button>
            <Button variant="outline" className="border-gray-300">
              <Printer className="h-4 w-4 mr-2" />
              Print Label
            </Button>
            <Button 
              className="bg-[#E85D31] hover:bg-[#d14d21]"
              onClick={() => {
                setShowItemDetail(false);
                setShowRetrievalDialog(true);
              }}
            >
              <TruckIcon className="h-4 w-4 mr-2" />
              Request Retrieval
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Barcode Scanner Modal */}
      <Dialog open={showBarcodeScanner} onOpenChange={setShowBarcodeScanner}>
        <DialogContent className="border-gray-200">
          <DialogHeader>
            <DialogTitle className="font-normal">Barcode / RFID Scanner</DialogTitle>
            <DialogDescription>
              Scan a barcode or RFID tag to locate an item
            </DialogDescription>
          </DialogHeader>

          <div className="py-8">
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
              <Camera className="h-16 w-16 text-gray-400 mb-4" />
              <p className="text-sm text-gray-600 mb-4">Position barcode within the camera frame</p>
              <div className="w-full max-w-xs h-48 bg-black/10 rounded-lg flex items-center justify-center">
                <Barcode className="h-12 w-12 text-gray-400" />
              </div>
              <p className="text-xs text-gray-500 mt-4">Or enter barcode manually below</p>
            </div>

            <div className="mt-6">
              <Label className="text-sm font-normal mb-2 block">Manual Entry</Label>
              <Input
                placeholder="MBRL-XXX-YYYY-###"
                className="border-gray-300 focus:border-[#E85D31] font-mono"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBarcodeScanner(false)} className="border-gray-300">
              Cancel
            </Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">
              <Search className="h-4 w-4 mr-2" />
              Search Item
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Location Detail Modal */}
      <Dialog open={showLocationDetail} onOpenChange={setShowLocationDetail}>
        <DialogContent className="border-gray-200 max-w-3xl">
          <DialogHeader>
            <DialogTitle className="font-normal text-xl flex items-center gap-2">
              <Building className="h-5 w-5" />
              {selectedBuilding?.name} - Storage Details
            </DialogTitle>
            <DialogDescription>
              Floor plans, capacity, and environmental monitoring
            </DialogDescription>
          </DialogHeader>

          {selectedBuilding && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-sm">
                  <div className="text-xs text-gray-500 mb-1">Floors</div>
                  <div className="text-2xl font-light">{selectedBuilding.floors}</div>
                </div>
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-sm">
                  <div className="text-xs text-gray-500 mb-1">Rooms</div>
                  <div className="text-2xl font-light">{selectedBuilding.rooms}</div>
                </div>
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-sm">
                  <div className="text-xs text-gray-500 mb-1">Stored Items</div>
                  <div className="text-2xl font-light">{selectedBuilding.items}</div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-3 text-gray-900">Capacity Utilization</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Current Utilization</span>
                    <span className="font-medium">{Math.round((selectedBuilding.items / selectedBuilding.capacity) * 100)}%</span>
                  </div>
                  <Progress value={(selectedBuilding.items / selectedBuilding.capacity) * 100} className="h-3" />
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{selectedBuilding.items} items</span>
                    <span>{selectedBuilding.capacity} capacity</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-3 text-gray-900">Environmental Conditions</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex h-10 w-10 items-center justify-center bg-white rounded-lg border border-gray-300">
                        <Thermometer className="h-5 w-5 text-[#E85D31]" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Temperature</div>
                        <div className="text-xl font-light">{selectedBuilding.temperature}°C</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      <span className="text-green-600">● </span>
                      Optimal range (20-24°C)
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex h-10 w-10 items-center justify-center bg-white rounded-lg border border-gray-300">
                        <Droplets className="h-5 w-5 text-[#E85D31]" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Humidity</div>
                        <div className="text-xl font-light">{selectedBuilding.humidity}%</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      <span className={selectedBuilding.humidity > 50 ? "text-yellow-600" : "text-green-600"}>● </span>
                      {selectedBuilding.humidity > 50 ? "Above recommended" : "Optimal range (40-50%)"}
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-gray-900">Last Inspection</h4>
                  <span className="text-xs text-gray-500">{selectedBuilding.lastInspection}</span>
                </div>
                <div className="p-3 bg-gray-50 border border-gray-200 rounded-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">All systems operational</span>
                  </div>
                  <p className="text-xs text-gray-600">
                    No maintenance issues reported. Environmental controls functioning within normal parameters.
                  </p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="border-t border-gray-200 pt-4">
            <Button variant="outline" onClick={() => setShowLocationDetail(false)} className="border-gray-300">
              Close
            </Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">
              <MapPin className="h-4 w-4 mr-2" />
              View Floor Plans
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Registration Dialog */}
      <Dialog open={showRegistrationDialog} onOpenChange={setShowRegistrationDialog}>
        <DialogContent className="border-gray-200 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-normal">Register Physical Item</DialogTitle>
            <DialogDescription>Add a new physical item to the archive inventory</DialogDescription>
          </DialogHeader>

          <ScrollArea className="max-h-[60vh] pr-4">
            <div className="py-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-normal mb-2 block">Item Title</Label>
                  <Input placeholder="Enter title" className="border-gray-300 focus:border-[#E85D31]" />
                </div>
                <div>
                  <Label className="text-sm font-normal mb-2 block">Item Type</Label>
                  <Select>
                    <SelectTrigger className="border-gray-300 focus:border-[#E85D31]">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="archive-box">Archive Box</SelectItem>
                      <SelectItem value="file-box">File Box</SelectItem>
                      <SelectItem value="drawing-cabinet">Drawing Cabinet</SelectItem>
                      <SelectItem value="folder">Folder</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-sm font-normal mb-2 block">Barcode / RFID Tag</Label>
                <div className="flex gap-2">
                  <Input placeholder="MBRL-XXX-YYYY-###" className="border-gray-300 focus:border-[#E85D31] font-mono" />
                  <Button variant="outline" className="border-gray-300 shrink-0">
                    <Barcode className="h-4 w-4 mr-2" />
                    Scan
                  </Button>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-3">Storage Location</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-sm font-normal mb-2 block">Building</Label>
                    <Select>
                      <SelectTrigger className="border-gray-300 focus:border-[#E85D31]">
                        <SelectValue placeholder="Select building" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="a">Building A</SelectItem>
                        <SelectItem value="b">Building B</SelectItem>
                        <SelectItem value="c">Building C</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-sm font-normal mb-2 block">Floor</Label>
                    <Input placeholder="Floor 2" className="border-gray-300 focus:border-[#E85D31]" />
                  </div>
                  <div>
                    <Label className="text-sm font-normal mb-2 block">Room</Label>
                    <Input placeholder="Room 215" className="border-gray-300 focus:border-[#E85D31]" />
                  </div>
                  <div>
                    <Label className="text-sm font-normal mb-2 block">Shelf</Label>
                    <Input placeholder="Shelf 15" className="border-gray-300 focus:border-[#E85D31]" />
                  </div>
                  <div>
                    <Label className="text-sm font-normal mb-2 block">Box/Position</Label>
                    <Input placeholder="Box A-12" className="border-gray-300 focus:border-[#E85D31]" />
                  </div>
                  <div>
                    <Label className="text-sm font-normal mb-2 block">Condition</Label>
                    <Select>
                      <SelectTrigger className="border-gray-300 focus:border-[#E85D31]">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fair">Fair</SelectItem>
                        <SelectItem value="poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-normal mb-2 block">Description</Label>
                <Textarea 
                  placeholder="Brief description of contents..." 
                  className="border-gray-300 focus:border-[#E85D31]"
                  rows={3}
                />
              </div>
            </div>
          </ScrollArea>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRegistrationDialog(false)} className="border-gray-300">
              Cancel
            </Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">
              <Plus className="h-4 w-4 mr-2" />
              Register Item
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Retrieval Request Dialog */}
      <Dialog open={showRetrievalDialog} onOpenChange={setShowRetrievalDialog}>
        <DialogContent className="border-gray-200">
          <DialogHeader>
            <DialogTitle className="font-normal">Request Item Retrieval</DialogTitle>
            <DialogDescription>
              {selectedItem?.title}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4 space-y-4">
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-sm text-sm">
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <MapPin className="h-4 w-4 text-[#E85D31]" />
                <span className="font-medium">Current Location</span>
              </div>
              <div className="text-gray-700 ml-6 flex items-center gap-1 flex-wrap">
                <span>{selectedItem?.location.building}</span>
                <ArrowRight className="h-3 w-3 text-gray-400" />
                <span>{selectedItem?.location.floor}</span>
                <ArrowRight className="h-3 w-3 text-gray-400" />
                <span>{selectedItem?.location.room}</span>
                <ArrowRight className="h-3 w-3 text-gray-400" />
                <span>{selectedItem?.location.shelf}</span>
                <ArrowRight className="h-3 w-3 text-gray-400" />
                <span>{selectedItem?.location.box}</span>
              </div>
            </div>

            <div>
              <Label className="text-sm font-normal mb-2 block">Reason for Retrieval</Label>
              <Select>
                <SelectTrigger className="border-gray-300 focus:border-[#E85D31]">
                  <SelectValue placeholder="Select reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="research">Research/Review</SelectItem>
                  <SelectItem value="digitization">Digitization</SelectItem>
                  <SelectItem value="legal">Legal Request</SelectItem>
                  <SelectItem value="audit">Audit</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-normal mb-2 block">Expected Return Date</Label>
              <Input type="date" className="border-gray-300 focus:border-[#E85D31]" />
            </div>

            <div>
              <Label className="text-sm font-normal mb-2 block">Additional Notes</Label>
              <Textarea 
                placeholder="Add any special instructions or notes..." 
                className="border-gray-300 focus:border-[#E85D31]"
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRetrievalDialog(false)} className="border-gray-300">
              Cancel
            </Button>
            <Button className="bg-[#E85D31] hover:bg-[#d14d21]">
              <TruckIcon className="h-4 w-4 mr-2" />
              Submit Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

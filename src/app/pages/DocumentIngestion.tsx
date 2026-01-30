import { Sidebar } from "@/app/components/Sidebar";
import { LoadingSpinner } from "@/app/components/LoadingSpinner";
import { CountUpNumber } from "@/app/components/CountUpNumber";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Progress } from "@/app/components/ui/progress";
import { Badge } from "@/app/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { 
  Upload, 
  File, 
  FolderUp, 
  Mail, 
  Database, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle,
  FileText,
  Image as ImageIcon,
  FileSpreadsheet,
  Trash2
} from "lucide-react";
import { cn } from "@/app/components/ui/utils";

interface UploadFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: "queued" | "uploading" | "processing" | "completed" | "error";
  progress: number;
  error?: string;
}

export default function DocumentIngestion() {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  const getFileIcon = (type: string) => {
    if (type.includes("pdf")) return <FileText className="h-4 w-4" />;
    if (type.includes("image")) return <ImageIcon className="h-4 w-4" />;
    if (type.includes("spreadsheet") || type.includes("excel")) return <FileSpreadsheet className="h-4 w-4" />;
    return <File className="h-4 w-4" />;
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      handleFiles(selectedFiles);
    }
  };

  const handleFiles = (fileList: File[]) => {
    const newFiles: UploadFile[] = fileList.map((file, index) => ({
      id: `${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
      type: file.type,
      status: "queued",
      progress: 0,
    }));

    setFiles((prev) => [...prev, ...newFiles]);

    // Simulate upload process
    newFiles.forEach((file) => {
      simulateUpload(file.id);
    });
  };

  const simulateUpload = (fileId: string) => {
    // Simulate scanning
    setTimeout(() => {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, status: "uploading", progress: 0 } : f
        )
      );
    }, 500);

    // Simulate progress
    const interval = setInterval(() => {
      setFiles((prev) => {
        const file = prev.find((f) => f.id === fileId);
        if (!file || file.progress >= 100) {
          clearInterval(interval);
          return prev;
        }

        return prev.map((f) => {
          if (f.id === fileId) {
            const newProgress = f.progress + Math.random() * 30;
            if (newProgress >= 100) {
              return { ...f, status: "processing", progress: 100 };
            }
            return { ...f, progress: newProgress };
          }
          return f;
        });
      });
    }, 500);

    // Complete
    setTimeout(() => {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, status: "completed", progress: 100 } : f
        )
      );
    }, 5000);
  };

  const removeFile = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const getStatusBadge = (status: UploadFile["status"]) => {
    switch (status) {
      case "completed":
        return <Badge variant="approved">Completed</Badge>;
      case "error":
        return <Badge variant="rejected">Error</Badge>;
      case "uploading":
        return <Badge variant="pending">Uploading</Badge>;
      case "processing":
        return <Badge variant="pending">Processing</Badge>;
      default:
        return <Badge variant="draft">Queued</Badge>;
    }
  };

  const getStatusIcon = (status: UploadFile["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-black" />;
      case "error":
        return <XCircle className="h-4 w-4 text-gray-900" />;
      case "uploading":
      case "processing":
        return <Clock className="h-4 w-4 text-gray-600 animate-spin" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const stats = {
    total: files.length,
    completed: files.filter((f) => f.status === "completed").length,
    processing: files.filter((f) => f.status === "uploading" || f.status === "processing").length,
    errors: files.filter((f) => f.status === "error").length,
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
                Document Management
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-light tracking-tight mb-4 text-gray-900">Document Ingestion</h1>
            <p className="text-base text-gray-600 max-w-3xl leading-relaxed">
              Upload documents, batch import, and manage digital records with advanced processing
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-10">
            <Card className="border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 animate-[fade-in-up_0.6s_ease-out_0.1s] opacity-0 [animation-fill-mode:forwards]">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
                      <CountUpNumber end={stats.total} />
                    </div>
                    <div className="text-sm text-gray-500 font-normal">Total Files</div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-[#E85D31]/10 flex items-center justify-center">
                    <Upload className="h-6 w-6 text-[#E85D31]" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 animate-[fade-in-up_0.6s_ease-out_0.2s] opacity-0 [animation-fill-mode:forwards]">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
                      <CountUpNumber end={stats.completed} />
                    </div>
                    <div className="text-sm text-gray-500 font-normal">Completed</div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 animate-[fade-in-up_0.6s_ease-out_0.3s] opacity-0 [animation-fill-mode:forwards]">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
                      <CountUpNumber end={stats.processing} />
                    </div>
                    <div className="text-sm text-gray-500 font-normal">Processing</div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-amber-50 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-amber-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 animate-[fade-in-up_0.6s_ease-out_0.4s] opacity-0 [animation-fill-mode:forwards]">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
                      <CountUpNumber end={stats.errors} />
                    </div>
                    <div className="text-sm text-gray-500 font-normal">Errors</div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="upload" className="space-y-6">
            <TabsList className="border-b border-gray-200 bg-transparent w-full justify-start rounded-none h-auto p-0 gap-1">
              <TabsTrigger 
                value="upload" 
                className="group relative data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-6 py-3 transition-all duration-300 hover:bg-[rgba(232,93,49,0.05)] data-[state=inactive]:text-gray-600 data-[state=active]:text-[#E85D31]"
              >
                <Upload className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5" />
                <span className="relative">
                  Upload Files
                  <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-[#E85D31] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left group-data-[state=active]:scale-x-100" />
                </span>
              </TabsTrigger>
              <TabsTrigger 
                value="batch" 
                className="group relative data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-6 py-3 transition-all duration-300 hover:bg-[rgba(232,93,49,0.05)] data-[state=inactive]:text-gray-600 data-[state=active]:text-[#E85D31]"
              >
                <FolderUp className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5" />
                <span className="relative">
                  Batch Import
                  <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-[#E85D31] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left group-data-[state=active]:scale-x-100" />
                </span>
              </TabsTrigger>
              <TabsTrigger 
                value="email" 
                className="group relative data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-6 py-3 transition-all duration-300 hover:bg-[rgba(232,93,49,0.05)] data-[state=inactive]:text-gray-600 data-[state=active]:text-[#E85D31]"
              >
                <Mail className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5" />
                <span className="relative">
                  Email Ingestion
                  <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-[#E85D31] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left group-data-[state=active]:scale-x-100" />
                </span>
              </TabsTrigger>
              <TabsTrigger 
                value="integrations" 
                className="group relative data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-[#E85D31] rounded-none px-6 py-3 transition-all duration-300 hover:bg-[rgba(232,93,49,0.05)] data-[state=inactive]:text-gray-600 data-[state=active]:text-[#E85D31]"
              >
                <Database className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5" />
                <span className="relative">
                  Integrations
                  <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-[#E85D31] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left group-data-[state=active]:scale-x-100" />
                </span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upload" className="space-y-6">
              {/* Upload Zone */}
              <Card className="border-gray-200 transition-all duration-300 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.06),0_2px_4px_-1px_rgba(0,0,0,0.04)]">
                <CardContent className="pt-6">
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    className={cn(
                      "border-2 border-dashed rounded-lg p-12 text-center transition-all duration-300",
                      dragActive ? "border-[#E85D31] bg-[#E85D31]/5 scale-[1.01]" : "border-gray-300 hover:border-gray-400"
                    )}
                  >
                    <Upload className={cn(
                      "h-12 w-12 mx-auto mb-4 transition-all duration-300",
                      dragActive ? "text-[#E85D31] scale-110" : "text-gray-400"
                    )} />
                    <h3 className="text-lg font-normal mb-2 text-gray-900">Drop files here or click to browse</h3>
                    <p className="text-sm text-gray-500 mb-6">
                      Supports PDF, Word, Excel, Images, and more
                    </p>
                    <input
                      type="file"
                      id="file-upload"
                      multiple
                      onChange={handleFileInput}
                      className="hidden"
                    />
                    <Button asChild className="bg-[#E85D31] hover:bg-[#E85D31]/90 text-white shadow-sm hover:shadow-md transition-all duration-300">
                      <label htmlFor="file-upload" className="cursor-pointer">
                        Select Files
                      </label>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Upload List */}
              {files.length > 0 && (
                <Card className="border-gray-200">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg font-normal">Upload Queue</CardTitle>
                        <CardDescription>{files.length} files</CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setFiles([])}
                        className="text-gray-500"
                      >
                        Clear All
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {files.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center gap-3 p-3 border border-gray-200 rounded-sm"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gray-300">
                            {getFileIcon(file.type)}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-normal truncate">{file.name}</span>
                              {getStatusBadge(file.status)}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span>{formatFileSize(file.size)}</span>
                              {file.status === "uploading" && (
                                <span>• {Math.round(file.progress)}%</span>
                              )}
                            </div>
                            {(file.status === "uploading" || file.status === "processing") && (
                              <Progress value={file.progress} className="h-1 mt-2 bg-gray-100" />
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {getStatusIcon(file.status)}
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-gray-400 hover:text-gray-900"
                              onClick={() => removeFile(file.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="batch">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg font-normal">Batch Import</CardTitle>
                  <CardDescription>Import multiple documents with CSV metadata mapping</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-8 border border-gray-200 rounded-sm text-center">
                    <FolderUp className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-base font-normal mb-2">Upload Folder with Metadata CSV</h3>
                    <p className="text-sm text-gray-500 mb-4">
                      Select a folder containing documents and a metadata.csv file
                    </p>
                    <Button>
                      Select Folder
                    </Button>
                  </div>
                  <div className="text-sm text-gray-500">
                    <p className="mb-2">Required CSV columns:</p>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>filename, title, description, classification, author, department</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="email">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg font-normal">Email Ingestion</CardTitle>
                  <CardDescription>Automatically capture and archive emails</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-4 border border-gray-200">
                      <Mail className="h-5 w-5 text-gray-600 mt-0.5" />
                      <div className="flex-1">
                        <div className="font-normal mb-1">Exchange Server Integration</div>
                        <div className="text-sm text-gray-500">
                          Capture emails from designated mailboxes
                        </div>
                      </div>
                      <Badge variant="active">Active</Badge>
                    </div>
                    <div className="text-sm text-gray-500">
                      <p>Email archiving address: <code className="bg-gray-100 px-2 py-1">archive@mbrl.ae</code></p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="integrations">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-lg font-normal">System Integrations</CardTitle>
                  <CardDescription>Connect to external systems for automated ingestion</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "SharePoint", status: "active", docs: "1,247" },
                      { name: "SAP ERP", status: "active", docs: "892" },
                      { name: "Google Drive", status: "pending", docs: "0" },
                      { name: "Dropbox", status: "pending", docs: "0" },
                    ].map((integration) => (
                      <div key={integration.name} className="flex items-center justify-between p-3 border border-gray-200">
                        <div className="flex items-center gap-3">
                          <Database className="h-4 w-4 text-gray-600" />
                          <div>
                            <div className="text-sm font-normal">{integration.name}</div>
                            <div className="text-xs text-gray-500">{integration.docs} documents synced</div>
                          </div>
                        </div>
                        <Badge variant={integration.status === "active" ? "active" : "draft"}>
                          {integration.status === "active" ? "Active" : "Pending"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
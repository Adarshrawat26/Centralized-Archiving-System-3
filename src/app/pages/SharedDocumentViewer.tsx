import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import {
  FileText,
  Download,
  Eye,
  Lock,
  Shield,
  AlertCircle,
  Clock,
  CheckCircle2,
  Printer,
  XCircle,
} from "lucide-react";

export default function SharedDocumentViewer() {
  const [requiresAuth, setRequiresAuth] = useState(true);
  const [requiresPassword, setRequiresPassword] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Mock share link data
  const shareLink = {
    documentTitle: "Dubai Municipality Annual Report 2023",
    documentId: "DOC-2024-001",
    expiresAt: "2024-01-27T10:30:00Z",
    accessCount: 15,
    maxAccessCount: 50,
    permissions: {
      canView: true,
      canDownload: true,
      canPrint: false,
      requiresPassword: true,
      watermarkEnabled: true,
    },
    allowedEmails: ["partner@company.com"],
    sharedBy: "Mohammed Bin Rashid Library",
  };

  const handleAuthenticate = () => {
    // Mock authentication
    if (requiresPassword && password !== "demo123") {
      setError("Incorrect password");
      return;
    }
    if (requiresAuth && !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    setAuthenticated(true);
    setError("");
  };

  const handleDownload = () => {
    alert("Download initiated. In production, this would download the document.");
  };

  const handlePrint = () => {
    window.print();
  };

  const getDaysRemaining = () => {
    const days = Math.ceil(
      (new Date(shareLink.expiresAt).getTime() - new Date().getTime()) /
        (1000 * 60 * 60 * 24)
    );
    return days > 0 ? days : 0;
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md border-gray-200">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="flex h-12 w-12 items-center justify-center border-2 border-black">
                  <FileText className="h-6 w-6" />
                </div>
              </div>
              <CardTitle className="text-xl font-normal">
                Secure Document Access
              </CardTitle>
              <CardDescription>
                {shareLink.sharedBy} has shared a document with you
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Document Info */}
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-sm">
                <div className="font-normal text-sm mb-1">
                  {shareLink.documentTitle}
                </div>
                <div className="text-xs text-gray-500">{shareLink.documentId}</div>
                <div className="flex items-center gap-2 mt-3 text-xs text-gray-600">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Expires in {getDaysRemaining()} days</span>
                </div>
              </div>

              {/* Authentication Form */}
              <div className="space-y-4">
                {requiresAuth && (
                  <div>
                    <Label htmlFor="email" className="text-sm font-normal mb-2 block">
                      Your Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-gray-300 focus:border-black"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Required for access tracking and watermarking
                    </p>
                  </div>
                )}

                {requiresPassword && (
                  <div>
                    <Label htmlFor="password" className="text-sm font-normal mb-2 block">
                      Access Password
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-gray-300 focus:border-black"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      This document is password protected
                    </p>
                  </div>
                )}

                {error && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-sm text-xs text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              {/* Security Notice */}
              <div className="flex items-start gap-2 p-3 bg-gray-50 border border-gray-200 rounded-sm">
                <Shield className="h-4 w-4 text-gray-500 mt-0.5 shrink-0" />
                <div className="text-xs text-gray-600">
                  <strong>Security Notice:</strong> This document is protected. Your
                  access will be logged and the document will be watermarked with your
                  email address.
                </div>
              </div>

              <Button
                className="w-full bg-black hover:bg-gray-800"
                onClick={handleAuthenticate}
              >
                <Lock className="h-4 w-4 mr-2" />
                Access Document
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center border border-black">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-light">MBRL ECM</div>
                <div className="text-xs text-gray-500">Dubai Government</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {shareLink.permissions.canPrint && (
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-300"
                  onClick={handlePrint}
                >
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
              )}
              {shareLink.permissions.canDownload && (
                <Button
                  size="sm"
                  className="bg-black hover:bg-gray-800"
                  onClick={handleDownload}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Document Info Bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-normal mb-1">{shareLink.documentTitle}</h1>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600">
                <span className="flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" />
                  {shareLink.accessCount}/{shareLink.maxAccessCount} views
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Expires in {getDaysRemaining()} days
                </span>
                <span>•</span>
                <span>Shared by {shareLink.sharedBy}</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="approved">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Authenticated
              </Badge>
              {shareLink.permissions.watermarkEnabled && (
                <Badge variant="outline">Watermarked</Badge>
              )}
              {!shareLink.permissions.canDownload && (
                <Badge variant="outline">
                  <XCircle className="h-3 w-3 mr-1" />
                  Download Disabled
                </Badge>
              )}
              {!shareLink.permissions.canPrint && (
                <Badge variant="outline">
                  <XCircle className="h-3 w-3 mr-1" />
                  Print Disabled
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Document Viewer */}
      <div className="flex-1 container mx-auto px-4 py-8">
        <Card className="border-gray-200">
          <CardContent className="pt-6">
            {/* Document Preview Area */}
            <div className="relative bg-gray-50 border border-gray-200 rounded-sm min-h-[600px] flex items-center justify-center">
              {/* Watermark Overlay */}
              {shareLink.permissions.watermarkEnabled && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-6xl font-light text-gray-200 opacity-20 rotate-[-45deg] select-none">
                    {email}
                  </div>
                </div>
              )}

              {/* Document Content */}
              <div className="relative z-10 text-center p-8">
                <FileText className="h-24 w-24 mx-auto mb-4 text-gray-300" />
                <p className="text-gray-600 mb-2">Document Preview</p>
                <p className="text-sm text-gray-500">
                  In production, the document viewer would display here
                </p>
                <div className="mt-6 space-y-2">
                  <div className="p-4 bg-white border border-gray-200 rounded-sm text-left">
                    <h3 className="font-normal text-sm mb-2">
                      Executive Summary - Page 1
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      The Dubai Municipality Annual Report 2023 presents a comprehensive
                      overview of municipal operations, achievements, and strategic
                      initiatives undertaken throughout the year. This report highlights
                      our commitment to excellence in public service delivery and
                      sustainable urban development.
                    </p>
                  </div>
                  <div className="p-4 bg-white border border-gray-200 rounded-sm text-left">
                    <h3 className="font-normal text-sm mb-2">
                      Key Achievements - Page 2
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Throughout 2023, Dubai Municipality achieved significant milestones
                      in infrastructure development, environmental sustainability, and
                      digital transformation initiatives. Our focus on innovation and
                      citizen-centric services has resulted in measurable improvements
                      across all operational areas.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Access Restrictions Notice */}
            <div className="mt-4 flex items-start gap-2 p-3 bg-gray-50 border border-gray-200 rounded-sm">
              <AlertCircle className="h-4 w-4 text-gray-500 mt-0.5 shrink-0" />
              <div className="text-xs text-gray-600">
                <strong>Access Restrictions:</strong>{" "}
                {!shareLink.permissions.canDownload && "Downloads are disabled. "}
                {!shareLink.permissions.canPrint && "Printing is disabled. "}
                {shareLink.permissions.watermarkEnabled &&
                  "This document is watermarked with your email address for security purposes. "}
                Your access is being logged for audit purposes.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
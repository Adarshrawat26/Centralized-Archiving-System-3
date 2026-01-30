export type DocumentStatus = "draft" | "pending" | "approved" | "rejected" | "archived";
export type DocumentType = "PDF" | "Word" | "Excel" | "Image" | "Email" | "Physical" | "Other";
export type AccessLevel = "public" | "internal" | "confidential" | "restricted";
export type Priority = "low" | "medium" | "high" | "critical";

export interface Metadata {
  title: string;
  description: string;
  documentType: DocumentType;
  classification: string;
  keywords: string[];
  author: string;
  department: string;
  accessLevel: AccessLevel;
  retentionPeriod: string;
  language: string;
  createdDate: string;
  [key: string]: any;
}

export interface Document {
  id: string;
  title: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  status: DocumentStatus;
  metadata: Metadata;
  version: number;
  uploadedBy: string;
  uploadedAt: string;
  lastModified: string;
  modifiedBy: string;
  accessLevel: AccessLevel;
  tags: string[];
  thumbnail?: string;
}

export interface Version {
  id: string;
  documentId: string;
  version: number;
  fileName: string;
  modifiedBy: string;
  modifiedAt: string;
  changes: string;
  fileSize: number;
}

export interface AuditLog {
  id: string;
  documentId: string;
  action: string;
  performedBy: string;
  performedAt: string;
  details: string;
  ipAddress?: string;
}

export interface WorkflowTask {
  id: string;
  documentId: string;
  document: Document;
  taskType: "review" | "approve" | "classify" | "dispose";
  assignedTo: string;
  assignedBy: string;
  assignedAt: string;
  dueDate: string;
  priority: Priority;
  status: "pending" | "in-progress" | "completed" | "overdue";
  notes?: string;
}

export interface PhysicalItem {
  id: string;
  title: string;
  barcode: string;
  itemType: string;
  location: {
    building: string;
    floor: string;
    room: string;
    shelf: string;
    box: string;
  };
  condition: "excellent" | "good" | "fair" | "poor";
  status: "available" | "checked-out" | "in-transit" | "damaged";
  metadata: Metadata;
  digitalCopyId?: string;
  lastInventoryCheck: string;
}

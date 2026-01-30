import { createBrowserRouter, Navigate } from "react-router";
import { ProtectedRoute } from "@/app/components/ProtectedRoute";
import Login from "@/app/pages/Login";
import Dashboard from "@/app/pages/Dashboard";
import RFPAnalysis from "@/app/pages/RFPAnalysis";
import ProposalBuilder from "@/app/pages/ProposalBuilder";
import ECMPrototype from "@/app/pages/ECMPrototype";
import DocumentIngestion from "@/app/pages/DocumentIngestion";
import DocumentSearch from "@/app/pages/DocumentSearch";
import WorkflowInbox from "@/app/pages/WorkflowInbox";
import PhysicalArchives from "@/app/pages/PhysicalArchives";
import BulkOperations from "@/app/pages/BulkOperations";
import SecureSharing from "@/app/pages/SecureSharing";
import SharedDocumentViewer from "@/app/pages/SharedDocumentViewer";
import AdminPanel from "@/app/pages/AdminPanel";
import DesignSystem from "@/app/pages/DesignSystem";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/rfp-analysis",
    element: (
      <ProtectedRoute>
        <RFPAnalysis />
      </ProtectedRoute>
    ),
  },
  {
    path: "/proposal-builder",
    element: (
      <ProtectedRoute>
        <ProposalBuilder />
      </ProtectedRoute>
    ),
  },
  {
    path: "/ecm-prototype",
    element: (
      <ProtectedRoute>
        <ECMPrototype />
      </ProtectedRoute>
    ),
  },
  {
    path: "/ingestion",
    element: (
      <ProtectedRoute>
        <DocumentIngestion />
      </ProtectedRoute>
    ),
  },
  {
    path: "/search",
    element: (
      <ProtectedRoute>
        <DocumentSearch />
      </ProtectedRoute>
    ),
  },
  {
    path: "/workflow",
    element: (
      <ProtectedRoute>
        <WorkflowInbox />
      </ProtectedRoute>
    ),
  },
  {
    path: "/physical-archives",
    element: (
      <ProtectedRoute>
        <PhysicalArchives />
      </ProtectedRoute>
    ),
  },
  {
    path: "/bulk-operations",
    element: (
      <ProtectedRoute>
        <BulkOperations />
      </ProtectedRoute>
    ),
  },
  {
    path: "/secure-sharing",
    element: (
      <ProtectedRoute>
        <SecureSharing />
      </ProtectedRoute>
    ),
  },
  {
    path: "/share/:shareId",
    element: <SharedDocumentViewer />,
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminPanel />
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
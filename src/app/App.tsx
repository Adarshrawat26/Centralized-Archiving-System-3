import { RouterProvider } from "react-router";
import { AuthProvider } from "@/app/contexts/AuthContext";
import { router } from "@/app/routes.tsx";

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

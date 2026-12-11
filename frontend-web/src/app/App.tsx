import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "@/shared/components/ui/sonner";

export default function App() {
  return (
    <>
      <AppRoutes />

      <Toaster position="top-right" richColors duration={3000} />
    </>
  );
}

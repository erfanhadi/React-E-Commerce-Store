import { Outlet } from "react-router";
import Footer from "../Common/Footer";
import Header from "../Common/Header";
import { Toaster } from "sonner";
import AuthProvider from "../../context/AuthProvider";
import { TooltipProvider } from "../Templates/Dashboard/common/Tooltip/Tooltip";

const AppLayout = () => {
  return (
    <AuthProvider>
      <TooltipProvider>
        <Toaster position="top-right" richColors toastOptions={{
          style: {
            fontFamily: "IRANSansX",
          },
        }} />
        <Header />
        <Outlet />
        <Footer />
      </TooltipProvider>
    </AuthProvider>
  );
};

export default AppLayout;

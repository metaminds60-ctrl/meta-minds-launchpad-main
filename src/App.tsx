import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import DigitalProduct from "./pages/DigitalProduct";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import WhatsAppButton from "@/components/WhatsAppButton";

// Admin imports
import AdminGuard from "./admin/AdminGuard";
import AdminLayout from "./admin/AdminLayout";
import Login from "./admin/pages/Login";
import Dashboard from "./admin/pages/Dashboard";
import Blogs from "./admin/pages/Blogs";
import NewBlog from "./admin/pages/NewBlog";
import EditBlog from "./admin/pages/EditBlog";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Layout><Home /></Layout>} />
            <Route path="/services" element={<Layout><Services /></Layout>} />
            <Route path="/about" element={<Layout><About /></Layout>} />
            <Route path="/portfolio" element={<Layout><Portfolio /></Layout>} />
            <Route path="/blog" element={<Layout><Blog /></Layout>} />
            <Route path="/blog/:slug" element={<Layout><BlogPost /></Layout>} />
            <Route path="/digital-product" element={<Layout><DigitalProduct /></Layout>} />
            <Route path="/contact" element={<Layout><Contact /></Layout>} />
            <Route path="/privacy-policy" element={<Layout><Privacy /></Layout>} />
            <Route path="/terms-of-service" element={<Layout><Terms /></Layout>} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<Login />} />
            <Route
              path="/admin/dashboard"
              element={
                <AdminGuard>
                  <AdminLayout>
                    <Dashboard />
                  </AdminLayout>
                </AdminGuard>
              }
            />
            <Route
              path="/admin/blogs"
              element={
                <AdminGuard>
                  <AdminLayout>
                    <Blogs />
                  </AdminLayout>
                </AdminGuard>
              }
            />
            <Route
              path="/admin/blogs/new"
              element={
                <AdminGuard>
                  <AdminLayout>
                    <NewBlog />
                  </AdminLayout>
                </AdminGuard>
              }
            />
            <Route
              path="/admin/blogs/edit/:id"
              element={
                <AdminGuard>
                  <AdminLayout>
                    <EditBlog />
                  </AdminLayout>
                </AdminGuard>
          
              }
            />

            {/* 404 */}
            <Route path="*" element={<Layout><NotFound /></Layout>} />
          </Routes>
        </BrowserRouter>
        <WhatsAppButton />
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

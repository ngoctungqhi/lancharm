import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import About from "@/pages/About";
import Products from "@/pages/Products";
import News from "@/pages/News";
import Agencies from "@/pages/Agencies";
import Contact from "@/pages/Contact";
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminServiceCategories from "@/pages/admin/ServiceCategories";
import AdminServices from "@/pages/admin/Services";
import AdminProducts from "@/pages/admin/Products";
import AdminNews from "@/pages/admin/News";
import AdminTestimonials from "@/pages/admin/Testimonials";
import AdminBranches from "@/pages/admin/Branches";
import AdminPages from "@/pages/admin/Pages";
import AdminMedia from "@/pages/admin/Media";
import AdminLayout from "@/components/admin/AdminLayout";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/about" component={About} />
      <Route path="/products" component={Products} />
      <Route path="/news" component={News} />
      <Route path="/agencies" component={Agencies} />
      <Route path="/contact" component={Contact} />
      
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/service-categories">
        {() => (
          <AdminLayout>
            <AdminServiceCategories />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin/services">
        {() => (
          <AdminLayout>
            <AdminServices />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin/products">
        {() => (
          <AdminLayout>
            <AdminProducts />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin/news">
        {() => (
          <AdminLayout>
            <AdminNews />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin/testimonials">
        {() => (
          <AdminLayout>
            <AdminTestimonials />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin/branches">
        {() => (
          <AdminLayout>
            <AdminBranches />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin/pages">
        {() => (
          <AdminLayout>
            <AdminPages />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin/media">
        {() => (
          <AdminLayout>
            <AdminMedia />
          </AdminLayout>
        )}
      </Route>
      <Route path="/admin">
        {() => (
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        )}
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
